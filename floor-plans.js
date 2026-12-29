/*
  FLOOR PLANS (floor-plans.html)
  - Each plan in the list carries its style (data-type) and listed square footage (data-sf).
  - Every plan can be modified to meet the minimum on any lot (a note above the filters says so; the "Fits my lot" filter was removed December 29, 2026).
  - Villas are built in their own neighborhood, so the lot filter leaves them out.
  - One list holds both plan sets: the Curran Series (JP Curran, data-set="middlebrook") and Ground Breaker's Homestead Series (data-set="homestead"), with a Plans filter for each.
*/

// Details from each plan's page at groundbreakerhomes.com (Ground Breaker is ours; December 15, 2026).
// garage, footprint (as Ground Breaker lists it), the optional lower-level finish, and a longer description for the pop-up.
const HOMESTEAD = {
  'Liberty Ranch': { garage: ['3', 'car tandem garage'], size: '50′ × 70′8″', lower: '829 sq ft, with two more bedrooms', text: 'A brick ranch inspired by the historic homes of Des Moines’ Beaverdale neighborhood. The vaulted living room opens to a wraparound island, and the primary suite has a walk-in closet that leads straight to the main-level laundry. The lower level has room for two more bedrooms, a wet bar, and a family room.' },
  'The Trailhead': { garage: ['2', 'car garage'], size: '60′ × 45′2″', lower: '869 sq ft, with another bedroom', text: 'A brick-front home with the primary suite on the main level and open living space around it. Upstairs, the bedrooms have built-in reading nooks, and a patio-style garage door and extra storage make the garage do more.' },
  'The Warren Cottage': { garage: ['3', 'car tandem garage'], size: '58′5″ × 56′1″', lower: '1,181 sq ft, with two more bedrooms', text: 'A ranch with pitched roofs, a front porch, and an open layout around a kitchen island and corner pantry. A mudroom, first-floor laundry, and a primary suite with a double vanity round out the main level, and the lower level adds two bedrooms and a large living area.' },
  'The Oxfordshire': { garage: ['3', 'car tandem garage'], width: '62′10″', lower: '1,424 sq ft, with two more bedrooms', text: 'First designed and built for the Home Show Expo, with pitched roofs and a front courtyard around a brick fireplace. Inside are exposed beams, a large kitchen with an island and walk-in pantry, a mudroom, an office, and a covered back patio. The lower level has room for two bedrooms, a family room, and an exercise room.' },
  'The Scott': { garage: ['3', 'car garage'], size: '55′ × 62′8″', lower: '900 sq ft, with two more bedrooms', text: 'A modern farmhouse with a wraparound front porch and an open main level: kitchen island, pantry, dining space, and a vaulted living room. Three bedrooms, a mudroom, and an office nook share the main floor, and the lower level has room for a family room and two more bedrooms.' },
  'Waterbury': { garage: ['3', 'car garage'], size: '52′ × 72′', lower: '1,092 sq ft, with two more bedrooms', text: 'One of Ground Breaker’s largest ranch plans, inspired by the brick Tudors of Des Moines’ Waterbury neighborhood. A bright office sits up front, a wraparound island opens to the great room, and the laundry connects the mudroom to the primary suite. The lower level can add two bedrooms, a bath, a family room, and a game area.' },
  'The White Oak': { garage: ['3', 'car garage'], size: '58′1″ × 62′', lower: '762 sq ft, with another bedroom', text: 'A story-and-a-half farmhouse modeled on old-town farmhouses, with an inviting front porch and pitched-roof details.' },
  'Roseman Ranch': { garage: ['3', 'car tandem garage'], size: '61′8″ × 72′', lower: '1,378 sq ft, with three more bedrooms and an office', text: 'A ranch with three bedrooms on the main level, a front courtyard, and room out back for entertaining. The kitchen has a four-seat island, and the primary suite’s walk-in closet leads through the laundry to the mudroom. The finished lower level adds three bedrooms, an office, and a wet bar.' },
  'The Hampton House': { garage: ['3', 'car garage'], size: '55′2″ × 53′8″', lower: '630 sq ft, with another bedroom', text: 'A modern English Arts and Crafts design with a muted mix of exterior materials. A vaulted living room, a large kitchen island, and a sliding patio door keep the main floor open, and every bedroom is upstairs together.' },
  'Oaklyn': { garage: ['3', 'car garage'], size: '49′8″ × 87′4″', lower: '1,047 sq ft, with two more bedrooms', text: 'A pitched roof and covered front porch lead to a main-level primary suite whose closet walks through to the laundry. Upstairs, two bedrooms with walk-in closets share a full bath, and the lower level can add two bedrooms and a bath.' },
  'Callison Cottage': { garage: ['3', 'car garage'], size: '44′8″ × 70′1″', lower: '667 sq ft, with another bedroom', text: 'A roomy kitchen with a large island and pantry, a living room with an optional gas fireplace, and a mudroom with cubbies and a drop zone. A pocket office is on the main floor, and the primary suite and laundry are upstairs.' },
  'The Franklin Farmhouse': { garage: ['3', 'car garage'], size: '44′ × 77′8″', lower: '845 sq ft, with another bedroom', text: 'A modern farmhouse with large windows and a flex space on both levels for an office, den, or studio. Every bedroom is on one floor, including a large primary suite, and there is a designated mudroom.' },
  'The Linn Cottage': { garage: ['3', 'car garage'], lower: '917 sq ft, with another bedroom', text: 'An English-inspired farmhouse with dormers, brick accents, and covered porches front and back. A center hall leads to a vaulted great room with exposed beams and a brick fireplace, and the open kitchen has a scullery and pantry. A front office and a laundry room with extra office space finish the main floor.' },
  'Parkland A': { garage: ['2', 'car garage'], size: '49′ × 65′7″', lower: '1,117 sq ft, with two more bedrooms', text: 'A zero-entry villa with a covered front porch, an open floor plan, and the primary suite on the main level with a second full bath. The lower level can be finished with two bedrooms and a bath.' },
  'Parkland B': { garage: ['2', 'car garage'], size: '49′ × 61′5″', lower: '1,165 sq ft, with two more bedrooms', text: 'A zero-entry villa with large front windows that bring in natural light. The open plan keeps the primary suite and a second bath on the main level, and the lower level can be finished with two bedrooms and a bath.' },
  'Brierwood': { garage: ['2', 'car garage'], size: '55′ × 56′4″', lower: '1,053 sq ft, with two more bedrooms', text: 'A craftsman bungalow villa with a zero-entry front porch, an oversized garage, and a rear deck. Inside are 10-foot ceilings, bay windows, a fireplace, and a main-level primary suite with a walk-in closet and tiled shower. The lower level adds two bedrooms, a full bath, and a family room.' }
};
// Photos of built homes from Ground Breaker's plan pages (1000 px wide on their site), six per plan, in images/floor-plans/homestead/
const HOMESTEAD_PHOTOS = {
  'liberty-ranch': ['front exterior', 'kitchen', 'living room fireplace', 'kitchen and living area', 'mudroom', 'bedroom'],
  'the-trailhead': ['front exterior', 'kitchen', 'living room with fireplace', 'kitchen island and living room', 'bedroom', 'bathroom vanity'],
  'the-warren-cottage': ['front exterior', 'kitchen', 'living and dining room', 'fireplace', 'mudroom bench', 'lower level'],
  'the-oxfordshire': ['front courtyard with outdoor fireplace', 'front exterior', 'kitchen island', 'living room', 'pantry shelving', 'finished lower level'],
  'the-scott': ['front exterior with porch', 'kitchen', 'living room rendering', 'dining and living area', 'tiled shower', 'lower level'],
  'waterbury': ['front exterior', 'front exterior', 'kitchen', 'kitchen and living area', 'walk-in pantry', 'bathroom'],
  'the-white-oak': ['front exterior', 'front porch', 'kitchen island', 'sitting area', 'fireplace', 'bathroom vanity'],
  'roseman-ranch': ['front exterior', 'kitchen', 'vaulted living room with fireplace', 'open living area', 'mudroom bench', 'covered back deck'],
  'the-hampton-house': ['front exterior at dusk', 'side exterior', 'stone exterior detail', 'kitchen', 'kitchen island', 'bedroom'],
  'oaklyn': ['front exterior', 'kitchen', 'kitchen sink', 'stairway and fireplace', 'double vanity bathroom', 'hallway'],
  'callison-cottage': ['front exterior', 'kitchen', 'living room fireplace', 'mudroom', 'dining room', 'bedroom'],
  'the-franklin-farmhouse': ['front exterior', 'covered outdoor living space', 'kitchen', 'kitchen range', 'living room fireplace', 'bedroom'],
  'the-linn-cottage': ['front porch', 'kitchen', 'vaulted great room', 'fireplace', 'office built-ins', 'outdoor entertaining space'],
  'parkland-a': ['front entry', 'kitchen island', 'living room fireplace', 'kitchen', 'bathroom', 'finished lower level'],
  'parkland-b': ['front exterior', 'side exterior', 'front landscaping', 'kitchen', 'kitchen', 'kitchen'],
  'brierwood': ['front exterior', 'kitchen', 'kitchen sink', 'kitchen island', 'fireplace', 'kitchen cabinets']
};
// Homestead Series detail pop-ups, built from each card so they always match it:
// rendering and floor plans, size, beds, baths, levels, the summary, and the link to Ground Breaker (or The Villas page).
// Built before script.js runs, so its pop-up and photo viewer code wires these up too.
document.querySelectorAll('.fp-plan[data-set="homestead"]').forEach((plan) => {
  const name = plan.querySelector('h3').textContent.trim();
  const id = `plan-${name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')}`;
  const media = plan.querySelector('.fp-plan-media');
  const imgs = Array.from(media.querySelectorAll('img'));
  const render = imgs[0];
  const drawings = imgs.slice(1);
  const figs = Array.from(plan.querySelectorAll('.fp-figs > div')).map((d) => [d.querySelector('dt').textContent, d.querySelector('dd').textContent]);
  const long = { 'sq ft': 'sq ft', bed: 'bedrooms', bath: 'baths' };
  const gb = HOMESTEAD[name] || {};
  const specs = figs.map(([v, k]) => `<div><dt class="accent">${v}</dt><dd>${long[k] || k}</dd></div>`).join('')
    + (gb.garage ? `<div><dt class="accent">${gb.garage[0]}</dt><dd>${gb.garage[1]}</dd></div>` : '')
    + (drawings.length ? `<div><dt class="accent">${drawings.length}</dt><dd>${drawings.length === 1 ? 'level' : 'levels'}</dd></div>` : '')
    + (gb.size ? `<div class="fp-detail-size"><dt class="accent">${gb.size}</dt><dd>footprint</dd></div>` : '');
  const desc = plan.querySelector('.fp-plan-desc');
  const more = plan.querySelector('.fp-plan-links a.underline-link');
  const slug = id.replace(/^plan-/, '');
  const photoThumbs = (HOMESTEAD_PHOTOS[slug] || []).map((label, i) => `<img class="fp-detail-photo" src="images/floor-plans/homestead/middlebrook-homestead-${slug}-${i + 1}.webp" alt="${name}, built in Great Western Crossing: ${label}" loading="lazy" decoding="async">`).join('');
  const thumb = (img) => `<img src="${img.getAttribute('src')}" alt="${img.alt}" loading="lazy" decoding="async">`;

  const dialog = document.createElement('dialog');
  dialog.className = 'fp-detail';
  dialog.id = id;
  dialog.setAttribute('aria-labelledby', `${id}-title`);
  dialog.innerHTML = `
    <button class="townhome-video-close fp-detail-close" type="button" aria-label="Close ${name} details" data-dialog-close autofocus><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 3l10 10M13 3L3 13"/></svg></button>
    <div class="fp-detail-grid">
      <div class="fp-detail-media" data-lightbox-group>
        <img class="fp-detail-hero" src="${render.getAttribute('src')}" alt="${render.alt}" loading="lazy" decoding="async">
        <div class="fp-detail-thumbs">${photoThumbs}${drawings.map(thumb).join('')}</div>
      </div>
      <div class="fp-detail-copy">
        ${plan.querySelector('.fp-plan-type').outerHTML}
        <h2 class="serif" id="${id}-title">${name}</h2>
        <dl class="fp-detail-specs">${specs}</dl>
        ${gb.text ? `<p>${gb.text}</p>` : desc ? `<p>${desc.textContent}</p>` : ''}
        ${gb.lower ? `<p class="fp-detail-lower"><strong>Optional lower-level finish:</strong> ${gb.lower}.</p>` : ''}
        <div class="fp-detail-actions">
          <a href="#request-info" class="btn-dark" data-dialog-close>Ask about building ${name}</a>
          ${more ? `<a href="${more.getAttribute('href')}" class="underline-link"${more.target ? ' target="_blank" rel="noopener"' : ''}>${more.textContent.trim()}</a>` : ''}
        </div>
      </div>
    </div>`;
  document.body.appendChild(dialog);

  // The card: the rendering and a "See all details" button open the pop-up, like the Curran Series cards
  media.removeAttribute('data-lightbox-group');
  media.classList.add('fp-plan-media--btn');
  media.setAttribute('role', 'button');
  media.setAttribute('tabindex', '0');
  media.setAttribute('aria-label', `See all details for ${name}`);
  media.dataset.dialogOpen = id;
  media.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); dialog.showModal(); } });
  const open = plan.querySelector('.fp-plan-open');
  if (open) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'fp-plan-details';
    btn.setAttribute('aria-haspopup', 'dialog');
    btn.dataset.dialogOpen = id;
    btn.textContent = 'See all details';
    open.replaceWith(btn);
    const gbw = HOMESTEAD[name] || {};
    const width = gbw.width || (gbw.size ? gbw.size.split(' × ')[0] : '');
    if (width) {
      const w = document.createElement('span');
      w.className = 'fp-plan-width';
      w.textContent = `${width} wide`;
      btn.after(w);
    }
  }
});
document.querySelectorAll('[data-fp-catalog]').forEach((root) => {
  const MINIMUMS = window.MIDDLEBROOK_GWC_MINIMUMS || {};
  const COLUMN = { ranch: 2, story15: 3, story2: 4 };
  const dash = '–';

  // Every lot range as its own choice: "Plat 4, lots 1–9", or just "Plat 1" when one rule covers the whole plat
  const ranges = Object.entries(MINIMUMS).flatMap(([plat, rows]) => rows.map((row) => ({
    plat, row, label: rows.length > 1 ? `${plat}, lots ${row[0]}${dash}${row[1]}` : plat
  })));
  const plans = Array.from(root.querySelectorAll('.fp-plan'));
  const fits = (plan, range) => COLUMN[plan.dataset.type] && Number(plan.dataset.sf) >= range.row[COLUMN[plan.dataset.type]];
  const list = (labels) => labels.length < 3 ? labels.join(' and ') : `${labels.slice(0, -1).join(', ')}, and ${labels[labels.length - 1]}`;

  // December 29, 2026 (client): the "Fits my lot" filter and the lot-by-lot line under each plan are gone. One highlighted
  // note above the filters says every plan can be modified to meet the minimum on any lot. The code below stays ready
  // if a [data-fp-lots] menu is ever added back.
  const lotMenu = root.querySelector('[data-fp-lots]');
  if (lotMenu) {
    ranges.forEach((r, i) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'fp-check';
      b.dataset.fpLotpick = String(i);
      b.setAttribute('aria-pressed', 'false');
      b.textContent = r.label;
      lotMenu.appendChild(b);
    });
  }
  const lotButtons = lotMenu ? lotMenu.querySelectorAll('[data-fp-lotpick]') : [];

  // Style and Series work like checkboxes: tick any number; nothing ticked shows everything
  const checks = root.querySelectorAll('[data-fp-type], [data-fp-set]');
  const count = root.querySelector('[data-fp-count]');
  const empty = root.querySelector('[data-fp-empty]');
  const clears = root.querySelectorAll('[data-fp-reset]');
  const clearLink = root.querySelector('.fp-clear');
  const toggles = root.querySelectorAll('[data-fp-dd-toggle]');
  const pickedButtons = (attr) => Array.from(root.querySelectorAll(`[${attr}][aria-pressed="true"]`));

  // Sort (December 29, 2026): Featured keeps the page order; square feet and bedrooms sort either way.
  // Bedrooms come from each card's figures; plans with the same bedroom count fall back to square feet.
  const listEl = root.querySelector('.fp-list');
  const beds = (plan) => {
    const fig = Array.from(plan.querySelectorAll('.fp-figs > div')).find((d) => /bed/.test(d.querySelector('dd').textContent));
    return fig ? parseFloat(fig.querySelector('dt').textContent) || 0 : 0;
  };
  plans.forEach((plan, i) => { plan.dataset.order = String(i); plan.dataset.beds = String(beds(plan)); });
  const sortButtons = root.querySelectorAll('[data-fp-sort]');
  const sortToggle = root.querySelector('[data-fp-sort-toggle]');
  const SORTS = {
    'sf-asc': (a, b) => a.dataset.sf - b.dataset.sf,
    'sf-desc': (a, b) => b.dataset.sf - a.dataset.sf,
    'beds-asc': (a, b) => (a.dataset.beds - b.dataset.beds) || (a.dataset.sf - b.dataset.sf),
    'beds-desc': (a, b) => (b.dataset.beds - a.dataset.beds) || (b.dataset.sf - a.dataset.sf)
  };
  sortButtons.forEach((btn) => btn.addEventListener('click', () => {
    sortButtons.forEach((b) => b.setAttribute('aria-checked', String(b === btn)));
    const by = SORTS[btn.dataset.fpSort] || ((a, b) => a.dataset.order - b.dataset.order);
    plans.slice().sort(by).forEach((plan) => listEl.appendChild(plan));
    if (sortToggle) {
      sortToggle.textContent = btn.textContent;
      sortToggle.classList.toggle('is-active', !!btn.dataset.fpSort);
      sortToggle.setAttribute('aria-expanded', 'false');
      document.getElementById(sortToggle.getAttribute('aria-controls')).hidden = true;
    }
  }));

  // Each dropdown button shows what is chosen, such as "Style: Ranch, 2-story"
  const labelToggles = () => toggles.forEach((tg) => {
    if (tg === sortToggle) return;
    const names = Array.from(document.getElementById(tg.getAttribute('aria-controls')).querySelectorAll('[aria-pressed="true"]')).map((b) => b.textContent);
    tg.textContent = !names.length ? tg.dataset.label : names.length > 2 ? `${tg.dataset.label}: ${names.length} chosen` : `${tg.dataset.label}: ${names.join(', ')}`;
    tg.classList.toggle('is-active', names.length > 0);
  });

  const apply = () => {
    const types = pickedButtons('data-fp-type').map((b) => b.dataset.fpType);
    const sets = pickedButtons('data-fp-set').map((b) => b.dataset.fpSet);
    const lots = pickedButtons('data-fp-lotpick').map((b) => ranges[Number(b.dataset.fpLotpick)]);
    let shown = 0;
    plans.forEach((plan) => {
      const ok = (!types.length || types.includes(plan.dataset.type)) && (!sets.length || sets.includes(plan.dataset.set)) && (!lots.length || lots.some((r) => fits(plan, r)));
      plan.hidden = !ok;
      if (ok) shown += 1;
    });
    count.textContent = `${shown} ${shown === 1 ? 'plan' : 'plans'}`;
    if (empty) empty.hidden = shown > 0;
    if (clearLink) clearLink.hidden = !types.length && !sets.length && !lots.length;
    labelToggles();
  };

  [...checks, ...lotButtons].forEach((btn) => btn.addEventListener('click', () => {
    btn.setAttribute('aria-pressed', String(btn.getAttribute('aria-pressed') !== 'true'));
    apply();
  }));
  clears.forEach((link) => link.addEventListener('click', (e) => {
    e.preventDefault();
    root.querySelectorAll('.fp-check[aria-pressed]').forEach((b) => b.setAttribute('aria-pressed', 'false'));
    apply();
  }));

  // Open and close the menus: one open at a time; click outside or press Escape to close
  const closeAll = (except) => toggles.forEach((tg) => {
    if (tg === except) return;
    tg.setAttribute('aria-expanded', 'false');
    document.getElementById(tg.getAttribute('aria-controls')).hidden = true;
  });
  toggles.forEach((tg) => tg.addEventListener('click', () => {
    const open = tg.getAttribute('aria-expanded') !== 'true';
    closeAll(tg);
    tg.setAttribute('aria-expanded', String(open));
    document.getElementById(tg.getAttribute('aria-controls')).hidden = !open;
  }));
  document.addEventListener('click', (e) => { if (!e.target.closest('[data-fp-dd]')) closeAll(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeAll(); });
});