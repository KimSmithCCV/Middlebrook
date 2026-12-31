/*
  VISIT MIDDLEBROOK
  The top bar above the menu (on every page since December 22, 2026) reads from this list: three dropdowns,
  Upcoming Events, Farm Stand, and Open Houses (client, December 14, 2026; moved to the top bar December 22, 2026).
  The bar shows "label" and "title"; the dropdown shows the title, detail, and link.

  How to update it:
  - Edit the text between the quote marks. Keep the commas and braces as they are.
  - "label" is the small heading, "title" is the large line, and "detail" is the sentence underneath.
  - "link" is optional. Delete the whole link line if a card does not need one.
  - "showFrom" and "showUntil" are optional dates (YEAR-MONTH-DAY). A card only appears
    between those dates, so you can load next week's cards early or let old ones expire on their own.
  - Anything in [square brackets] shows up highlighted on the page as unfinished.
    Replace it with the real detail before publishing.
  - Copy rules: no em dashes, no "&" in titles or details, times as 5:30 PM.
*/

window.MIDDLEBROOK_THIS_WEEK = [
  {
    label: 'Upcoming Events',
    // For now (December 22, 2026): nextEvents shows the next two events from events-calendar.js, so it stays current on its own.
    // For Fridays at the Farm season, delete the nextEvents line and write a title and detail, for example:
    //   title: 'Fridays at the Farm returns in [month] 2027',
    //   detail: 'Plus Porchfest and live music at The Merc.',
    nextEvents: 2,
    link: { text: 'See the event calendar', href: 'events.html' }
  },
  {
    label: 'Middlebrook Farm Stand',
    // Closed for the season (client, December 14, 2026). In May, switch back to:
    //   title: 'Open daylight hours',
    //   detail: 'Self-service through October. On the shelves: {produce}.',
    //   link: { text: 'Full Farm Stand list', href: 'town-garden.html#farm-stand' }
    // ({produce} fills in automatically from the first few items in farm-stand.js)
    title: 'Closed for the season',
    detail: 'Back in May with fresh produce, eggs, and you-pick flowers from The Town Garden.',
    link: { text: 'About The Town Garden', href: 'town-garden.html' }
  },
  {
    label: 'Open Houses',
    // Empty state while no open houses are scheduled (client, December 22, 2026).
    // When dates are set, switch back to something like:
    //   title: 'Most Sundays, 1 PM to 3 PM',
    //   detail: 'Tour new homes for sale with Ground Breaker Homes.',
    //   link: { text: 'See open house dates', href: 'https://groundbreakerhomes.com/open-houses/' }
    // (From groundbreakerhomes.com: October 2026 open houses ran Sundays 1 PM to 3 PM.)
    title: 'New dates coming soon',
    detail: 'Check back here for the next open house. In the meantime, see what is for sale at Middlebrook.',
    link: { text: 'See homes for sale', href: 'homes-for-sale.html' },
    // Ground Breaker Homes self-guided showings (same link as listings.js and The Cottages page)
    link2: { text: 'U-Tour homes on your own', href: 'https://groundbreaker.utourhomes.com/visitor' }
  }
];
