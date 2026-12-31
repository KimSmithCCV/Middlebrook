/*
  FORM SENDER (December 30, 2026)
  The site's own form handler, run by Cloudflare with the static site. It replaces FormSubmit, whose domain
  (formsubmit.co) stopped existing. Every form on the site posts to /api/form; this file picks the inbox
  and sends the email through Resend (resend.com) from Forms@MiddlebrookFarm.com.

  Who gets what (change the addresses here):
  - homes       -> Kalen (Request Info, any home pick)
  - commercial  -> Tim (Request Info, any commercial pick)
  - events      -> Events@MiddlebrookFarm.com (Farmhouse and Farm Grounds, The Merc, and Private Photography booking forms)
  - ads         -> Kalen, Tim, and Jayne (the Google Ads landing page, /request-more-information, client, December 30, 2026)
  The page only says which group a request is for; the addresses live here, so nobody can use the form to email anyone else.

  Setup: the Resend API key is a secret named RESEND_API_KEY in Cloudflare (Workers > middlebrook > Settings >
  Variables and Secrets). Until it is there, the forms say they are still being set up.
  Every request is also saved to a Cloudflare D1 database (binding DB) and listed on the locked page /admin,
  which only people on the ADMIN_EMAILS list can open, by signing in with a code emailed to them.
  Every other request is passed to the static site as before.
*/

const INBOXES = {
  homes: 'Kalen@PeoplesCompany.com',
  commercial: 'Tim@DiligentDevelopment.com',
  events: 'Events@MiddlebrookFarm.com',
  ads: ['Kalen@PeoplesCompany.com', 'Tim@DiligentDevelopment.com', 'Jayne@MiddlebrookFarm.com']
};
const inboxList = (routes) => [...new Set(routes.flatMap((r) => [].concat(INBOXES[r])))];
const FROM = 'Middlebrook Website <Forms@MiddlebrookFarm.com>';

// Pages allowed to send forms here: the live domain, the GitHub Pages copy, and Cloudflare previews
const ALLOWED = [/^https:\/\/(www\.)?middlebrookfarm\.com$/i, /^https:\/\/[a-z0-9-]+\.github\.io$/i, /^https:\/\/[a-z0-9.-]+\.workers\.dev$/i];
let cors = {};
const setCors = (request) => {
  const origin = request.headers.get('Origin') || '';
  cors = ALLOWED.some((re) => re.test(origin))
    ? { 'Access-Control-Allow-Origin': origin, 'Access-Control-Allow-Methods': 'POST, OPTIONS', 'Access-Control-Allow-Headers': 'Content-Type, Accept', Vary: 'Origin' }
    : {};
};

const json = (body, status = 200) => new Response(JSON.stringify(body), {
  status,
  headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store', ...cors }
});

const escape = (value) => String(value)
  .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const clean = (value, max) => String(value == null ? '' : value).replace(/[\r\n]+/g, ' ').trim().slice(0, max);

async function handleForm(request, env) {
  setCors(request);
  if (request.method === 'OPTIONS') return new Response(null, { status: 204, headers: cors });
  if (request.method !== 'POST') return json({ success: false, message: 'Use POST' }, 405);
  const length = Number(request.headers.get('Content-Length') || 0);
  if (length > 20000) return json({ success: false, message: 'Too large' }, 413);

  let data;
  try { data = await request.json(); } catch { return json({ success: false, message: 'Bad request' }, 400); }
  if (!data || typeof data !== 'object') return json({ success: false, message: 'Bad request' }, 400);

  // Spam trap: the hidden "website" field is empty for people. Pretend it worked so bots move on.
  if (data.website) return json({ success: true });

  const routes = [...new Set(Array.isArray(data.routes) ? data.routes : [])].filter((r) => INBOXES[r]);
  if (!routes.length) return json({ success: false, message: 'No inbox chosen' }, 400);

  const rows = data.rows && typeof data.rows === 'object' ? Object.entries(data.rows).slice(0, 30) : [];
  const replyTo = clean(data.rows && data.rows.email, 200);
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(replyTo)) return json({ success: false, message: 'Please check your email address.' }, 400);

  if (!env.RESEND_API_KEY && !env.DB) return json({ success: false, notSetUp: true, message: 'Not set up yet' }, 503);

  const subject = clean(data.subject, 150) || 'Website form';

  // Save a copy first, so a request is never lost even if the email fails
  const saved = await saveSubmission(env, { routes, subject, email: replyTo, name: clean(data.rows.Name, 120), rows });
  const html = `<table cellpadding="8" style="border-collapse:collapse;font-family:Arial,sans-serif;font-size:14px">${
    rows.map(([key, value]) => `<tr><th align="left" style="border-bottom:1px solid #ddd;background:#f6f3ec;vertical-align:top">${escape(clean(key, 60))}</th><td style="border-bottom:1px solid #ddd;white-space:pre-wrap">${escape(String(value == null ? '' : value).slice(0, 4000))}</td></tr>`).join('')
  }</table>`;
  const text = rows.map(([key, value]) => `${clean(key, 60)}: ${String(value == null ? '' : value).slice(0, 4000)}`).join('\n');

  let emailed = false;
  if (env.RESEND_API_KEY) {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${env.RESEND_API_KEY}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ from: FROM, to: inboxList(routes), reply_to: replyTo, subject, html, text })
    }).catch(() => null);
    emailed = Boolean(response && response.ok);
  }
  if (saved) await markEmailed(env, saved, emailed);
  // Saved but not emailed still counts: the team sees it on the locked page
  if (!emailed && !saved) return json({ success: false, message: 'Send failed' }, 502);
  return json({ success: true });
}

