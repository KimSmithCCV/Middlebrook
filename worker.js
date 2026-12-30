/*
  FORM SENDER (December 30, 2026)
  The site's own form handler, run by Cloudflare with the static site. It replaces FormSubmit, whose domain
  (formsubmit.co) stopped existing. Every form on the site posts to /api/form; this file picks the inbox
  and sends the email through Resend (resend.com) from Forms@MiddlebrookFarm.com.

  Who gets what (change the addresses here):
  - homes       -> Kalen (Request Info, any home pick)
  - commercial  -> Tim (Request Info, any commercial pick)
  - events      -> Events@MiddlebrookFarm.com (Farmhouse and Farm Grounds, The Merc, and Private Photography booking forms)
  The page only says which group a request is for; the addresses live here, so nobody can use the form to email anyone else.

  Setup: the Resend API key is a secret named RESEND_API_KEY in Cloudflare (Workers > middlebrook > Settings >
  Variables and Secrets). Until it is there, the forms say they are still being set up.
  Every other request is passed to the static site as before.
*/

const INBOXES = {
  homes: 'Kalen@PeoplesCompany.com',
  commercial: 'Tim@DiligentDevelopment.com',
  events: 'Events@MiddlebrookFarm.com'
};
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

  if (!env.RESEND_API_KEY) return json({ success: false, notSetUp: true, message: 'Not set up yet' }, 503);

  const subject = clean(data.subject, 150) || 'Website form';
  const html = `<table cellpadding="8" style="border-collapse:collapse;font-family:Arial,sans-serif;font-size:14px">${
    rows.map(([key, value]) => `<tr><th align="left" style="border-bottom:1px solid #ddd;background:#f6f3ec;vertical-align:top">${escape(clean(key, 60))}</th><td style="border-bottom:1px solid #ddd;white-space:pre-wrap">${escape(String(value == null ? '' : value).slice(0, 4000))}</td></tr>`).join('')
  }</table>`;
  const text = rows.map(([key, value]) => `${clean(key, 60)}: ${String(value == null ? '' : value).slice(0, 4000)}`).join('\n');

  const response = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${env.RESEND_API_KEY}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ from: FROM, to: routes.map((r) => INBOXES[r]), reply_to: replyTo, subject, html, text })
  });
  if (!response.ok) return json({ success: false, message: 'Send failed' }, 502);
  return json({ success: true });
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === '/api/form') return handleForm(request, env);
    return env.ASSETS.fetch(request);
  }
};
