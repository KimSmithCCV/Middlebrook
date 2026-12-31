// Old site section links (December 28, 2026). _redirects sends each old page to a new one, and the browser keeps the
// old "#section" part. If that section doesn't exist on the new page, this sends the visitor where it moved.
// Listed by the new page each old page redirects to. '' means stay at the top of this page. Update with _redirects.
(() => {
  const OLD_SITE_ANCHORS = {
    index: { calendar: 'events.html#calendar' },
    vision: { 'what-is-an-agrihood': 'blog-what-is-an-agrihood.html', 'about-middlebrook': '', 'the-vision': '', 'middlebrook-book': '', 'middlebrook-messenger': '', 'in-the-news': 'press.html#in-the-news' },
    'our-team': { 'contact-us': '', 'lot-home-sales': '#kalen-ludwig', 'middlebrook-events': '#jayne-durnin', 'middlebrook-farm': '#mosa-shayan', 'middlebrook-developer': '#tim-portzen', social_media: '#stay', directions: 'middlebrook-town-center.html#tw-visit', 'in-the-news': 'press.html#in-the-news' },
    events: { events: '', 'smoke-sip-bbq-festival': 'smoke-and-sip-bbq-festival.html', 'fridays-at-the-farm': 'fridays-at-the-farm.html', 'middlebrook-porchfest': 'porchfest.html', 'reserve-a-spot': 'farmhouse-and-farm-grounds.html' },
    // The old menu's Live in the Agrihood links were numbered: 1 Townhomes, 2 Villas, 3 Homes, 4 Cottages, 5 Lots, 6 Rent
    'homes-for-sale': { 1: 'townhomes.html', 2: 'villas.html', 3: 'single-family.html', 4: 'cottages.html', 5: 'lots.html', 6: 'middlebrook-lofts.html', 'live-in-the-agrihood': '', 'homes-for-sale': '', 'the-homestead-townhomes': 'townhomes.html', 'the-villas-at-middlebrook': 'villas.html', 'cottages-for-sale': 'cottages.html', 'lots-for-sale': 'lots.html', 'for-rent': 'middlebrook-lofts.html', philosophy: 'design-guidelines.html' },
    'town-garden': { 'shop-our-produce': '#farm-stand', 'middlebrook-garden': '', 'wilson-s-orchard': 'wilsons-orchard-and-farm.html', meadow: 'middlebrook-meadow.html', calendar: 'events.html#calendar' },
    'middlebrook-town-center': { 'town-center': '', directions: '#tw-visit', 'middlebrook-farm': 'town-garden.html', 'the-farm': 'town-garden.html', 'middlebrook-mercantile': 'the-merc.html', 'middlebrook-park': 'mayor-tom-becker-park.html', 'great-western-bike-trail': 'great-western-trail.html', 'middlebrook-airbnb': 'middlebrook-vacation-rental.html', farmhouse: 'middlebrook-farmhouse.html', 'market-hall': 'market-hall.html' }
  };
  const id = decodeURIComponent(location.hash.slice(1));
  if (!id || document.getElementById(id)) return;
  const page = (location.pathname.split('/').pop() || 'index').replace(/\.html$/, '');
  const map = OLD_SITE_ANCHORS[page];
  if (!map || !(id in map)) return;
  const to = map[id];
  if (to === '') { history.replaceState(null, '', location.pathname + location.search); return; }
  if (to.startsWith('#')) { history.replaceState(null, '', to); const el = document.getElementById(to.slice(1)); if (el) el.scrollIntoView(); return; }
  location.replace(to);
})();
document.addEventListener('DOMContentLoaded', () => {
  const yearNode = document.getElementById('year');
  if (yearNode) {
    yearNode.textContent = new Date().getFullYear();
  }

  const escapeHtml = (value) => String(value).replace(/[&<>"']/g, (char) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[char]));
  // [Bracketed] text is unfinished copy; flag it visibly so it can't ship unnoticed.
  const formatCopy = (value) => escapeHtml(value).replace(/\[([^\]]+)\]/g, '<span class="is-tbd">$1</span>');

  // Drive times (drive-times.js): a row on the home page, and rows in the press page facts
  const driveTimes = window.MIDDLEBROOK_DRIVE_TIMES || [];
  document.querySelectorAll('[data-drive-times]').forEach((list) => {
    list.innerHTML = driveTimes.map((item) => `
      <li><span class="accent drive-times-min">${formatCopy(item.minutes)}<small>min</small></span><span class="drive-times-place">${formatCopy(item.place)}</span></li>`).join('');
  });
  document.querySelectorAll('[data-drive-line]').forEach((line) => {
    line.innerHTML = driveTimes.map((item) => `${formatCopy(item.minutes)} min to ${formatCopy(item.place)}`).join(' · ');
  });
  document.querySelectorAll('[data-drive-time-facts]').forEach((slot) => {
    slot.outerHTML = driveTimes.map((item) => `
      <div class="press-fact"><dt>Drive to ${formatCopy(item.place)}</dt><dd>${formatCopy(item.minutes)} minutes</dd></div>`).join('');
  });
  // Press page At a glance band: one big-number stat per drive time
  document.querySelectorAll('[data-drive-time-stats]').forEach((slot) => {
    slot.outerHTML = driveTimes.map((item) => `
      <div class="stat"><div class="accent stat-value">${formatCopy(item.minutes)}<span class="stat-unit">min</span></div><div class="stat-label">drive to ${formatCopy(item.place)}</div></div>`).join('');
  });

  const testimonialSection = document.querySelector('[data-testimonial]');

  if (testimonialSection) {
    const testimonial = (window.MIDDLEBROOK_TESTIMONIALS || {})[testimonialSection.dataset.testimonial];
    if (testimonial) {
      testimonialSection.querySelector('[data-testimonial-quote]').innerHTML = formatCopy(testimonial.quote);
      testimonialSection.querySelector('[data-testimonial-name]').innerHTML = formatCopy(testimonial.name);
      const photo = testimonialSection.querySelector('[data-testimonial-photo]');
      if (photo && testimonial.photo) {
        photo.src = testimonial.photo;
        photo.alt = testimonial.alt || '';
        photo.closest('.resident-photo').hidden = false;
        testimonialSection.classList.add('has-photo');
      }
    } else {
      testimonialSection.hidden = true;
    }
  }

  // Farm Stand availability (farm-stand.js): full list on The Town Garden page,
  // and a short "{produce}" summary that this-week.js can drop into its text.
  const farmStand = window.MIDDLEBROOK_FARM_STAND;
  const farmStandList = document.querySelector('[data-farm-stand-list]');

  if (farmStand && farmStandList && !farmStand.closed && farmStand.items && farmStand.items.length) {
    farmStandList.querySelector('[data-farm-stand-updated]').textContent = `Updated ${farmStand.updated}. While supplies last.`;
    farmStandList.querySelector('[data-farm-stand-items]').innerHTML = farmStand.items.map((item) => `
      <li>
        <span class="farm-stand-item-name">${formatCopy(item.name)}</span>
        ${item.price ? `<span class="farm-stand-item-price">${formatCopy(item.price)}</span>` : ''}
        ${item.note ? `<span class="farm-stand-item-note">${formatCopy(item.note)}</span>` : ''}
      </li>`).join('');
    farmStandList.hidden = false;
  }

  // Homes for sale (listings.js): each home type page shows the homes whose "type" matches data-listings.
  // With none listed, the page keeps its built-in "nothing listed right now" message.
  const listings = window.MIDDLEBROOK_LISTINGS || { homes: [] };
  const listingId = (home) => String(home.address || home.plan || '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  // Homes for Sale: a box under the filters for the Great Western Crossing lots, counted from the Groov lot data
  // (gwc-lots-snapshot.js): how many are for sale, the acre range, and the lowest price. Hidden if none are for sale.
  const lotBox = document.querySelector('[data-lot-box]');
  if (lotBox) {
    const lots = ((window.MIDDLEBROOK_GWC_SNAPSHOT || {}).properties || []).filter((p) => /^for ?sale$/i.test(p.status || '') && Number(p.price) > 0);
    if (lots.length) {
      const low = Math.min(...lots.map((p) => Number(p.price)));
      lotBox.innerHTML = `
        <a href="lots.html" class="lot-side-photo"><img src="images/single-family/middlebrook-great-western-crossing-aerial-evening-2026.webp" alt="Aerial view of homes and open lots in Great Western Crossing at dusk" loading="lazy" decoding="async"></a>
        <div class="lot-side-body">
          <p class="label lot-side-place">Great Western Crossing</p>
          <h2 class="serif lot-side-title">Lots for sale</h2>
          <p class="accent lot-side-price">From $${low.toLocaleString('en-US')}</p>
          <p class="lot-side-facts">Lot sizes vary, with larger lots in Plat 7. Pick your lot on the map and bring your own builder.</p>
          <a href="lots.html" class="underline-link lot-side-link">See the lot map</a>
          <p class="lot-side-agent">Listed by Kalen Ludwig, REALTOR®, Peoples Company</p>
        </div>`;
      lotBox.hidden = false;
    }
  }  document.querySelectorAll('[data-listings]').forEach((section) => {
    const homes = (listings.homes || []).filter((home) => section.dataset.listings === 'all' || home.type === section.dataset.listings);
    const rows = section.querySelector('[data-listings-rows]');
    const updated = section.querySelector('[data-listings-updated]');
    if (updated && listings.updated) updated.textContent = `Updated ${listings.updated}. Pricing and availability subject to change.`;
    if (!homes.length || !rows) return;

    rows.innerHTML = homes.map((home, index) => {
      // Model homes can leave out the address; the plan name becomes the title
      const title = home.address || home.plan || 'Home';
      const photos = home.photos || (home.photo ? [{ src: home.photo, alt: title }] : []);
      // Single-family photos open the home's listing instead of the lightbox
      const photoLinks = home.type === 'single-family' && Boolean(home.link);
      // Each spec is a large figure over a small label, e.g. "3" over "beds"
      const specs = [
        home.count ? [home.count, home.type === 'lots' ? 'lots for sale' : 'available'] : null,
        home.beds ? [home.beds, Number(home.beds) === 1 ? 'bed' : 'beds'] : null,
        home.baths ? [home.baths, Number(home.baths) === 1 ? 'bath' : 'baths'] : null,
        home.sqft ? [home.sqft, 'sq ft'] : null,
        home.lowerLevel ? [`+${home.lowerLevel}`, 'sq ft finished lower level'] : null,
        home.commercial ? [`+${home.commercial}`, 'commercial'] : null,
        home.garage ? [home.garage, 'car garage'] : null,
        home.acres ? [home.acres, 'acres'] : null
      ].filter(Boolean).map(([figure, label]) => `<div><dt class="accent">${formatCopy(figure)}</dt><dd>${formatCopy(label)}</dd></div>`).join('');
      // Type label for rows without a plan name (single-family homes), and the directory's filters
      const typeLabel = { townhomes: 'Townhome', villas: 'Villa', cottages: 'Cottage', 'single-family': 'Single-family home', lots: 'Lot', 'live-work': 'LiveWork Townhome' }[home.type] || '';
      const kicker = [home.address ? (home.plan || typeLabel) : '', home.neighborhood].filter(Boolean).map(formatCopy).join(' · ');
      const priceValue = Number(String(home.price || '').replace(/[^0-9.]/g, '')) || 0;
      // Builder on one line, the listing agent on the next, e.g. "Listed by Kalen Ludwig, REALTOR® | Peoples Company | Cumming, Iowa | Licensed in Iowa"
      const team = home.builder ? formatCopy(home.builder) : '';
      const listedBy = home.agent ? `Listed by ${formatCopy(home.agent)}` : '';
      // Agent emails open with the address already in the subject line
      const contacts = (home.contacts || []).filter((person) => person.email);
      // December 30, 2026 (client): "Schedule an agent tour" link to the first contact (Kalen for Peoples Company homes)
      const contactLine = contacts.length
        ? `<p class="listing-contact"><a href="mailto:${escapeHtml(contacts[0].email)}?subject=${encodeURIComponent(`Tour request: ${title}, Middlebrook`)}">Schedule an agent tour</a></p>`
        : '';
      const link = home.link && !/^https?:/.test(home.link)
        ? `<a href="${escapeHtml(home.link)}" class="underline-link">${formatCopy(home.linkText || 'View listing')}</a>`
        : home.link
        ? `<a href="${escapeHtml(home.link)}" class="underline-link" target="_blank" rel="noopener">View listing<span class="sr-only"> for ${escapeHtml(title)} (opens in a new tab)</span></a>`
        : (contactLine ? '' : `<a href="#request-info" class="underline-link">Ask about this home</a>`);
      return `
        <li class="listing" id="${listingId(home)}" data-type="${escapeHtml(home.type || '')}" data-price="${priceValue}" data-beds="${Number(home.beds) || 0}" data-baths="${Number(home.baths) || 0}" data-sqft="${Number(String(home.sqft || '').replace(/[^0-9]/g, '')) || 0}" data-status="${escapeHtml(home.status || '')}" data-tour="${home.tour ? '1' : ''}" data-order="${index}" data-search="${escapeHtml([title, home.plan, typeLabel, home.neighborhood, home.builder, home.status].filter(Boolean).join(' ').toLowerCase())}">
          <div class="listing-media pin-gallery" aria-label="${escapeHtml(title)} photos">
            <div class="listing-photo"${photoLinks ? '' : ' data-lightbox-group'}>
              ${photos.map((photo, i) => photoLinks
                ? `<a href="${escapeHtml(home.link)}" class="listing-photo-open listing-photo-link" data-gallery-image target="_blank" rel="noopener"${i ? ' hidden' : ''} aria-label="View the listing for ${escapeHtml(title)} (opens in a new tab)" style="--bg: url('${escapeHtml(photo.src)}')"><img src="${escapeHtml(photo.src)}" alt="${escapeHtml(photo.alt || title)}" loading="lazy" decoding="async"></a>`
                : `<button type="button" class="listing-photo-open" data-gallery-image data-lightbox="${i}"${i ? ' hidden' : ''} aria-label="View larger photo ${i + 1} of ${photos.length}" style="--bg: url('${escapeHtml(photo.src)}')"><img src="${escapeHtml(photo.src)}" alt="${escapeHtml(photo.alt || title)}" loading="lazy" decoding="async"></button>`).join('')}
              ${home.status ? `<span class="pin-tag">${formatCopy(home.status)}</span>` : ''}
            </div>
            ${photos.length > 1 ? `
              <div class="listing-photo-controls">
                <button class="th-gallery-arrow pin-gallery-prev" type="button" aria-label="Previous ${escapeHtml(title)} photo"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M10 3L5 8l5 5"/></svg></button>
                <span class="listing-photo-count"><span class="pin-gallery-count" aria-live="polite">1 / ${photos.length}</span> photos</span>
                <button class="th-gallery-arrow pin-gallery-next" type="button" aria-label="Next ${escapeHtml(title)} photo"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M6 3l5 5-5 5"/></svg></button>
              </div>` : ''}
          </div>
          <div class="listing-main">
            ${kicker ? `<p class="listing-plan">${kicker}</p>` : ''}
            <h3 class="serif listing-address">${formatCopy(title)}</h3>
            ${specs ? `<dl class="listing-specs">${specs}</dl>` : ''}
            ${home.perk ? `<p class="listing-perk">${formatCopy(home.perk)}</p>` : ''}
            ${home.features && !('hideFeatures' in section.dataset) ? `<p class="listing-features">${formatCopy(home.features)}</p>` : ''}
            ${team ? `<p class="listing-team">${team}</p>` : ''}${listedBy ? `<p class="listing-team listing-agent">${listedBy}</p>` : ''}
          </div>
          <div class="listing-side">
            <p class="accent listing-price">${formatCopy(home.price || '')}</p>
            ${link}
            ${contactLine}
            ${home.tour ? `<p class="listing-contact listing-tour"><a href="${escapeHtml(home.tour)}" target="_blank" rel="noopener">Schedule a self-tour<span class="sr-only"> for ${escapeHtml(title)} (opens in a new tab)</span></a></p>` : ''}
            <button type="button" class="listing-share" data-share-listing="${listingId(home)}" data-share-title="${escapeHtml(title)}, Middlebrook">
              <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 10V2M5 5l3-3 3 3M3 9v4.5h10V9"/></svg><span data-share-label>Share this home</span>
            </button>
          </div>
        </li>`;
    }).join('');
    rows.hidden = false;

    // Share a listing: the phone's share menu where available, otherwise copy the link
    rows.querySelectorAll('[data-share-listing]').forEach((button) => {
      button.addEventListener('click', async () => {
        const url = `${window.location.origin}${window.location.pathname}#${button.dataset.shareListing}`;
        const label = button.querySelector('[data-share-label]');
        const resetText = label.textContent;
        if (navigator.share) {
          try { await navigator.share({ title: button.dataset.shareTitle, url }); } catch (error) { /* closed the share menu */ }
          return;
        }
        try {
          await navigator.clipboard.writeText(url);
          label.textContent = 'Link copied';
        } catch (error) {
          window.prompt('Copy this link to share the home:', url);
        }
        setTimeout(() => { label.textContent = resetText; }, 2200);
      });
    });

    // Opening a shared link jumps to that home (the rows are drawn after the page loads)
    const shared = window.location.hash && document.getElementById(decodeURIComponent(window.location.hash.slice(1)));
    if (shared) {
      requestAnimationFrame(() => shared.scrollIntoView({ block: 'start' }));
      shared.classList.add('is-shared');
    }
    const empty = section.querySelector('[data-listings-empty]');
    if (empty) empty.hidden = true;
  });

  const produceSummary = (() => {
    const names = ((farmStand && farmStand.items) || [])
      .filter((item) => item.price)
      .slice(0, 4)
      .map((item) => item.short || item.name.toLowerCase());
    return names.length ? `${names.join(', ')}, and more` : '';
  })();

  (window.MIDDLEBROOK_THIS_WEEK || []).forEach((item) => {
    if (item.detail && item.detail.includes('{produce}')) {
      item.detail = produceSummary ? item.detail.replace('{produce}', produceSummary) : item.detail.replace(/\s*On the shelves[^.]*\{produce\}\.?/, '');
    }
  });

  // Single cards elsewhere on the site that mirror one "This week" item, e.g. data-week-card="Middlebrook Farm Stand".
  // If the item is missing or out of its date range, the card keeps its built-in fallback text.
  document.querySelectorAll('[data-week-card]').forEach((card) => {
    const todayIso = new Date().toLocaleDateString('en-CA');
    const item = (window.MIDDLEBROOK_THIS_WEEK || []).find((entry) => entry.label === card.dataset.weekCard
      && (!entry.showFrom || entry.showFrom <= todayIso) && (!entry.showUntil || entry.showUntil >= todayIso));
    if (item) {
      card.innerHTML = `
        <p class="serif farm-stand-now-title">${formatCopy(item.title)}</p>
        ${item.detail ? `<p class="farm-stand-now-detail">${formatCopy(item.detail)}</p>` : ''}
        ${item.link ? `<a href="${escapeHtml(item.link.href)}" class="underline-link">${formatCopy(item.link.text)}</a>` : ''}`;
    }
  });

  // Top bar above the menu (home page): one dropdown per "This week" item, opened one at a time
  const topbar = document.querySelector('[data-topbar]');
  if (topbar) {
    const todayIso = new Date().toLocaleDateString('en-CA');
    const items = (window.MIDDLEBROOK_THIS_WEEK || [])
      .filter((item) => (!item.showFrom || item.showFrom <= todayIso) && (!item.showUntil || item.showUntil >= todayIso));
    // nextEvents: fill the item from the next events in events-calendar.js (date order, past ones skipped)
    const longDate = (iso) => new Date(`${iso}T12:00:00`).toLocaleDateString('en-US', { month: 'long', day: 'numeric' });
    items.forEach((item) => {
      if (!item.nextEvents) return;
      const next = (window.MIDDLEBROOK_EVENTS || [])
        .filter((e) => (e.ends || e.date) >= todayIso)
        .sort((a, b) => (a.date < b.date ? -1 : a.date > b.date ? 1 : 0))
        .slice(0, item.nextEvents);
      if (!next.length) return;
      item.title = `${next[0].title}, ${longDate(next[0].date)}`;
      item.events = next;
    });
    if (items.length) {
      topbar.innerHTML = `<ul class="topbar-list">${items.map((item, i) => `
        <li class="topbar-item">
          <button type="button" class="topbar-toggle" aria-expanded="false" aria-controls="topbar-panel-${i}">
            <span class="topbar-label">${formatCopy(item.label)}</span>
            <span class="topbar-peek">${formatCopy(item.title)}</span>
            <svg viewBox="0 0 12 8" aria-hidden="true"><path d="M1 1.5l5 5 5-5"/></svg>
          </button>
          <div class="topbar-panel" id="topbar-panel-${i}" hidden>
            ${item.events ? `<ul class="topbar-events">${item.events.map((e) => `
              <li><a href="events.html#${escapeHtml(window.MIDDLEBROOK_EVENT_ID ? window.MIDDLEBROOK_EVENT_ID(e) : '')}">
                ${e.type ? `<span class="topbar-event-type">${formatCopy(e.type)}</span>` : ''}
                <span class="serif topbar-event-title">${formatCopy(e.title)}</span>
                <span class="topbar-event-meta">${formatCopy([e.when, e.location].filter(Boolean).join(' · '))}</span>
              </a></li>`).join('')}</ul>` : `
            <p class="serif topbar-panel-title">${formatCopy(item.title)}</p>
            ${item.detail ? `<p class="topbar-panel-detail">${formatCopy(item.detail)}</p>` : ''}`}
            ${[item.link, item.link2].filter(Boolean).length ? `<p class="topbar-links">${[item.link, item.link2].filter(Boolean).map((link) => `<a href="${escapeHtml(link.href)}" class="underline-link"${/^https?:/.test(link.href) ? ' target="_blank" rel="noopener"' : ''}>${formatCopy(link.text)}</a>`).join('')}</p>` : ''}
          </div>
        </li>`).join('')}</ul>`;
      topbar.hidden = false;
      document.body.classList.add('has-topbar');
      const toggles = Array.from(topbar.querySelectorAll('.topbar-toggle'));
      const setOpen = (target) => toggles.forEach((button) => {
        const open = button === target && button.getAttribute('aria-expanded') !== 'true';
        button.setAttribute('aria-expanded', String(open));
        document.getElementById(button.getAttribute('aria-controls')).hidden = !open;
      });
      toggles.forEach((button) => button.addEventListener('click', () => setOpen(button)));
      document.addEventListener('click', (event) => { if (!topbar.contains(event.target)) setOpen(null); });
      document.addEventListener('keydown', (event) => { if (event.key === 'Escape') setOpen(null); });
    }
  }

  const weekSection = document.querySelector('[data-this-week-section]');

  if (weekSection) {
    const weekList = weekSection.querySelector('[data-this-week]');
    const weekOf = weekSection.querySelector('[data-week-of]');
    const today = new Date();
    const toIsoDate = (date) => `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
    const todayIso = toIsoDate(today);

    const items = (Array.isArray(window.MIDDLEBROOK_THIS_WEEK) ? window.MIDDLEBROOK_THIS_WEEK : [])
      .filter((item) => (!item.showFrom || item.showFrom <= todayIso) && (!item.showUntil || item.showUntil >= todayIso));

    if (items.length) {
      const monday = new Date(today);
      monday.setDate(today.getDate() - ((today.getDay() + 6) % 7));
      if (weekOf) weekOf.textContent = `Week of ${monday.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}`;

      weekList.innerHTML = items.map((item) => `
        <li class="this-week-item">
          <p class="label">${formatCopy(item.label)}</p>
          <p class="serif this-week-item-title">${formatCopy(item.title)}</p>
          ${item.detail ? `<p class="this-week-item-detail">${formatCopy(item.detail)}</p>` : ''}
          ${item.link ? `<a href="${escapeHtml(item.link.href)}" class="underline-link">${formatCopy(item.link.text)}</a>` : ''}
        </li>`).join('');
    } else {
      weekSection.hidden = true;
    }
  }

  const nav = document.querySelector('[data-nav]');

  if (nav) {
    const navItems = Array.from(nav.querySelectorAll('.nav-item'));
    const navToggle = nav.querySelector('.nav-toggle');
    const desktopHover = window.matchMedia('(min-width: 1181px) and (hover: hover)');
    const isMobileMenu = () => window.matchMedia('(max-width: 1180px)').matches;
    const navScrim = document.createElement('div');
    let closeTimer;

    navScrim.className = 'nav-scrim';
    document.body.appendChild(navScrim);

    const setItemOpen = (item, open) => {
      item.classList.toggle('is-open', open);
      item.querySelector('.nav-trigger').setAttribute('aria-expanded', String(open));
    };

    const syncNavState = () => {
      const anyOpen = navItems.some((item) => item.classList.contains('is-open'));
      const menuOpen = nav.classList.contains('is-menu-open');
      nav.classList.toggle('is-solid', anyOpen || menuOpen);
      navScrim.classList.toggle('is-visible', anyOpen && !isMobileMenu());
    };

    const openItem = (item) => {
      clearTimeout(closeTimer);
      navItems.forEach((other) => setItemOpen(other, other === item));
      syncNavState();
    };

    const closeAllItems = () => {
      clearTimeout(closeTimer);
      navItems.forEach((item) => setItemOpen(item, false));
      syncNavState();
    };

    const setMenuOpen = (open) => {
      nav.classList.toggle('is-menu-open', open);
      navToggle.setAttribute('aria-expanded', String(open));
      document.body.classList.toggle('nav-locked', open);
      if (!open) {
        closeAllItems();
      }
      syncNavState();
    };

    navItems.forEach((item) => {
      const trigger = item.querySelector('.nav-trigger');

      trigger.addEventListener('click', () => {
        if (item.classList.contains('is-open')) {
          setItemOpen(item, false);
          syncNavState();
        } else if (isMobileMenu()) {
          setItemOpen(item, true);
          syncNavState();
        } else {
          openItem(item);
        }
      });

      item.addEventListener('mouseenter', () => {
        if (desktopHover.matches) {
          openItem(item);
        }
      });

      item.addEventListener('mouseleave', () => {
        if (desktopHover.matches) {
          closeTimer = setTimeout(closeAllItems, 180);
        }
      });
    });

    navToggle.addEventListener('click', () => {
      setMenuOpen(!nav.classList.contains('is-menu-open'));
    });

    const syncScrolled = () => {
      nav.classList.toggle('is-scrolled', window.scrollY > 40);
    };
    syncScrolled();
    window.addEventListener('scroll', syncScrolled, { passive: true });

    navScrim.addEventListener('click', closeAllItems);

    document.addEventListener('keydown', (event) => {
      if (event.key !== 'Escape') {
        return;
      }
      const openTrigger = nav.querySelector('.nav-item.is-open .nav-trigger');
      if (openTrigger && !isMobileMenu()) {
        closeAllItems();
        openTrigger.focus();
      } else if (nav.classList.contains('is-menu-open')) {
        setMenuOpen(false);
        navToggle.focus();
      }
    });

    document.addEventListener('click', (event) => {
      if (!nav.contains(event.target) && !isMobileMenu()) {
        closeAllItems();
      }
    });

    nav.addEventListener('focusout', (event) => {
      // relatedTarget is null for mouse clicks on non-focusable areas; the document click handler covers those.
      if (!isMobileMenu() && event.relatedTarget && !nav.contains(event.relatedTarget)) {
        closeAllItems();
      }
    });

    nav.querySelectorAll('.nav-menu a').forEach((link) => {
      link.addEventListener('click', () => {
        if (nav.classList.contains('is-menu-open')) {
          setMenuOpen(false);
        } else {
          closeAllItems();
        }
      });
    });

    window.addEventListener('resize', () => {
      if (!isMobileMenu() && nav.classList.contains('is-menu-open')) {
        setMenuOpen(false);
      }
      syncNavState();
    });
  }

  const featuredPins = document.querySelectorAll('.pin-featured');

  // Cards open to the right of their pin; pins on the right half of the map (class "pin-flip", set in map.js)
  // open to the left instead, so the card stays on screen. Clear any old inline position so the CSS decides.
  const constrainTooltip = (pin) => {
    const tooltip = pin.querySelector('.pin-tooltip');
    if (tooltip) {
      tooltip.style.left = '';
      tooltip.style.right = '';
      // On phones the map scrolls sideways, so a card near the edge got cut off: slide the map until the open card shows
      if (window.matchMedia('(max-width: 720px), (orientation: landscape) and (max-height: 500px)').matches) {
        setTimeout(() => {
          if (pin.classList.contains('is-active') && !tooltip.closest('.map-sheet')) tooltip.scrollIntoView({ block: 'nearest', inline: 'nearest', behavior: 'smooth' });
        }, 60);
      }
    }
  };

  const initializeGallery = (gallery) => {
    if (!gallery) {
      return;
    }

    const galleryImages = Array.from(gallery.querySelectorAll('[data-gallery-image]'));
    const galleryCount = gallery.querySelector('.pin-gallery-count');
    const galleryDots = Array.from(gallery.querySelectorAll('[data-gallery-dot]'));
    let activeGalleryImage = 0;

    const showGalleryImage = (nextIndex) => {
      activeGalleryImage = (nextIndex + galleryImages.length) % galleryImages.length;
      galleryImages.forEach((image, index) => {
        image.hidden = index !== activeGalleryImage;
      });
      if (galleryCount) {
        galleryCount.textContent = `${activeGalleryImage + 1} / ${galleryImages.length}`;
      }
      galleryDots.forEach((dot, index) => {
        dot.setAttribute('aria-current', String(index === activeGalleryImage));
      });
    };

    const prevButton = gallery.querySelector('.pin-gallery-prev');
    const nextButton = gallery.querySelector('.pin-gallery-next');
    if (prevButton) prevButton.addEventListener('click', (event) => {
      event.stopPropagation();
      showGalleryImage(activeGalleryImage - 1);
    });

    if (nextButton) nextButton.addEventListener('click', (event) => {
      event.stopPropagation();
      showGalleryImage(activeGalleryImage + 1);
    });

    galleryDots.forEach((dot, index) => {
      dot.addEventListener('click', (event) => {
        event.stopPropagation();
        showGalleryImage(index);
      });
    });

    showGalleryImage(0);
  };

  // Listing slideshows use the same gallery as the map cards
  document.querySelectorAll('.listing .pin-gallery, .vl-plan .pin-gallery, .ct-plan .pin-gallery').forEach(initializeGallery);

  // Cottage lot map (cottage-lots.js): a marker per lot; selecting one fills the detail card
  const cottageLots = window.MIDDLEBROOK_COTTAGE_LOTS;
  if (cottageLots) {
    const lots = cottageLots.lots || [];
    const soldCount = lots.filter((lot) => lot.sold).length;
    document.querySelectorAll('[data-lots-hero]').forEach((el) => { el.textContent = `${soldCount} of ${lots.length} sold`; });
    document.querySelectorAll('[data-lots-sold]').forEach((el) => { el.textContent = soldCount; });
    document.querySelectorAll('[data-lots-available]').forEach((el) => { el.textContent = lots.length - soldCount; });

    const money = (n) => `$${Number(n).toLocaleString('en-US')}`;
    const names = {
      plan: { one: 'One-story cottage', two: 'Two-story cottage' },
      pkg: { A: 'Package A · Buttercream paint', B: 'Package B · Fawn stain' },
      siding: { light: 'Worldly Grey', dark: 'Iron Ore' },
      accent: { oak: 'Sunbleached Oak', walnut: 'Cinnamon Walnut' }
    };

    document.querySelectorAll('[data-lot-map]').forEach((section) => {
      const markers = section.querySelector('[data-lot-markers]');
      const card = section.querySelector('[data-lot-card]');
      markers.innerHTML = lots.map((lot) => `
        <button type="button" class="ct-lot${lot.sold ? ' is-sold' : ''}" style="left: ${lot.x}%; top: ${lot.y}%;" data-lot="${lot.lot}"
          aria-label="Lot ${lot.lot}, ${escapeHtml(lot.address)}, ${names.plan[lot.plan]}${lot.sold ? ', sold' : ''}" aria-pressed="false">${lot.sold ? '<span class="ct-lot-sold accent" aria-hidden="true">S</span>' : `<span class="ct-dot ct-dot--${lot.pkg === 'A' ? 'paint' : 'stain'}"></span><span class="ct-dot ct-dot--${lot.siding}"></span><span class="ct-dot ct-dot--${lot.accent}"></span>`}</button>`).join('');

      const show = (lot) => {
        const base = cottageLots.basePrice[lot.plan];
        const price = lot.premium ? `${money(base + lot.premium)}<small>${money(base)} + ${money(lot.premium)} lot premium</small>` : money(base);
        const subject = encodeURIComponent(`Cottage lot ${lot.lot}, ${lot.address}`);
        card.innerHTML = `
          <div class="ct-lot-card-head">
            <p class="accent ct-lot-number">Lot ${lot.lot}</p>
            ${lot.sold ? '<span class="pin-tag ct-lot-status">Sold</span>' : '<span class="pin-tag ct-lot-status is-open">Available</span>'}
          </div>
          <h3 class="serif">${escapeHtml(lot.address)}</h3>
          <p class="ct-lot-plan">${names.plan[lot.plan]}</p>
          ${lot.sold ? '' : `<p class="accent ct-lot-price">${price}</p>`}
          <dl class="ct-lot-finishes">
            <div><dt>Interior</dt><dd><span class="ct-dot ct-dot--${lot.pkg === 'A' ? 'paint' : 'stain'}"></span>${names.pkg[lot.pkg]}</dd></div>
            <div><dt>Siding</dt><dd><span class="ct-dot ct-dot--${lot.siding}"></span>${names.siding[lot.siding]}</dd></div>
            <div><dt>Accent</dt><dd><span class="ct-dot ct-dot--${lot.accent}"></span>${names.accent[lot.accent]}</dd></div>
          </dl>
          ${lot.sold ? '' : `<p class="ct-lot-contact">Ask about this lot: email <a href="mailto:kalen@peoplescompany.com?subject=${subject}">Kalen</a> or <a href="mailto:keaton@peoplescompany.com?subject=${subject}">Keaton</a></p>`}`;
        markers.querySelectorAll('.ct-lot').forEach((m) => m.setAttribute('aria-pressed', String(Number(m.dataset.lot) === lot.lot)));
      };

      markers.addEventListener('click', (event) => {
        const marker = event.target.closest('.ct-lot');
        if (marker) show(lots.find((lot) => lot.lot === Number(marker.dataset.lot)));
      });
      const firstOpen = lots.find((lot) => !lot.sold);
      if (firstOpen) show(firstOpen);
    });
  }

  // Tabs ([data-tabs]): click or arrow keys switch panels
  document.querySelectorAll('[data-tabs]').forEach((group) => {
    const tabs = Array.from(group.querySelectorAll('[role="tab"]'));
    const select = (tab) => {
      tabs.forEach((t) => {
        const on = t === tab;
        t.setAttribute('aria-selected', String(on));
        t.tabIndex = on ? 0 : -1;
        document.getElementById(t.getAttribute('aria-controls')).hidden = !on;
      });
    };
    tabs.forEach((tab, i) => {
      tab.addEventListener('click', () => select(tab));
      tab.addEventListener('keydown', (e) => {
        const step = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
        if (!step) return;
        e.preventDefault();
        const next = tabs[(i + step + tabs.length) % tabs.length];
        select(next);
        next.focus();
      });
    });
    // A link to a panel (href="#panel-id", or arriving with that hash) opens its tab and scrolls to the section
    // A link to something inside a panel (such as one Vision Board idea) opens that panel and scrolls to it
    const open = (id) => {
      const target = document.getElementById(id);
      const panel = target && target.closest('[role="tabpanel"]');
      const tab = tabs.find((t) => t.getAttribute('aria-controls') === (panel ? panel.id : id));
      if (!tab) return false;
      select(tab);
      (panel && panel !== target ? target : group).scrollIntoView({ block: 'start' });
      return true;
    };
    document.querySelectorAll('a[href^="#"]').forEach((link) => link.addEventListener('click', (e) => {
      if (open(link.getAttribute('href').slice(1))) e.preventDefault();
    }));
    if (window.location.hash) open(decodeURIComponent(window.location.hash.slice(1)));
  });

  // Geothermal diagram: Winter / Summer buttons switch the flow direction and the explanation
  document.querySelectorAll('[data-geo-season]').forEach((section) => {
    const buttons = section.querySelectorAll('[data-season]');
    buttons.forEach((button) => button.addEventListener('click', () => {
      const season = button.dataset.season;
      section.dataset.geoSeason = season;
      buttons.forEach((b) => b.setAttribute('aria-pressed', String(b === button)));
      section.querySelectorAll('[data-season-text]').forEach((text) => { text.hidden = text.dataset.seasonText !== season; });
    }));
  });

  // Exterior color switch (Cottages): Light / Dark buttons swap which elevation shows
  document.querySelectorAll('[data-exterior]').forEach((block) => {
    const buttons = block.querySelectorAll('[data-exterior-option]');
    buttons.forEach((button) => {
      button.addEventListener('click', () => {
        const option = button.dataset.exteriorOption;
        buttons.forEach((b) => b.setAttribute('aria-pressed', String(b === button)));
        block.querySelectorAll('[data-exterior-img]').forEach((img) => { img.hidden = img.dataset.exteriorImg !== option; });
      });
    });
  });

  // Photos close to the frame's shape fill it edge to edge (a slight crop), so no thin blurred strip shows.
  // Clearly different shapes (tall photos, floor plans) keep the full image on a blurred backdrop.
  document.querySelectorAll('.listing-photo-open img').forEach((img) => {
    const fit = () => {
      const frame = img.closest('.listing-photo');
      if (!img.naturalWidth || !frame || !frame.clientHeight) return;
      const difference = (img.naturalWidth / img.naturalHeight) / (frame.clientWidth / frame.clientHeight);
      img.closest('.listing-photo-open').classList.toggle('is-fill', difference > 0.82 && difference < 1.22);
    };
    if (img.complete) fit(); else img.addEventListener('load', fit, { once: true });
  });

  // Lightbox: click any photo inside a [data-lightbox-group] to see it full screen, then step through the group
  const lightboxGroups = document.querySelectorAll('[data-lightbox-group]');
  if (lightboxGroups.length) {
    const lightbox = document.createElement('dialog');
    lightbox.className = 'lightbox';
    lightbox.setAttribute('aria-label', 'Photo viewer');
    lightbox.innerHTML = `
      <button class="lightbox-close" type="button" aria-label="Close photo viewer"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 3l10 10M13 3L3 13"/></svg></button>
      <button class="lightbox-arrow lightbox-prev" type="button" aria-label="Previous photo"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M10 3L5 8l5 5"/></svg></button>
      <figure class="lightbox-figure"><img alt=""><figcaption class="lightbox-caption"><span data-lightbox-alt></span><span class="lightbox-count" data-lightbox-count></span></figcaption></figure>
      <button class="lightbox-arrow lightbox-next" type="button" aria-label="Next photo"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M6 3l5 5-5 5"/></svg></button>`;
    document.body.appendChild(lightbox);
    const lightboxImage = lightbox.querySelector('img');
    let lightboxPhotos = [];
    let lightboxIndex = 0;

    const showLightbox = (index) => {
      lightboxIndex = (index + lightboxPhotos.length) % lightboxPhotos.length;
      const photo = lightboxPhotos[lightboxIndex];
      lightboxImage.src = photo.currentSrc || photo.src;
      lightboxImage.alt = photo.alt;
      lightbox.querySelector('[data-lightbox-alt]').textContent = photo.alt;
      lightbox.querySelector('[data-lightbox-count]').textContent = `${lightboxIndex + 1} / ${lightboxPhotos.length}`;
      lightbox.classList.toggle('is-single', lightboxPhotos.length < 2);
    };

    lightboxGroups.forEach((group) => {
      group.addEventListener('click', (event) => {
        const image = event.target.closest('img');
        if (!image || !group.contains(image)) return;
        lightboxPhotos = Array.from(group.querySelectorAll('img'));
        showLightbox(lightboxPhotos.indexOf(image));
        lightbox.showModal();
      });
    });

    // A button with data-open-photo="N" opens photo N of the photo group in its row (used for floor plans)
    document.querySelectorAll('[data-open-photo]').forEach((button) => {
      const group = button.closest('li, section').querySelector('[data-lightbox-group]');
      if (!group) return;
      button.addEventListener('click', () => {
        lightboxPhotos = Array.from(group.querySelectorAll('img'));
        showLightbox(Number(button.dataset.openPhoto) || 0);
        lightbox.showModal();
      });
    });

    lightbox.querySelector('.lightbox-prev').addEventListener('click', () => showLightbox(lightboxIndex - 1));
    lightbox.querySelector('.lightbox-next').addEventListener('click', () => showLightbox(lightboxIndex + 1));
    lightbox.querySelector('.lightbox-close').addEventListener('click', () => lightbox.close());
    lightbox.addEventListener('click', (event) => { if (event.target === lightbox) lightbox.close(); });
    lightbox.addEventListener('keydown', (event) => {
      if (event.key === 'ArrowRight') showLightbox(lightboxIndex + 1);
      if (event.key === 'ArrowLeft') showLightbox(lightboxIndex - 1);
    });
  }

  featuredPins.forEach((pin) => {
    constrainTooltip(pin);
    initializeGallery(pin.querySelector('.pin-gallery'));

    // Only some featured pins have a video; skip the video wiring for the rest
    const videoDialog = pin.querySelector('.townhome-video-dialog');
    const videoButton = pin.querySelector('.pin-video-button');
    if (videoDialog && videoButton) {
      const townhomeVideo = videoDialog.querySelector('video');

      videoButton.addEventListener('click', () => {
        pin.classList.add('is-active');
        videoDialog.showModal();
        townhomeVideo.play().catch(() => {});
      });

      videoDialog.querySelector('.townhome-video-close').addEventListener('click', () => {
        videoDialog.close();
      });

      videoDialog.addEventListener('close', () => {
        townhomeVideo.pause();
        townhomeVideo.currentTime = 0;
      });
    }

    pin.addEventListener('click', (event) => {
      if (event.target.closest('a, button, dialog')) {
        return;
      }

      const isOpen = pin.classList.contains('is-active');
      pin.classList.toggle('is-active', !isOpen);
    });

    pin.addEventListener('mouseleave', () => {
      if (!pin.matches(':focus-within')) {
        pin.classList.remove('is-active');
      }
    });

    pin.addEventListener('focusin', () => {
      pin.classList.add('is-active');
    });

    pin.addEventListener('focusout', (event) => {
      if (!pin.contains(event.relatedTarget)) {
        pin.classList.remove('is-active');
      }
    });

    ['mouseenter', 'focusin', 'pointerdown'].forEach((type) => pin.addEventListener(type, () => constrainTooltip(pin)));
  });

  document.querySelectorAll('.event-gallery').forEach(initializeGallery);

  const residentVideoButton = document.querySelector('.resident-video-button');
  const residentVideoDialog = document.querySelector('.resident-video-dialog');

  if (residentVideoButton && residentVideoDialog) {
    const residentVideoFrame = residentVideoDialog.querySelector('iframe');

    residentVideoButton.addEventListener('click', () => {
      residentVideoDialog.showModal();
      residentVideoFrame.src = residentVideoFrame.dataset.embedSrc;
    });

    residentVideoDialog.querySelector('.townhome-video-close').addEventListener('click', () => {
      residentVideoDialog.close();
    });

    residentVideoDialog.addEventListener('close', () => {
      residentVideoFrame.removeAttribute('src');
    });
  }

  // Generic pop-ups: a button with data-dialog-open="ID" opens <dialog id="ID">; data-dialog-close closes it
  document.querySelectorAll('[data-dialog-open]').forEach((button) => {
    const dialog = document.getElementById(button.dataset.dialogOpen);
    if (!dialog) {
      return;
    }
    button.addEventListener('click', () => dialog.showModal());
    dialog.querySelectorAll('[data-dialog-close]').forEach((close) => {
      close.addEventListener('click', () => dialog.close());
    });
  });

  // Photo strips (data-gallery): the arrows scroll most of a screen at a time and dim at either end
  document.querySelectorAll('[data-gallery]').forEach((scroller) => {
    const section = scroller.parentElement;
    const prev = section.querySelector('[data-gallery-prev]');
    const next = section.querySelector('[data-gallery-next]');
    const update = () => {
      const max = scroller.scrollWidth - scroller.clientWidth;
      if (prev) prev.disabled = scroller.scrollLeft <= 4;
      if (next) next.disabled = scroller.scrollLeft >= max - 4;
    };
    const go = (direction) => scroller.scrollBy({ left: direction * scroller.clientWidth * 0.85 });
    if (prev) prev.addEventListener('click', () => go(-1));
    if (next) next.addEventListener('click', () => go(1));
    scroller.addEventListener('keydown', (event) => {
      if (event.key === 'ArrowRight') { event.preventDefault(); go(1); }
      if (event.key === 'ArrowLeft') { event.preventDefault(); go(-1); }
    });
    scroller.addEventListener('scroll', () => requestAnimationFrame(update), { passive: true });
    window.addEventListener('resize', update);
    update();
  });

  // Any button with data-video-src="file.mp4" plays that video in a shared pop-up (site-hosted video)
  const fileVideoButtons = document.querySelectorAll('[data-video-src]');

  if (fileVideoButtons.length) {
    const fileDialog = document.createElement('dialog');
    fileDialog.className = 'townhome-video-dialog';
    fileDialog.setAttribute('aria-labelledby', 'file-video-title');
    fileDialog.innerHTML = `
      <div class="townhome-video-heading">
        <h2 id="file-video-title"></h2>
        <button class="townhome-video-close" type="button" aria-label="Close video">
          <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 3l10 10M13 3L3 13"/></svg>
        </button>
      </div>
      <video controls playsinline preload="none"></video>`;
    document.body.appendChild(fileDialog);
    const fileVideo = fileDialog.querySelector('video');

    fileVideoButtons.forEach((button) => {
      button.addEventListener('click', () => {
        fileDialog.querySelector('h2').textContent = button.dataset.title || 'Video';
        fileVideo.src = button.dataset.videoSrc;
        if (button.dataset.videoPoster) {
          fileVideo.poster = button.dataset.videoPoster;
        }
        fileDialog.showModal();
        fileVideo.play().catch(() => {});
      });
    });

    fileDialog.querySelector('.townhome-video-close').addEventListener('click', () => fileDialog.close());
    fileDialog.addEventListener('close', () => {
      fileVideo.pause();
      fileVideo.removeAttribute('src');
      fileVideo.load();
    });
  }

  // Any button with data-youtube="VIDEO_ID" plays that video in a shared pop-up
  const youtubeButtons = document.querySelectorAll('[data-youtube]');

  if (youtubeButtons.length) {
    const youtubeDialog = document.createElement('dialog');
    youtubeDialog.className = 'townhome-video-dialog youtube-dialog';
    youtubeDialog.setAttribute('aria-labelledby', 'youtube-dialog-title');
    youtubeDialog.innerHTML = `
      <div class="townhome-video-heading">
        <h2 id="youtube-dialog-title"></h2>
        <button class="townhome-video-close" type="button" aria-label="Close video">
          <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 3l10 10M13 3L3 13"/></svg>
        </button>
      </div>
      <iframe allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>`;
    document.body.appendChild(youtubeDialog);

    const youtubeFrame = youtubeDialog.querySelector('iframe');

    youtubeButtons.forEach((button) => {
      button.addEventListener('click', () => {
        const id = button.dataset.youtube;
        const start = parseInt(button.dataset.start, 10) || 0;
        youtubeDialog.querySelector('h2').textContent = button.dataset.title || 'Video';
        youtubeFrame.title = button.dataset.title || 'Video';
        youtubeFrame.src = `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&playsinline=1&start=${start}`;
        youtubeDialog.showModal();
      });
    });

    youtubeDialog.querySelector('.townhome-video-close').addEventListener('click', () => youtubeDialog.close());
    youtubeDialog.addEventListener('close', () => youtubeFrame.removeAttribute('src'));
  }

  const fridaysVideoButton = document.querySelector('.event-video-button');
  const fridaysVideoDialog = document.querySelector('.fridays-video-dialog');

  if (fridaysVideoButton && fridaysVideoDialog) {
    const fridaysVideo = fridaysVideoDialog.querySelector('video');

    fridaysVideoButton.addEventListener('click', () => {
      fridaysVideoDialog.showModal();
      fridaysVideo.play().catch(() => {});
    });

    fridaysVideoDialog.querySelector('.townhome-video-close').addEventListener('click', () => {
      fridaysVideoDialog.close();
    });

    fridaysVideoDialog.addEventListener('close', () => {
      fridaysVideo.pause();
      fridaysVideo.currentTime = 0;
    });
  }

  window.addEventListener('resize', () => {
    featuredPins.forEach((pin) => constrainTooltip(pin));
  });

  document.addEventListener('click', (event) => {
    // event.detail is 0 for keyboard clicks (Enter on a form button), which carry no pointer position
    if (event.detail !== 0 && !event.target.closest('.pin-video-button, .resident-video-button, .event-video-button, [data-youtube], [data-dialog-open], [data-video-src], [data-request-info], [data-search-open]')) {
      // The map drawer handles its own backdrop clicks (see map.js)
      document.querySelectorAll('dialog[open]:not(.map-drawer)').forEach((dialog) => {
        const bounds = dialog.getBoundingClientRect();
        const clickedOutside = event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom;
        if (clickedOutside) {
          dialog.close();
        }
      });
    }

    featuredPins.forEach((pin) => {
      if (!pin.contains(event.target)) {
        pin.classList.remove('is-active');
      }
    });
  });
});

// Search schema for homes for sale (December 28, 2026). Built from listings.js on any page with a listings section
// (Homes for Sale and each home type page), so it updates whenever listings.js does. Sold homes drop out when their block is deleted.
document.addEventListener('DOMContentLoaded', () => {
  const listings = window.MIDDLEBROOK_LISTINGS;
  const sections = document.querySelectorAll('[data-listings]');
  if (!listings || !sections.length) return;
  const kinds = [...sections].map((s) => s.dataset.listings);
  const homes = (listings.homes || []).filter((h) => kinds.includes('all') || kinds.includes(h.type));
  const abs = (src) => new URL(src, location.href).href;
  const num = (v) => { const n = Number(String(v || '').replace(/[^0-9.]/g, '')); return n || undefined; };
  const residence = { townhomes: 'House', 'live-work': 'House', villas: 'SingleFamilyResidence', cottages: 'SingleFamilyResidence', 'single-family': 'SingleFamilyResidence' };
  const items = homes.filter((h) => residence[h.type]).map((h, i) => {
    const name = h.address || h.plan;
    const photo = (h.photos && h.photos[0]) || h.photo;
    const price = num(h.price);
    const sqft = num(h.sqft);
    const listing = {
      '@type': 'RealEstateListing',
      name: `${name}, Cumming, Iowa`,
      url: h.link || location.href,
      image: photo ? abs(photo.src || photo) : undefined,
      offers: price ? { '@type': 'Offer', price, priceCurrency: 'USD', availability: /pending/i.test(h.status || '') ? 'https://schema.org/LimitedAvailability' : 'https://schema.org/InStock' } : undefined,
      about: {
        '@type': residence[h.type],
        name,
        address: { '@type': 'PostalAddress', streetAddress: h.address || undefined, addressLocality: 'Cumming', addressRegion: 'IA', postalCode: '50061', addressCountry: 'US' },
        numberOfBedrooms: h.beds || undefined,
        numberOfBathroomsTotal: h.baths || undefined,
        floorSize: sqft ? { '@type': 'QuantitativeValue', value: sqft, unitCode: 'FTK' } : undefined
      }
    };
    return { '@type': 'ListItem', position: i + 1, item: listing };
  });
  if (!items.length) return;
  const tag = document.createElement('script');
  tag.type = 'application/ld+json';
  tag.textContent = JSON.stringify({ '@context': 'https://schema.org', '@type': 'ItemList', name: 'Homes for sale at Middlebrook', itemListElement: items });
  document.head.appendChild(tag);
});

// Footer: below 980px the six link columns stack, so each heading opens and closes its own list
(() => {
  const cols = document.querySelectorAll('.site-footer .footer-col');
  cols.forEach((col, i) => {
    const heading = col.querySelector('h4');
    if (!heading) return;
    const list = document.createElement('div');
    list.className = 'footer-col-links';
    list.id = `footer-col-links-${i + 1}`;
    [...col.children].filter((el) => el !== heading).forEach((el) => list.appendChild(el));
    col.appendChild(list);
    const toggle = document.createElement('button');
    toggle.type = 'button';
    toggle.className = 'footer-col-toggle';
    toggle.setAttribute('aria-controls', list.id);
    toggle.setAttribute('aria-expanded', 'false');
    toggle.innerHTML = heading.innerHTML;
    heading.replaceChildren(toggle);
    toggle.addEventListener('click', () => {
      const open = col.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', String(open));
    });
  });
})();

// "Get dates by email" links (href="#newsletter") open a small signup popup where they are clicked.
// Signups from this popup and the footer form go to Mailchimp (see the newsletter signup code below).
(function () {
  const links = document.querySelectorAll('a[href="#newsletter"]');
  if (!links.length) return;
  const NEWSLETTER_ACTION = 'https://peoplescompany.us19.list-manage.com/subscribe/post?u=39bfccd6adb938cc8a4b21a53&id=118cb9c4c0&f_id=007b37e7f0';
  const dialog = document.createElement('dialog');
  dialog.className = 'nl-dialog';
  dialog.setAttribute('aria-labelledby', 'nl-dialog-title');
  dialog.innerHTML = `
    <button type="button" class="nl-close" aria-label="Close" data-nl-close><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 3l10 10M13 3L3 13"/></svg></button>
    <img src="images/brand/sprigs/sprig-13.svg" alt="" class="nl-sprig" aria-hidden="true">
    <h2 class="serif" id="nl-dialog-title">Get event dates by email</h2>
    <p>Be the first to hear about new lineups, classes, and events at Middlebrook.</p>
    <form class="nl-form" action="${NEWSLETTER_ACTION}" method="post">
      <label class="sr-only" for="nl-email">Email address</label>
      <input id="nl-email" type="email" name="email" placeholder="Email" autocomplete="email" required>
      <button type="submit" class="btn-dark">Sign up</button>
    </form>`;
  document.body.appendChild(dialog);
  const input = dialog.querySelector('input');
  // One listener on the page (capture phase) so every "Get dates by email" link opens the popup, whatever else listens for clicks
  document.addEventListener('click', (event) => {
    const link = event.target.closest('a[href="#newsletter"]');
    if (!link) return;
    event.preventDefault();
    event.stopPropagation();
    if (!dialog.open) dialog.showModal();
    input.focus();
  }, true);
  dialog.querySelector('[data-nl-close]').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', (event) => { if (event.target === dialog) dialog.close(); });
})();

// Newsletter signups (footer form on every page and the "Get dates by email" popup) go to Mailchimp.
// Mailchimp embedded form from the client, December 30, 2026: the Peoples Company account (us19), audience 118cb9c4c0.
// Every website signup sets the audience field "Email Lists" (MMERGE8) to Middlebrook, so these contacts can be filtered.
// To add a true Mailchimp tag as well, put its numeric tag ID in MC_TAG_ID.
(function () {
  const MC_POST = 'https://peoplescompany.us19.list-manage.com/subscribe/post-json?u=39bfccd6adb938cc8a4b21a53&id=118cb9c4c0&f_id=007b37e7f0';
  const MC_HONEYPOT = 'b_39bfccd6adb938cc8a4b21a53_118cb9c4c0';
  const MC_LIST_FIELD = 'MMERGE8';
  const MC_LIST_VALUE = 'Middlebrook';
  const MC_TAG_ID = '84723'; // Middlebrook tag (client, December 30, 2026)
  let n = 0;
  // Adds someone to the list without a form of its own (the Google Ads landing page, December 30, 2026).
  // Always resolves, after Mailchimp answers or 5 seconds, so the page can move on either way.
  window.mbMailchimp = (fields) => new Promise((resolve) => {
    if (!fields || !fields.EMAIL) return resolve(false);
    const cb = 'mcSignup' + Date.now() + (n++);
    const params = new URLSearchParams({ ...fields, [MC_LIST_FIELD]: MC_LIST_VALUE, [MC_HONEYPOT]: '', c: cb });
    if (MC_TAG_ID) params.set('tags', MC_TAG_ID);
    const script = document.createElement('script');
    const finish = (ok) => { clearTimeout(timer); delete window[cb]; script.remove(); resolve(ok); };
    const timer = setTimeout(() => finish(false), 5000);
    window[cb] = (data) => finish(Boolean(data && data.result === 'success'));
    script.onerror = () => finish(false);
    script.src = MC_POST + '&' + params.toString();
    document.body.appendChild(script);
  });
  const say = (form, text, ok) => {
    let note = form.parentNode.querySelector('.nl-note');
    if (!note) {
      note = document.createElement('p');
      note.className = 'nl-note';
      note.setAttribute('role', 'status');
      form.insertAdjacentElement('afterend', note);
    }
    note.textContent = text;
    note.classList.toggle('is-error', !ok);
  };
  document.addEventListener('submit', (event) => {
    const form = event.target.closest('.footer-form, .nl-form');
    if (!form) return;
    event.preventDefault();
    const input = form.querySelector('input[type="email"]');
    const email = input ? input.value.trim() : '';
    if (!email) return;
    const button = form.querySelector('button[type="submit"]');
    if (button) button.disabled = true;
    const cb = 'mcSignup' + Date.now() + (n++);
    const params = new URLSearchParams({ EMAIL: email, [MC_LIST_FIELD]: MC_LIST_VALUE, [MC_HONEYPOT]: '', c: cb });
    if (MC_TAG_ID) params.set('tags', MC_TAG_ID);
    const script = document.createElement('script');
    const done = () => { delete window[cb]; script.remove(); if (button) button.disabled = false; };
    const timer = setTimeout(() => { done(); say(form, 'Something went wrong. Please try again in a moment.', false); }, 10000);
    window[cb] = (data) => {
      clearTimeout(timer);
      done();
      const msg = String((data && data.msg) || '').replace(/<[^>]*>/g, '').replace(/^\d+\s*-\s*/, '');
      if (data && data.result === 'success') {
        if (window.gtag) gtag('event', 'sign_up', { method: 'newsletter' });
        say(form, 'Thanks! You are on the list. Watch your inbox for event dates and news from Middlebrook.', true);
        form.reset();
      } else if (/already subscribed/i.test(msg)) {
        say(form, 'You are already on the list. Thanks!', true);
      } else {
        say(form, msg || 'Something went wrong. Please try again.', false);
      }
    };
    script.src = MC_POST + '&' + params.toString();
    script.onerror = () => { clearTimeout(timer); done(); say(form, 'Something went wrong. Please try again in a moment.', false); };
    document.body.appendChild(script);
  });
})();

// Spam trap (honeypot) for every form: Request Info, the private event, Merc, and photography requests, and the newsletter signups.
// Each form gets a hidden "website" field that people never see. Bots that fill in every field get stopped here, before anything is sent.
(function () {
  const SEL = '.ri-form, .footer-form, .nl-form';
  const addTraps = () => document.querySelectorAll(SEL).forEach((form) => {
    if (form.querySelector('.form-trap')) return;
    const trap = document.createElement('div');
    trap.className = 'form-trap';
    trap.setAttribute('aria-hidden', 'true');
    trap.innerHTML = '<label>Website <input type="text" name="website" tabindex="-1" autocomplete="off"></label>';
    form.appendChild(trap);
  });
  addTraps();
  document.addEventListener('DOMContentLoaded', addTraps);
  window.addEventListener('load', addTraps);
  document.addEventListener('focusin', addTraps, { once: true });
  // Capture phase, so this runs before the forms' own submit code
  document.addEventListener('submit', (event) => {
    const form = event.target.closest(SEL);
    const trap = form && form.querySelector('.form-trap input');
    if (trap && trap.value) {
      event.preventDefault();
      event.stopImmediatePropagation();
      form.reset();
    }
  }, true);
})();

/* Booking form checks (December 30, 2026): name the field that needs fixing, instead of listing every required field,
   and mark it in red until the visitor changes it. Used by fg-booking.js, merc-booking.js, and photo-booking.js. */
window.mbFormProblems = (form) => {
  form.querySelectorAll('.ri-field--bad').forEach((box) => box.classList.remove('ri-field--bad'));
  const items = [];
  const seen = new Set();
  form.querySelectorAll('input:invalid, select:invalid, textarea:invalid').forEach((input) => {
    const box = input.closest('.ri-field, fieldset');
    if (!box || seen.has(box)) return;
    seen.add(box);
    box.classList.add('ri-field--bad');
    const label = box.querySelector('.label, legend');
    const name = label ? label.firstChild.textContent.trim() : input.name;
    const v = input.validity;
    let why = 'needs a second look';
    if (v.valueMissing) why = 'missing';
    else if (v.typeMismatch) why = 'check the address';
    else if (v.rangeOverflow) why = `${input.max} at most`;
    else if (v.rangeUnderflow) why = `at least ${input.min}`;
    else if (v.badInput) why = input.type === 'number' ? 'one number, like 40' : 'not complete';
    items.push(`${name} (${why})`);
  });
  return items.length ? `Please check: ${items.join(', ')}.` : '';
};
document.addEventListener('input', (event) => {
  const box = event.target.closest && event.target.closest('.ri-field--bad');
  if (box) box.classList.remove('ri-field--bad');
});
document.addEventListener('change', (event) => {
  const box = event.target.closest && event.target.closest('.ri-field--bad');
  if (box) box.classList.remove('ri-field--bad');
});

// Cookie notice (December 30, 2026). Google Analytics starts with analytics cookies turned off (consent default in each
// page's <head>). This banner asks once; the choice is saved in this browser as mb_cookie_consent ('accepted' or 'declined').
// "Cookie settings" in the footer opens the banner again. The full wording lives on cookie-policy.html.
(() => {
  const KEY = 'mb_cookie_consent';
  const read = () => { try { return localStorage.getItem(KEY); } catch (e) { return null; } };
  const save = (value) => { try { localStorage.setItem(KEY, value); } catch (e) { /* private browsing: ask again next visit */ } };
  let banner = null;
  const close = () => { if (banner) { banner.remove(); banner = null; } };
  const choose = (value) => {
    save(value);
    const ok = value === 'accepted' ? 'granted' : 'denied';
    if (window.gtag) gtag('consent', 'update', { analytics_storage: ok, ad_storage: ok, ad_user_data: ok, ad_personalization: ok });
    // The Facebook pixel (run by Tag Manager) only queued until now; Accept loads it and sends what it queued
    if (value === 'accepted' && window.fbq && !window.fbq.callMethod && !document.querySelector('script[src*="connect.facebook.net"]')) {
      const fb = document.createElement('script');
      fb.async = true;
      fb.src = 'https://connect.facebook.net/en_US/fbevents.js';
      document.head.appendChild(fb);
    }
    close();
  };
  const open = () => {
    if (banner) return;
    banner = document.createElement('div');
    banner.className = 'cookie-notice';
    banner.setAttribute('role', 'region');
    banner.setAttribute('aria-label', 'Cookie notice');
    banner.innerHTML =
      '<p class="cookie-notice-text">We use cookies to see how visitors use this site and how our ads perform, so we can keep improving the experience at Middlebrook. ' +
      'You can say no, and the site works the same. <a href="cookie-policy.html">Cookie Policy</a></p>' +
      '<div class="cookie-notice-actions">' +
      '<button type="button" class="cookie-notice-btn cookie-notice-btn--decline" data-cookie-choice="declined">Decline</button>' +
      '<button type="button" class="cookie-notice-btn cookie-notice-btn--accept" data-cookie-choice="accepted">Accept</button>' +
      '</div>';
    banner.addEventListener('click', (event) => {
      const btn = event.target.closest('[data-cookie-choice]');
      if (btn) choose(btn.getAttribute('data-cookie-choice'));
    });
    document.body.appendChild(banner);
  };
  document.addEventListener('click', (event) => {
    if (event.target.closest && event.target.closest('[data-cookie-settings]')) { event.preventDefault(); close(); open(); }
  });
  if (!read()) {
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', open);
    else open();
  }
})();