/* ---------- Saved requests (Cloudflare D1 database, binding DB) ---------- */

const ROUTE_NAMES = { homes: 'Homes (Kalen)', commercial: 'Commercial (Tim)', events: 'Events', ads: 'Google Ads (Kalen, Tim, Jayne)' };
// Where a request came from: the landing page sends a "Source" row; everything else is the website
const sourceOf = (r) => { const row = JSON.parse(r.rows || '[]').find(([k]) => k === 'Source'); return row ? String(row[1]) : 'Website'; };

async function ensureTable(env) {
  await env.DB.prepare(`CREATE TABLE IF NOT EXISTS submissions (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    created_at TEXT NOT NULL,
    routes TEXT NOT NULL,
    subject TEXT,
    name TEXT,
    email TEXT,
    rows TEXT,
    emailed INTEGER DEFAULT 0
  )`).run();
}

async function saveSubmission(env, entry) {
  if (!env.DB) return null;
  try {
    await ensureTable(env);
    const result = await env.DB.prepare('INSERT INTO submissions (created_at, routes, subject, name, email, rows) VALUES (?, ?, ?, ?, ?, ?)')
      .bind(new Date().toISOString(), entry.routes.join(','), entry.subject, entry.name, entry.email,
        JSON.stringify(entry.rows.map(([key, value]) => [clean(key, 60), String(value == null ? '' : value).slice(0, 4000)])))
      .run();
    return result.meta && result.meta.last_row_id;
  } catch {
    return null;
  }
}

async function markEmailed(env, id, emailed) {
  try { await env.DB.prepare('UPDATE submissions SET emailed = ? WHERE id = ?').bind(emailed ? 1 : 0, id).run(); } catch { /* the copy is saved either way */ }
}

/* ---------- The lock: sign in with an emailed code ----------
   Who may open /admin: the addresses in the Cloudflare secret ADMIN_EMAILS (comma-separated), so nobody's
   address sits in the website code. To sign in, enter your email, get a 6-digit code by email (sent through
   Resend), and enter it. That browser stays signed in for 30 days; taking an address off ADMIN_EMAILS signs it out.
   Needs the secrets ADMIN_EMAILS and ADMIN_SECRET (any long random text), plus the database and RESEND_API_KEY. */

const encoder = new TextEncoder();
const toHex = (buffer) => [...new Uint8Array(buffer)].map((b) => b.toString(16).padStart(2, '0')).join('');
async function hmac(env, text) {
  const key = await crypto.subtle.importKey('raw', encoder.encode(env.ADMIN_SECRET), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  return toHex(await crypto.subtle.sign('HMAC', key, encoder.encode(text)));
}
const sameText = (a, b) => {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i += 1) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
};
const admins = (env) => String(env.ADMIN_EMAILS || '').split(',').map((s) => s.trim().toLowerCase()).filter(Boolean);
const SESSION_DAYS = 30;
const signInReady = (env) => Boolean(env.ADMIN_SECRET && env.DB && env.RESEND_API_KEY && admins(env).length);
// While setting up, the locked page names what is still missing (names only, never values)
const missingSetup = (env) => [
  !env.RESEND_API_KEY && 'RESEND_API_KEY',
  !admins(env).length && 'ADMIN_EMAILS',
  !env.ADMIN_SECRET && 'ADMIN_SECRET',
  !env.DB && 'the database'
].filter(Boolean);
const notSetUpMessage = (env) => `Sign-in is not set up yet. Still needed in Cloudflare: ${missingSetup(env).join(', ')}.`;

