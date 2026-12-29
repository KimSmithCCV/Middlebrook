/*
  GREAT WESTERN CROSSING LOT MAP (lots.html)
  Draws every lot from the Groov lot widget's own lot outlines, colored by status.
  - On middlebrookfarm.com it loads current statuses from Groov on every visit. Update lots in Groov, not here.
  - Anywhere else (the local preview), or if Groov can't be reached, it uses the saved copy in gwc-lots-snapshot.js.
  - Minimum home sizes by plat and lot live in gwc-minimums.js (Groov doesn't store them).
*/

(() => {
  const GROOV = 'https://v3.widget-api.letsgroov.com/widget/c18d2972-fd5a-49d5-9a34-44f826d05172';
  // Minimum home sizes live in gwc-minimums.js (shared with the floor plans page)
  const MINIMUMS = window.MIDDLEBROOK_GWC_MINIMUMS || {};
  const sf = (n) => Number(n).toLocaleString('en-US');
  const minimumFor = (plat, lot) => {
    const n = parseInt(lot, 10);
    const row = (MINIMUMS[plat] || []).find(([a, b]) => n >= a && n <= b);
    return row ? `Ranch ${sf(row[2])} · 1.5-story ${sf(row[3])} · 2-story ${sf(row[4])} SF` : '';
  };
  const money = (n) => (n ? `$${Number(n).toLocaleString('en-US')}` : '');
  const STATUS = {
    'For Sale': { key: 'sale', label: 'For sale' },
    Pending: { key: 'pending', label: 'Pending' },
    // Groov's Reserved lots show as Pending; the Reserved category was removed (client, December 29, 2026)
    Reserved: { key: 'pending', label: 'Pending' },
    Sold: { key: 'sold', label: 'Sold' }
  };
  const GRADE = { Standard: 'Flat lot', Walkout: 'Walkout lot: the lower level opens onto the backyard', Daylight: 'Daylight lot: larger lower-level windows' };
  const FACING = { N: 'North', S: 'South', E: 'East', W: 'West', NE: 'Northeast', NW: 'Northwest', SE: 'Southeast', SW: 'Southwest' };

  const root = document.querySelector('[data-gwc-map]');
  const esc = (v) => String(v == null ? '' : v).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const lotNum = (v) => String(v == null ? '' : v).trim();
  // Shapes Groov marks as lots that aren't buildable lots: left off the map entirely (client, December 15, 2026)
  const NOT_LOTS = new Set(['Plat 6|25']);
  // Build-to-suit with Ground Breaker Homes (from the current site, December 15, 2026)
  // Reserved for villas, but buyers can still build their own home on them (client, December 15, 2026)
  const VILLA_LOTS = new Set(['Plat 4|4', 'Plat 4|5', 'Plat 4|8']);
  const BUILD_TO_SUIT = new Set(['Plat 2|5', 'Plat 2|13', 'Plat 4|22', 'Plat 4|38', 'Plat 7|8', 'Plat 7|16']);
  const isLot = (ph, f) => f.type === 'LOT' && !NOT_LOTS.has(`${ph.name}|${lotNum(f.lot)}`);

  // Both the live Groov bundle and the saved copy become { phases: [{ name, features }], properties }
  const fromGroov = (bundle) => ({
    phases: bundle.phases.map((ph) => ({
      name: ph.name,
      features: ph.geojson.features.map((f) => {
        const g = f.geometry;
        return { type: f.properties.object_type, lot: f.properties.lot_number, status: f.properties.lot_status, c: g.type === 'MultiPolygon' ? g.coordinates[0][0] : g.coordinates[0] };
      })
    })),
    properties: bundle.properties.map((p) => ({
      plat: p.phaseName, lot: p.propertyName, status: p.status, price: p.price, address: p.address, sqft: p.sqft, acreage: p.acreage,
      grade: p.grade, facing: p.facingDirection, setbacks: p.setbacks && p.setbacks.ranch, features: p.features || []
    }))
  });

  const draw = (data, source) => {
    // Simple flat projection: longitude scaled by latitude so the map isn't stretched
    const all = data.phases.flatMap((ph) => ph.features.filter((f) => f.type !== 'LOT' || isLot(ph, f)).flatMap((f) => f.c));
    const lats = all.map((p) => p[1]);
    const lons = all.map((p) => p[0]);
    const minLon = Math.min(...lons); const maxLat = Math.max(...lats);
    const k = Math.cos(((Math.min(...lats) + maxLat) / 2) * Math.PI / 180);
    const spanX = (Math.max(...lons) - minLon) * k;
    const spanY = maxLat - Math.min(...lats);
    const W = 1000; const s = W / spanX; const H = Math.round(spanY * s);
    const pt = ([lon, lat]) => [((lon - minLon) * k * s).toFixed(1), ((maxLat - lat) * s).toFixed(1)];
    const path = (c) => `M${c.map(pt).map((p) => p.join(' ')).join('L')}Z`;
    const centroid = (c) => { const ps = c.map(pt).map((p) => p.map(Number)); return [ps.reduce((a, p) => a + p[0], 0) / ps.length, ps.reduce((a, p) => a + p[1], 0) / ps.length]; };

    const area = (c) => { const ps = c.map(pt).map((p) => p.map(Number)); let s = 0; ps.forEach((p, i) => { const q = ps[(i + 1) % ps.length]; s += p[0] * q[1] - q[0] * p[1]; }); return Math.abs(s / 2); };
    // Thin outlots running along the streets (much longer than wide) are drawn like the street, not as green space
    const isStrip = (c) => { const ps = c.map(pt).map((p) => p.map(Number)); let s = 0; let per = 0; ps.forEach((p, i) => { const q = ps[(i + 1) % ps.length]; s += p[0] * q[1] - q[0] * p[1]; per += Math.hypot(q[0] - p[0], q[1] - p[1]); }); return (2 * Math.abs(s / 2)) / per < 12; };
    // Only the townhome ground (the largest open shape) is drawn green; every other outlot reads as plain cream like the streets
    const biggest = data.phases.flatMap((ph) => ph.features.filter((f) => f.type === 'OUTLOT')).reduce((m, f) => (!m || area(f.c) > area(m.c) ? f : m), null);
    const props = new Map(data.properties.map((p) => [`${p.plat}|${lotNum(p.lot)}`, p]));
    const lots = [];
    let shapes = '';
    let labels = '';
    data.phases.forEach((ph) => {
      ph.features.filter((f) => f.type !== 'LOT').forEach((f) => { shapes += `<path class="gwc-${f.type === 'ROAD' ? 'road' : 'outlot'}${f.type === 'OUTLOT' && f !== biggest ? ' is-strip' : ''}" d="${path(f.c)}"/>`; });
    });
    data.phases.forEach((ph) => {
      const centers = [];
      ph.features.filter((f) => isLot(ph, f)).forEach((f) => {
        const p = props.get(`${ph.name}|${lotNum(f.lot)}`) || { plat: ph.name, lot: f.lot, status: f.status };
        const status = STATUS[p.status] || STATUS.Sold;
        const i = lots.push(p) - 1;
        const [cx, cy] = centroid(f.c);
        centers.push([cx, cy]);
        shapes += `<path class="gwc-lot-shape is-${status.key}" d="${path(f.c)}" data-lot="${i}" tabindex="0" role="button" aria-label="${esc(ph.name)}, lot ${esc(f.lot)}, ${status.label.toLowerCase()}${p.address ? `, ${esc(p.address)}` : ''}"/>`;
        labels += `<text class="gwc-lot-num is-${status.key}" x="${cx.toFixed(1)}" y="${cy.toFixed(1)}">${esc(f.lot)}</text>`;
      });
      if (centers.length) {
        const x = centers.reduce((a, c) => a + c[0], 0) / centers.length;
        const y = Math.min(...centers.map((c) => c[1])) - 14;
        labels += `<text class="gwc-plat-label" x="${x.toFixed(1)}" y="${Math.max(18, y).toFixed(1)}">${esc(ph.name)}</text>`;
      }
    });

    // Mayor Tom Becker Park: the open block between Plat 4 lots 34 to 39 and the lots along N 36th St. (Lot F, City Park, on the Plat 4 final plat)
    const at = (plat, lot) => {
      const ph = data.phases.find((x) => x.name === plat);
      const f = ph && ph.features.find((x) => x.type === 'LOT' && lotNum(x.lot) === lot);
      return f ? centroid(f.c) : null;
    };
    const a = at('Plat 4', '34'); const b = at('Plat 4', '39'); const c = at('Plat 2', '12');
    if (a && b && c) {
      const x = (Math.max(a[0], b[0]) + c[0]) / 2;
      const y = (a[1] + b[1]) / 2;
      labels += `<a href="mayor-tom-becker-park.html" class="gwc-park-link"><text class="gwc-park-label" x="${x.toFixed(1)}" y="${(y - 19).toFixed(1)}"><tspan x="${x.toFixed(1)}">Mayor Tom</tspan><tspan x="${x.toFixed(1)}" dy="19">Becker</tspan><tspan x="${x.toFixed(1)}" dy="19">Park</tspan></text></a>`;
    }

    // Homestead Townhomes: the largest open shape on the map (Outlot X, "single family attached townhomes" on the Plat 4 final plat)
    const outlots = data.phases.flatMap((ph) => ph.features.filter((f) => f.type === 'OUTLOT'));
    const big = outlots.sort((m, n) => area(n.c) - area(m.c))[0];
    if (big) {
      const [tx, ty] = centroid(big.c);
      labels += `<a href="townhomes.html" class="gwc-park-link"><text class="gwc-park-label gwc-place-label" x="${tx.toFixed(1)}" y="${ty.toFixed(1)}">Homestead Townhomes</text></a>`;
    }

    // Street names: Groov's road shapes have no names, so each label sits between two lots on opposite sides of that street (from their addresses)
    const STREETS = [
      ['N 36th St.', ['Plat 2', '17'], ['Plat 2', '3']],
      ['N 38th St.', ['Plat 4', '14'], ['Plat 4', '36']],
      ['N 39th St.', ['Plat 5', '21'], ['Plat 5', '9']],
      ['N Callison Ave.', ['Plat 4', '22'], ['Plat 4', '32']],
      ['N Brier Ln.', ['Plat 4', '7'], ['Plat 4', '11']],
      ['N 40th St.', ['Plat 6', '9'], ['Plat 6', '20']]
    ];
    STREETS.forEach(([name, p1, p2]) => {
      const m = at(...p1); const n = at(...p2);
      if (!m || !n) return;
      const sx = (m[0] + n[0]) / 2; const sy = (m[1] + n[1]) / 2;
      let deg = Math.atan2(n[1] - m[1], n[0] - m[0]) * 180 / Math.PI + 90;
      while (deg > 90) deg -= 180;
      while (deg < -90) deg += 180;
      deg = Math.abs(deg) < 45 ? 0 : -90; // straight across or straight up and down
      labels += `<text class="gwc-street" x="${sx.toFixed(1)}" y="${sy.toFixed(1)}" transform="rotate(${deg.toFixed(1)} ${sx.toFixed(1)} ${sy.toFixed(1)})">${esc(name)}</text>`;
    });

    root.querySelector('[data-gwc-svg]').innerHTML = `<svg viewBox="-12 -12 ${W + 24} ${H + 24}" role="group" aria-label="Lot map of Great Western Crossing">${shapes}${labels}</svg>`;

    // Counts and legend
    const counts = lots.reduce((m, p) => { const key = (STATUS[p.status] || STATUS.Sold).key; m[key] = (m[key] || 0) + 1; return m; }, {});
    document.querySelectorAll('[data-gwc-open]').forEach((el) => { el.textContent = counts.sale || 0; });
    document.querySelectorAll('[data-gwc-open-count]').forEach((el) => { el.textContent = `${counts.sale || 0} lots for sale`; });
    root.querySelectorAll('[data-gwc-count]').forEach((el) => { el.textContent = counts[el.dataset.gwcCount] || 0; });
    root.querySelector('[data-gwc-source]').textContent = source;

    // The detail card
    const card = root.querySelector('[data-gwc-card]');
    const svg = root.querySelector('svg');
    const show = (i) => {
      const p = lots[i];
      const status = STATUS[p.status] || STATUS.Sold;
      const open = status.key === 'sale';
      const villa = VILLA_LOTS.has(`${p.plat}|${lotNum(p.lot)}`) && status.key !== 'sold';
      const subject = encodeURIComponent(`Great Western Crossing, ${p.plat} Lot ${lotNum(p.lot)}`);
      card.innerHTML = `
        <div class="ct-lot-card-head">
          <p class="accent ct-lot-number">${esc(p.plat)} · Lot ${esc(p.lot)}</p>
          <span class="gwc-status is-${status.key}">${status.label}</span>
        </div>
        ${open && p.price ? `<p class="gwc-price">${money(p.price)}</p>` : ''}
        <h3 class="serif">${esc(p.address && /\d/.test(p.address) ? p.address : 'Address coming soon')}</h3>
        ${p.sqft ? `<p class="ct-lot-plan">${Number(p.sqft).toLocaleString('en-US')} sq ft${p.acreage ? ` · ${p.acreage} acres` : ''}</p>` : ''}
        ${BUILD_TO_SUIT.has(`${p.plat}|${lotNum(p.lot)}`) && status.key !== 'sold' ? `<p class="gwc-card-bts">Build-to-suit with Ground Breaker Homes. Ask for details.</p>` : ''}
        ${status.key === 'sold' ? '' : `
        <dl class="ct-lot-finishes gwc-card-rules">
          ${p.grade ? `<div><dt>Lot</dt><dd>${esc(GRADE[p.grade] || p.grade)}</dd></div>` : ''}
          ${p.facing ? `<div><dt>Faces</dt><dd>${esc(FACING[p.facing] || p.facing)}</dd></div>` : ''}
          ${(p.features || []).length ? `<div><dt>Notes</dt><dd>${p.features.map(esc).join(' · ')}</dd></div>` : ''}
        </dl>`}
        ${villa ? `<p class="ct-lot-contact">Reserved for villas. You can still build your own home here: email <a href="mailto:kalen@peoplescompany.com?subject=${subject}">Kalen</a> or <a href="mailto:keaton@peoplescompany.com?subject=${subject}">Keaton</a></p><p class="ct-lot-contact gwc-card-plans">Start from a <a href="floor-plans.html">plan designed for Middlebrook</a>, or bring your own architect.</p>`
          : open ? `<p class="ct-lot-contact">To buy this lot or ask a question, email <a href="mailto:kalen@peoplescompany.com?subject=${subject}">Kalen</a> or <a href="mailto:keaton@peoplescompany.com?subject=${subject}">Keaton</a></p><p class="ct-lot-contact gwc-card-plans">Start from a <a href="floor-plans.html">plan designed for Middlebrook</a>, or bring your own architect.</p>`
          : status.key === 'sold' ? '' : `<p class="ct-lot-contact">This lot is ${status.label.toLowerCase()}. To hear if it opens up, email <a href="mailto:kalen@peoplescompany.com?subject=${subject}">Kalen</a> or <a href="mailto:keaton@peoplescompany.com?subject=${subject}">Keaton</a></p>`}`;
      svg.querySelectorAll('.gwc-lot-shape').forEach((el) => el.classList.toggle('is-selected', Number(el.dataset.lot) === i));
    };
    // Hover card: status, price, plat and lot, size and type
    const box = root.querySelector('[data-gwc-svg]');
    const tip = document.createElement('div');
    tip.className = 'gwc-tip';
    tip.setAttribute('aria-hidden', 'true');
    box.appendChild(tip);
    const TYPE = { Standard: 'Flat', Walkout: 'Walkout', Daylight: 'Daylight' };
    const tipFor = (p) => {
      const status = STATUS[p.status] || STATUS.Sold;
      const size = [p.acreage ? `${p.acreage} ac` : '', TYPE[p.grade] || ''].filter(Boolean).join(' · ');
      return `<p class="gwc-tip-status is-${status.key}">${status.label}</p>
        ${status.key === 'sale' && p.price ? `<p class="gwc-tip-price">${money(p.price)}</p>` : ''}
        <p class="gwc-tip-lot">${esc(p.plat)} · Lot ${esc(p.lot)}</p>
        ${size ? `<p class="gwc-tip-size">${esc(size)}</p>` : ''}`;
    };
    const placeTip = (el) => {
      const r = el.getBoundingClientRect();
      const b = box.getBoundingClientRect();
      tip.style.left = `${r.left - b.left + r.width / 2}px`;
      tip.style.top = `${r.top - b.top}px`;
    };
    svg.addEventListener('pointerover', (e) => {
      const el = e.target.closest('.gwc-lot-shape');
      if (!el || e.pointerType === 'touch') return;
      tip.innerHTML = tipFor(lots[Number(el.dataset.lot)]);
      placeTip(el);
      tip.classList.add('is-on');
    });
    svg.addEventListener('pointerout', (e) => { if (e.target.closest('.gwc-lot-shape')) tip.classList.remove('is-on'); });
    svg.addEventListener('click', (e) => { const el = e.target.closest('.gwc-lot-shape'); if (el) show(Number(el.dataset.lot)); });
    svg.addEventListener('keydown', (e) => { const el = e.target.closest('.gwc-lot-shape'); if (el && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); show(Number(el.dataset.lot)); } });
    const first = lots.findIndex((p) => p.status === 'For Sale');
    if (first >= 0) show(first);

    // Legend: turn on any number of statuses (For sale and Pending together, say); none on shows every lot
    const legend = root.querySelectorAll('[data-gwc-filter]');
    legend.forEach((btn) => {
      btn.onclick = () => {
        btn.setAttribute('aria-pressed', String(btn.getAttribute('aria-pressed') !== 'true'));
        const on = Array.from(legend).filter((b) => b.getAttribute('aria-pressed') === 'true').map((b) => b.dataset.gwcFilter);
        svg.querySelectorAll('.gwc-lot-shape').forEach((el) => {
          el.classList.toggle('is-dim', on.length > 0 && !on.some((k) => el.classList.contains(`is-${k}`)));
        });
      };
    });
  };

  if (!root) return;
  const snapshot = window.MIDDLEBROOK_GWC_SNAPSHOT;
  if (snapshot) draw(snapshot, `Updated ${snapshot.saved}. Prices and availability subject to change.`);

  // Live statuses from Groov (Groov only answers pages on middlebrookfarm.com)
  if (/(^|\.)middlebrookfarm\.com$/.test(window.location.hostname)) {
    fetch(GROOV, { headers: { Accept: 'application/json' } })
      .then((r) => (r.ok ? r.json() : Promise.reject(r.status)))
      .then((json) => draw(fromGroov(json.data.bundle), `Updated ${new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}. Prices and availability subject to change.`))
      .catch(() => {});
  }
})();
