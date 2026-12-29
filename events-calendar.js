/* Event Calendar (events.html): grid of upcoming events, in date order.
   To add an event, add an entry to EVENTS. date is YYYY-MM-DD (the first day, for multi-day events);
   ends is the last day, used to drop the card once the event has passed. when is the date line shown on the card. host, location, and cost each show as a line; leave one out to skip it.
   Square graphics (1080 x 1080) fit the cards best. noTag: true hides the date tag on the picture.
   type is the small tag shown with the event (Class, Info Session, Festival, Weekly). start and end are 24-hour times (13:00) for search engines; leave them out if the time is not set yet. either: true means guests pick one of the days (each day is listed as its own class).
   Search engine schema (schema.org Event) is built from this same list, so a new entry here shows up in both. Entries with noTag are left out of the schema until their dates are set.
   Addresses for the schema come from PLACES below; add a line there for any new location. */
(function () {
  var EVENTS = [
    { date: '2027-01-09', start: '13:00', end: '15:00', when: 'Saturday, January 9, 1:00 to 3:00 PM', type: 'Class', title: 'Sourdough Basics', host: 'Mary Jane Miller', location: 'The Farmhouse', cost: '$75 plus taxes and fees', href: 'https://www.eventbrite.com/e/mary-jane-cooks-at-middlebrook-farm-sourdough-basics-tickets-2004599019630?aff=oddtdtcreator', link: 'Get tickets', img: 'images/events/middlebrook-event-sourdough-basics-january.webp', alt: 'Sourdough Basics class graphic' },
    { date: '2027-02-17', start: '18:00', end: '19:00', when: 'Wednesday, February 17, 6:00 to 7:00 PM', type: 'Info Session', title: 'What Is Middlebrook?', host: 'Middlebrook Farm', location: 'The Merc', cost: 'Free, no RSVP needed', img: 'images/events/middlebrook-event-what-is-middlebrook.webp', alt: 'The Middlebrook Farm Stand behind a black fence and black-eyed Susans' },
    { date: '2027-03-06', start: '13:00', end: '15:00', when: 'Saturday, March 6, 1:00 to 3:00 PM', type: 'Class', title: 'Sourdough Basics', host: 'Mary Jane Miller', location: 'The Farmhouse', cost: '$75 plus taxes and fees', href: 'https://www.eventbrite.com/e/mary-jane-cooks-at-middlebrook-farm-sourdough-basics-tickets-2007170351553?aff=oddtdtcreator&keep_tld=true', link: 'Get tickets', img: 'images/events/middlebrook-event-sourdough-basics-march.webp', alt: 'Sourdough Basics class graphic' },
    { date: '2027-05-15', start: '11:00', end: '15:00', when: 'Saturday, May 15', type: 'Festival', title: 'Smoke & Sip BBQ Festival', host: 'Middlebrook Farm', location: 'The Farm Grounds', cost: 'Free admission', href: 'smoke-and-sip-bbq-festival.html', link: 'Festival details', img: 'images/bbq-fest/middlebrook-smoke-and-sip-bbq-ribs-on-smoker.webp', alt: 'Ribs on a smoker' },
    { date: '2027-05-15', ends: '2027-09-30', noTag: true, when: 'Fridays, mid-May through September', type: 'Weekly', title: 'Fridays at the Farm', host: 'Middlebrook Farm', location: 'The Farm Grounds', cost: 'Free', href: 'fridays-at-the-farm.html', link: 'Plan your Friday', img: 'images/home/Fridays-at-the-Farm/middlebrook-fridays-at-the-farm-aerial-farmhouse-crowd.webp', alt: 'A Friday crowd around The Farmhouse from above' },
    { date: '2027-05-22', ends: '2027-05-23', either: true, start: '13:00', end: '15:00', when: 'Saturday, May 22 or Sunday, May 23, 1:00 to 3:00 PM', type: 'Class', title: 'Spring Cooking Class', host: 'Mary Jane Miller', location: 'The Farmhouse', cost: '$75 plus taxes and fees', href: 'https://www.eventbrite.com/e/mary-jane-cooks-at-middlebrook-farm-spring-cooking-class-tickets-2004611282308?aff=oddtdtcreator', link: 'Get tickets', img: 'images/events/middlebrook-event-mary-jane-cooks-spring-class.webp', alt: 'Spring Cooking Class graphic' },
    { date: '2027-10-10', when: 'Sunday, October 10', type: 'Festival', title: 'Porchfest', host: 'Middlebrook Farm', location: 'Porches in Great Western Crossing, then The Farmhouse', cost: 'Free', href: 'porchfest.html', link: 'About Porchfest', img: 'images/porchfest/middlebrook-porchfest-2026-porch-band-pumpkins.webp', alt: 'A band playing on a porch lined with pumpkins' },
    { date: '2027-06-19', start: '13:00', end: '15:00', when: 'Saturday, June 19, 1:00 to 3:00 PM', type: 'Class', title: 'Cooks with Fire', host: 'Mary Jane Miller', location: 'The Town Garden', cost: '$100 plus taxes and fees', href: 'https://www.eventbrite.com/e/mary-jane-cooks-with-fire-at-middlebrook-farm-tickets-2004617982348?aff=oddtdtcreator', link: 'Get tickets', img: 'images/events/middlebrook-event-mary-jane-cooks-with-fire.webp', alt: 'Cooks with Fire class graphic' },
    { date: '2027-07-17', ends: '2027-07-18', either: true, start: '13:00', end: '15:00', when: 'Saturday, July 17 or Sunday, July 18, 1:00 to 3:00 PM', type: 'Class', title: 'Summer Cooking Class', host: 'Mary Jane Miller', location: 'The Farmhouse', cost: '$75 plus taxes and fees', href: 'https://www.eventbrite.com/e/mary-jane-cooks-at-middlebrook-farm-summer-cooking-class-tickets-2004612317404?aff=oddtdtcreator', link: 'Get tickets', img: 'images/events/middlebrook-event-mary-jane-cooks-summer-class.webp', alt: 'Summer Cooking Class graphic' },
    { date: '2027-10-23', ends: '2027-10-24', either: true, start: '13:00', end: '15:00', when: 'Saturday, October 23 or Sunday, October 24, 1:00 to 3:00 PM', type: 'Class', title: 'Fall Cooking Class', host: 'Mary Jane Miller', location: 'The Farmhouse', cost: '$75 plus taxes and fees', href: 'https://www.eventbrite.com/e/mary-jane-cooks-at-middlebrook-farm-fall-cooking-class-tickets-2004612918201?aff=oddtdtcreator', link: 'Get tickets', img: 'images/events/middlebrook-event-mary-jane-cooks-fall-class.webp', alt: 'Fall Cooking Class graphic' },
    { date: '2027-12-11', ends: '2027-12-12', either: true, start: '13:00', end: '15:00', when: 'Saturday, December 11 or Sunday, December 12, 1:00 to 3:00 PM', type: 'Class', title: 'Winter Cooking Class', host: 'Mary Jane Miller', location: 'The Farmhouse', cost: '$75 plus taxes and fees', href: 'https://www.eventbrite.com/e/mary-jane-cooks-at-middlebrook-farm-winter-cooking-class-tickets-2004613502950?aff=oddtdtcreator', link: 'Get tickets', img: 'images/events/middlebrook-event-mary-jane-cooks-winter-class.webp', alt: 'Winter Cooking Class graphic' }
  ];

  // Shared with site search (search.js), which lists upcoming events and links to their cards
  function eventId(e) { return 'event-' + e.date + '-' + String(e.title).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''); }
  window.MIDDLEBROOK_EVENTS = EVENTS;
  window.MIDDLEBROOK_EVENT_ID = eventId;

  var grid = document.getElementById('evc-grid');
  if (!grid) return;

  var PLACES = {
    'The Farmhouse': '4300 Cumming Avenue',
    'The Farm Grounds': '4300 Cumming Avenue',
    'The Town Garden': '4300 Cumming Avenue',
    'The Merc': '4125 Cumming Avenue',
    'Porches in Great Western Crossing, then The Farmhouse': '4300 Cumming Avenue'
  };

  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  function pad(n) { return (n < 10 ? '0' : '') + n; }
  var now = new Date();
  var today = now.getFullYear() + '-' + pad(now.getMonth() + 1) + '-' + pad(now.getDate());
  var MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

  var upcoming = EVENTS.filter(function (e) { return (e.ends || e.date) >= today; })
    .sort(function (a, b) { return a.date < b.date ? -1 : a.date > b.date ? 1 : 0; });

  grid.innerHTML = upcoming.map(function (e) {
    var d = new Date(e.date + 'T12:00:00');
    var ext = /^https?:/.test(e.href || '');
    var attrs = e.href ? ' href="' + esc(e.href) + '"' + (ext ? ' target="_blank" rel="noopener"' : '') : '';
    return '<li class="evg-card" id="' + eventId(e) + '">' +
      (e.href ? '<a class="evg-photo"' + attrs + ' tabindex="-1" aria-hidden="true">' : '<div class="evg-photo">') +
        '<img src="' + esc(e.img) + '" alt="' + esc(e.alt || '') + '" loading="lazy" decoding="async">' +
        (e.noTag ? '' : '<span class="evg-tag" aria-hidden="true"><span>' + MON[d.getMonth()] + '</span>' + d.getDate() + '</span>') +
      (e.href ? '</a>' : '</div>') +
      '<div class="evg-body">' +
        '<p class="evg-when">' + esc(e.when) + '</p>' +
        '<h3 class="serif">' + esc(e.title) + '</h3>' +
        '<dl class="evg-facts">' + [['Host', e.host], ['Location', e.location], ['Cost', e.cost]].map(function (f) { return f[1] ? '<div><dt>' + f[0] + ':</dt><dd>' + esc(f[1]) + '</dd></div>' : ''; }).join('') + '</dl>' +
        (e.href ? '<a class="underline-link"' + attrs + '>' + esc(e.link) + '</a>' : '') +
      '</div></li>';
  }).join('');

  // Coming from a search result (events.html#event-...): the card didn't exist when the page loaded, so scroll to it now
  if (location.hash.indexOf('#event-') === 0) {
    var target = document.getElementById(decodeURIComponent(location.hash.slice(1)));
    if (target) target.scrollIntoView({ block: 'start' });
  }

  // Search engine schema: one schema.org Event per upcoming date
  function offset(day) { // Central time: daylight time runs from the second Sunday in March to the first Sunday in November
    var y = +day.slice(0, 4);
    function nthSunday(m, n) { var d = new Date(y, m, 1); return 1 + (7 - d.getDay()) % 7 + (n - 1) * 7; }
    var md = day.slice(5);
    var dstStart = '03-' + pad(nthSunday(2, 2)), dstEnd = '11-' + pad(nthSunday(10, 1));
    return md >= dstStart && md < dstEnd ? '-05:00' : '-06:00';
  }
  function stamp(day, time) { return time ? day + 'T' + time + ':00' + offset(day) : day; }
  function abs(u) { return new URL(u, location.href).href; }
  function eachDay(a, b) { var out = [], d = new Date(a + 'T12:00:00'), end = new Date(b + 'T12:00:00'); while (d <= end) { out.push(d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate())); d.setDate(d.getDate() + 1); } return out; }
  var org = { '@type': 'Organization', name: 'Middlebrook Farm', url: abs('index.html') };
  var schema = [];
  upcoming.forEach(function (e) {
    if (e.noTag) return;
    var days = e.either ? eachDay(e.date, e.ends).filter(function (d) { return d >= today; }) : [e.date];
    var price = /^\$(\d+(\.\d+)?)/.exec(e.cost || '');
    var free = /^free/i.test(e.cost || '');
    days.forEach(function (day) {
      var ev = {
        '@type': 'Event',
        name: e.title,
        startDate: stamp(day, e.start),
        endDate: stamp(e.either ? day : (e.ends || day), e.end),
        eventStatus: 'https://schema.org/EventScheduled',
        eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
        description: e.title + ' at ' + e.location + ', Middlebrook, Cumming, Iowa.' + (e.cost ? ' ' + e.cost + '.' : ''),
        image: [abs(e.img)],
        location: { '@type': 'Place', name: e.location + ' at Middlebrook', address: { '@type': 'PostalAddress', streetAddress: PLACES[e.location] || '4300 Cumming Avenue', addressLocality: 'Cumming', addressRegion: 'IA', postalCode: '50061', addressCountry: 'US' } },
        organizer: e.host === 'Middlebrook Farm' ? org : { '@type': 'Person', name: e.host }
      };
      if (e.host && e.host !== 'Middlebrook Farm') ev.performer = { '@type': 'Person', name: e.host };
      if (free) ev.isAccessibleForFree = true;
      if (price || free) ev.offers = { '@type': 'Offer', price: price ? price[1] : '0', priceCurrency: 'USD', availability: 'https://schema.org/InStock', url: abs(e.href || 'events.html') };
      schema.push(ev);
    });
  });
  if (schema.length) {
    var ld = document.createElement('script');
    ld.type = 'application/ld+json';
    ld.textContent = JSON.stringify({ '@context': 'https://schema.org', '@graph': schema });
    document.head.appendChild(ld);
  }

  if (!upcoming.length) grid.outerHTML = '<p class="evg-empty">New dates are on the way. Sign up below to hear first.</p>';
})();