async function signedInEmail(request, env) {
  if (!env.ADMIN_SECRET) return null;
  const cookie = (request.headers.get('Cookie') || '').split(/;\s*/).find((c) => c.startsWith('mb_admin='));
  if (!cookie) return null;
  const [email, expires, signature] = decodeURIComponent(cookie.slice(9)).split('|');
  if (!email || !expires || !signature || Number(expires) < Date.now()) return null;
  if (!sameText(signature, await hmac(env, `${email}|${expires}`))) return null;
  return admins(env).includes(email) ? email : null;
}

const ensureCodes = (env) => env.DB.prepare('CREATE TABLE IF NOT EXISTS login_codes (email TEXT PRIMARY KEY, code_hash TEXT, expires INTEGER, tries INTEGER DEFAULT 0)').run();

const signInPage = (message, step, email = '') => page('Sign in: Middlebrook website requests', `
    <h1>Website requests</h1>
    <p class="who">${message}</p>
    <form method="post" action="/admin/${step === 'code' ? 'verify' : 'login'}" class="signin">
      ${step === 'code'
        ? `<input type="hidden" name="email" value="${escape(email)}"><label><span class="label">6-digit code</span><input name="code" inputmode="numeric" autocomplete="one-time-code" maxlength="6" required autofocus></label>`
        : '<label><span class="label">Your email</span><input name="email" type="email" autocomplete="email" required autofocus></label>'}
      <button type="submit">${step === 'code' ? 'Sign in' : 'Email me a code'}</button>
    </form>
    ${step === 'code' ? '<p class="note"><a href="/admin">Use a different email</a></p>' : ''}`);

async function handleLogin(request, env) {
  if (!signInReady(env)) return signInPage(notSetUpMessage(env), 'email');
  const form = await request.formData();
  const email = clean(form.get('email'), 200).toLowerCase();
  if (admins(env).includes(email)) {
    const code = String(crypto.getRandomValues(new Uint32Array(1))[0] % 1000000).padStart(6, '0');
    await ensureCodes(env);
    await env.DB.prepare('INSERT OR REPLACE INTO login_codes (email, code_hash, expires, tries) VALUES (?, ?, ?, 0)')
      .bind(email, await hmac(env, `${email}|${code}`), Date.now() + 10 * 60 * 1000).run();
    await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${env.RESEND_API_KEY}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ from: FROM, to: [email], subject: `Your Middlebrook sign-in code: ${code}`, text: `Your code to see Middlebrook website requests is ${code}. It works for 10 minutes.\n\nIf you did not ask for this, you can ignore this email.` })
    }).catch(() => null);
  }
  // Same answer either way, so the page never reveals who is on the list
  return signInPage('If that email is on the list, a code is on its way. It works for 10 minutes.', 'code', email);
}

async function handleVerify(request, env) {
  if (!signInReady(env)) return signInPage(notSetUpMessage(env), 'email');
  const form = await request.formData();
  const email = clean(form.get('email'), 200).toLowerCase();
  const code = clean(form.get('code'), 6);
  await ensureCodes(env);
  const row = await env.DB.prepare('SELECT * FROM login_codes WHERE email = ?').bind(email).first();
  if (!row || row.expires < Date.now() || row.tries >= 5) {
    return signInPage('That code has expired. Please ask for a new one.', 'email');
  }
  await env.DB.prepare('UPDATE login_codes SET tries = tries + 1 WHERE email = ?').bind(email).run();
  if (!sameText(row.code_hash, await hmac(env, `${email}|${code}`))) {
    return signInPage('That code did not match. Please try again.', 'code', email);
  }
  await env.DB.prepare('DELETE FROM login_codes WHERE email = ?').bind(email).run();
  const expires = Date.now() + SESSION_DAYS * 24 * 60 * 60 * 1000;
  const value = encodeURIComponent(`${email}|${expires}|${await hmac(env, `${email}|${expires}`)}`);
  return new Response(null, { status: 303, headers: {
    Location: '/admin',
    'Set-Cookie': `mb_admin=${value}; Path=/admin; Max-Age=${SESSION_DAYS * 86400}; HttpOnly; Secure; SameSite=Lax`,
    'Cache-Control': 'no-store'
  } });
}

const signOut = () => new Response(null, { status: 303, headers: {
  Location: '/admin', 'Set-Cookie': 'mb_admin=; Path=/admin; Max-Age=0; HttpOnly; Secure; SameSite=Lax', 'Cache-Control': 'no-store'
} });

/* ---------- The locked page: /admin ---------- */

const page = (title, inner) => new Response(`<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex, nofollow"><title>${title}</title>
<link rel="preconnect" href="https://fonts.googleapis.com"><link href="https://fonts.googleapis.com/css2?family=Montserrat:wght@400;600&family=Playfair+Display:ital@0;1&display=swap" rel="stylesheet">
<style>
  body{margin:0;background:#f6f3ec;color:#2f3327;font:15px/1.55 Montserrat,Arial,sans-serif}
  main{max-width:1180px;margin:0 auto;padding:48px 24px 80px}
  h1,h2{font-family:'Playfair Display',Georgia,serif;font-weight:400;color:#3d4433}
  h1{font-size:40px;margin:0 0 6px} h2{font-size:26px;margin:48px 0 12px}
  .who{color:#6b6f5e;font-style:italic;font-family:'Playfair Display',serif;margin:0 0 28px}
  .label{font-size:11px;letter-spacing:.14em;text-transform:uppercase;color:#6b7a52;font-weight:600}
  .routes{display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:0;border-top:1px solid #cfc8b6}
  .routes div{padding:16px 18px 16px 0;border-bottom:1px solid #cfc8b6}
  .routes b{display:block;font-weight:600;margin-top:4px}
  ol{padding-left:20px} li{margin:6px 0}
  table{width:100%;border-collapse:collapse;background:#fff}
  th,td{text-align:left;vertical-align:top;padding:10px 12px;border-bottom:1px solid #e3ddcf}
  th{background:#3d4433;color:#f6f3ec;font-weight:600;font-size:12px;letter-spacing:.08em;text-transform:uppercase;position:sticky;top:0}
  td.when{white-space:nowrap;color:#6b6f5e} td dl{margin:0;display:grid;grid-template-columns:max-content 1fr;gap:2px 12px} td dt{color:#6b7a52} td dd{margin:0;white-space:pre-wrap}
  .no{color:#8a3a22;font-weight:600} .yes{color:#4f6b3a}
  .bar{display:flex;flex-wrap:wrap;gap:10px;align-items:center;margin:0 0 14px}
  .bar a{color:#3d4433;border:1px solid #3d4433;padding:6px 14px;text-decoration:none;font-size:13px}
  .bar a.on{background:#3d4433;color:#f6f3ec}
  .note{font-family:'Playfair Display',serif;font-style:italic;color:#6b6f5e}
  code{background:#ebe5d6;padding:1px 5px}
  a{color:#3d4433}
  .signin{display:flex;flex-wrap:wrap;gap:16px;align-items:flex-end;margin:12px 0 18px}
  .signin label{display:flex;flex-direction:column;gap:6px;min-width:280px}
  .signin input{font:inherit;padding:10px 0;border:0;border-bottom:1px solid #8c8676;background:transparent;outline:none}
  .signin input:focus{border-bottom-color:#3d4433}
  .signin button{font:600 14px Montserrat,Arial,sans-serif;background:#3d4433;color:#f6f3ec;border:0;padding:13px 26px;cursor:pointer}
</style></head><body><main>${inner}</main></body></html>`, {
  headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store', 'X-Robots-Tag': 'noindex, nofollow' }
});

const formatWhen = (iso) => new Date(iso).toLocaleString('en-US', { timeZone: 'America/Chicago', month: 'short', day: 'numeric', year: 'numeric', hour: 'numeric', minute: '2-digit' });

async function loadSubmissions(env, route) {
  if (!env.DB) return null;
  await ensureTable(env);
  const query = route
    ? env.DB.prepare("SELECT * FROM submissions WHERE ',' || routes || ',' LIKE ? ORDER BY id DESC LIMIT 500").bind(`%,${route},%`)
    : env.DB.prepare('SELECT * FROM submissions ORDER BY id DESC LIMIT 500');
  return (await query.all()).results || [];
}

async function handleAdmin(request, env, url) {
  if (url.pathname === '/admin/login' && request.method === 'POST') return handleLogin(request, env);
  if (url.pathname === '/admin/verify' && request.method === 'POST') return handleVerify(request, env);
  if (url.pathname === '/admin/sign-out') return signOut();
  const who = await signedInEmail(request, env);
  if (!who) return signInPage(signInReady(env) ? 'Sign in with your email to see form requests.' : notSetUpMessage(env), 'email');
  const route = ROUTE_NAMES[url.searchParams.get('to')] ? url.searchParams.get('to') : '';
  const list = await loadSubmissions(env, route);

  if (url.pathname === '/admin/requests.csv') {
    const cell = (v) => `"${String(v == null ? '' : v).replace(/"/g, '""')}"`;
    const lines = [['Received (Central)', 'Source', 'Sent to', 'Subject', 'Name', 'Email', 'Emailed', 'Details'].map(cell).join(',')];
    (list || []).forEach((r) => {
      const details = JSON.parse(r.rows || '[]').map(([k, v]) => `${k}: ${v}`).join('\n');
      lines.push([formatWhen(r.created_at), sourceOf(r), r.routes.split(',').map((x) => ROUTE_NAMES[x] || x).join(', '), r.subject, r.name, r.email, r.emailed ? 'Yes' : 'No', details].map(cell).join(','));
    });
    return new Response(lines.join('\r\n'), { headers: { 'Content-Type': 'text/csv; charset=utf-8', 'Content-Disposition': 'attachment; filename="middlebrook-requests.csv"', 'Cache-Control': 'no-store' } });
  }

  const filters = [['', 'All'], ...Object.entries(ROUTE_NAMES)].map(([key, label]) =>
    `<a href="/admin${key ? `?to=${key}` : ''}" class="${key === route ? 'on' : ''}">${escape(label)}</a>`).join('');
  const rowsHtml = list === null
    ? '<p class="note">Saving is not connected yet. Once the database is linked in Cloudflare, every request shows up here as well as in email.</p>'
    : !list.length
      ? '<p class="note">No requests yet.</p>'
      : `<table><thead><tr><th>Received</th><th>Source</th><th>Sent to</th><th>From</th><th>Details</th><th>Emailed</th></tr></thead><tbody>${
        list.map((r) => `<tr>
          <td class="when">${escape(formatWhen(r.created_at))}</td>
          <td>${escape(sourceOf(r))}</td>
          <td>${escape(r.routes.split(',').map((x) => ROUTE_NAMES[x] || x).join(', '))}</td>
          <td>${escape(r.name || '')}<br><a href="mailto:${escape(r.email)}">${escape(r.email)}</a></td>
          <td><dl>${JSON.parse(r.rows || '[]').filter(([k]) => !['Name', 'email', 'Sent from', 'Source'].includes(k)).map(([k, v]) => `<dt>${escape(k)}</dt><dd>${escape(v)}</dd>`).join('')}</dl></td>
          <td class="${r.emailed ? 'yes' : 'no'}">${r.emailed ? 'Yes' : 'Not emailed'}</td>
        </tr>`).join('')}</tbody></table>`;

  return page('Middlebrook Website Requests', `
    <h1>Website requests</h1>
    <p class="who">Signed in as ${escape(who)} · <a href="/admin/sign-out">Sign out</a></p>

    <h2>Every request</h2>
    <div class="bar">${filters}<a href="/admin/requests.csv${route ? `?to=${route}` : ''}">Download spreadsheet</a></div>
    ${rowsHtml}

    <h2>Who gets each form</h2>
    <div class="routes">
      <div><span class="label">Request Info, homes</span><b>${escape(INBOXES.homes)}</b></div>
      <div><span class="label">Request Info, commercial</span><b>${escape(INBOXES.commercial)}</b></div>
      <div><span class="label">Farmhouse, The Merc, and photo bookings</span><b>${escape(INBOXES.events)}</b></div>
      <div><span class="label">Google Ads landing page</span><b>${escape(INBOXES.ads.join(', '))}</b></div>
    </div>
    <p class="note">A Request Info with both homes and commercial picks goes to both people. Every email comes from Forms@MiddlebrookFarm.com, and Reply goes to the visitor.</p>

    <h2>How it works</h2>
    <ol>
      <li>Each form on the site posts to <code>/api/form</code>, handled by <code>worker.js</code> in the website code.</li>
      <li>The request is saved here first, then emailed through Resend (resend.com). Resend's dashboard keeps a 30-day log of every email it sent.</li>
      <li>To change who gets a form, edit the <code>INBOXES</code> list at the top of <code>worker.js</code>.</li>
      <li>The Resend key is stored only in Cloudflare (Workers, middlebrook, Settings, Variables and Secrets) as <code>RESEND_API_KEY</code>. It is never on any page.</li>
      <li>Sending is verified for MiddlebrookFarm.com with DNS records in GoDaddy that Resend lists under Domains. Do not delete them. The Microsoft 365 email records are separate and unchanged.</li>
      <li>This page is locked: people sign in with a code emailed to them. Who can sign in is the <code>ADMIN_EMAILS</code> list in Cloudflare (same place as the Resend key). Add or remove addresses there.</li>
    </ol>`);
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === '/api/form') return handleForm(request, env);
    if (url.pathname === '/admin' || url.pathname.startsWith('/admin/')) return handleAdmin(request, env, url);
    return env.ASSETS.fetch(request);
  }
};
