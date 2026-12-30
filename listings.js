/*
  HOMES FOR SALE
  Every home in this list shows in two places:
  - its home type page (Townhomes, Villas, Cottages, Single-Family, Lots), with the full features paragraph
  - the Homes for Sale page, a directory of everything for sale (features hidden to keep it short)

  How to update it:
  - Change "updated" to the month the list was last checked (for example 'October 2026').
  - Add a home by copying one { ... } block, pasting it into "homes", and changing the details.
    Delete a block when a home sells. Keep the commas and braces as they are.
  - "type" decides which page shows the home. Use one of:
    'townhomes', 'villas', 'cottages', 'single-family', 'lots', 'live-work'
  - "status" can also be 'Model home for sale' or 'Pending'.
  - "address" is optional for model homes. Without one, the plan name becomes the listing title.
  - "status" is optional and shows as a tag on the photo, like the interactive map tags: 'For sale', 'Pending', 'Coming soon', 'New construction', 'Resale'.
  - "plan" is the plan or style, for example 'One-story townhome' or 'Zero-entry villa: Parkland'.
  - "sqft" is the main finished square footage and "lowerLevel" is finished lower level square footage (numbers only,
    for example '1,394'). "commercial" is the commercial square footage of a LiveWork Townhome.
    "garage" is the number of cars. These show as large figures in each row.
  - Every other line is optional; delete any a home does not need.
  - "link" is the full listing on Zillow, the brokerage site, or anywhere else. It opens in a new tab.
    Leave it as '' and the row shows only the contact links (or "Ask about this home" if there are none).
  - "contacts" are the agents to email about the home. Each row shows an email link for each one,
    with the address already in the subject line.
  - "photos" is the slideshow on the listing: one { src, alt } per photo, the first one shows first.
    "alt" describes the photo for screen readers. A home with just one photo can use "photo" instead.
    Tall photos show in full (not cropped). About 1,000 px wide is plenty.
  - Anything in [square brackets] shows highlighted as unfinished.
  - Copy rules: no em dashes, no "&".
*/

// Agent contacts, reused by every home they represent (add more teams the same way)
const PEOPLES_COMPANY_AGENTS = [
  { name: 'Kalen', email: 'Kalen@PeoplesCompany.com' },
  { name: 'Keaton', email: 'Keaton@PeoplesCompany.com' }
];

// One-story townhome photos, shared by every one-story listing (exact finishes vary by home)
const ONE_STORY_PHOTOS = [
  { src: 'images/Interactive-Map/Townhomes/One-story/03-middlebrook-homestead-townhome-exterior-white-gables.jpg', alt: 'The front of a one-story Homestead Townhome with white gables and a covered porch' },
  { src: 'images/Interactive-Map/Townhomes/One-story/109-Windmill-exterior close-up.jpg', alt: 'The front porch and entry of a one-story Homestead Townhome' },
  { src: 'images/Interactive-Map/Townhomes/One-story/04-middlebrook-homestead-townhome-living-room-entry.jpg', alt: 'A bright living room just inside the front entry' },
  { src: 'images/Interactive-Map/Townhomes/One-story/109-Windmill-Vaulted-Living-room (2).jpg', alt: 'A vaulted living room with shiplap walls and a pendant light' },
  { src: 'images/Interactive-Map/Townhomes/One-story/109-Windmill-Vaulted-Living-room (4).jpg', alt: 'A vaulted great room with shiplap walls and tall windows' },
  { src: 'images/Interactive-Map/Townhomes/One-story/109-Windmill-Vaulted-Living-room (3).jpg', alt: 'The vaulted living room and front door' },
  { src: 'images/Interactive-Map/Townhomes/One-story/109-Windmill-Vaulted-Living-room (5).jpg', alt: 'A vaulted living room with transom windows' },
  { src: 'images/Interactive-Map/Townhomes/One-story/06-middlebrook-homestead-townhome-kitchen-white-cabinetry.jpg', alt: 'A kitchen with white cabinetry and an island' },
  { src: 'images/Interactive-Map/Townhomes/One-story/109-Windmill-kitchen.jpg', alt: 'A kitchen island in a bright one-story townhome' },
  { src: 'images/Interactive-Map/Townhomes/One-story/109-Windmill-ktichen.jpg', alt: 'A galley view of the kitchen with a sliding barn door' },
  { src: 'images/Interactive-Map/Townhomes/One-story/109-Windmill-pantry-kitchen.jpg', alt: 'A walk-in pantry with wire shelving' },
  { src: 'images/Interactive-Map/Townhomes/One-story/109-Windmill-dropzone.jpg', alt: 'A drop zone with cubbies and a board and batten wall by the garage entry' },
  { src: 'images/Interactive-Map/Townhomes/One-story/109-Windmill-townhome-kitchen.jpg', alt: 'A hallway with a sliding barn door leading to the back door' },
  { src: 'images/Interactive-Map/Townhomes/One-story/109-Windmill-Vaulted-Bedroom.jpg', alt: 'A vaulted bedroom with a large window' },
  { src: 'images/Interactive-Map/Townhomes/One-story/109-Windmill-townhome-bedroom.jpg', alt: 'A bright bedroom with two windows' },
  { src: 'images/Interactive-Map/Townhomes/One-story/109-Windmill-Double-double-vanity.jpg', alt: 'A bathroom with a tiled glass shower and a vanity' },
  { src: 'images/Interactive-Map/Townhomes/One-story/109-Windmill-bathroom.jpg', alt: 'A bathroom vanity beside a window' },
  { src: 'images/Interactive-Map/Townhomes/One-story/109-Windmill-hallway-stairwell-townhme.jpg', alt: 'A stairwell down to the lower level, with a pendant light' }
];

window.MIDDLEBROOK_LISTINGS = {
  updated: 'December 2026',
  homes: [
    {
      type: 'townhomes',
      status: 'New construction',
      plan: 'One-story townhome',
      neighborhood: 'Great Western Crossing',
      address: '109 Windmill Loop',
      price: '$449,900',
      beds: 3,
      baths: 3,
      sqft: '1,394',
      lowerLevel: '869',
      garage: 2,
      perk: 'Lawn care and snow removal included',
      features: 'Vaulted ceilings in the spacious great room create an inviting ambiance, complemented by modern stainless steel appliances, quartz countertops, a tile backsplash, and a walk-in pantry in the kitchen. The primary bedroom retreat features 11 ft ceilings, a private bath with dual vanity and tile shower, and a spacious walk-in closet. The finished lower level adds a family room, a third bedroom, and another bath. Other features: end unit (duplex style), a first-level laundry room, a front porch, patio space, landscaping and irrigation, and a two-car garage.',
      builder: 'Ground Breaker Homes',
      agent: 'Kalen Ludwig, REALTOR® | Peoples Company | Cumming, Iowa | Licensed in Iowa',
      contacts: PEOPLES_COMPANY_AGENTS,
      photos: ONE_STORY_PHOTOS,
      link: 'https://groundbreakerhomes.com/109-windmill-loop/',
      tour: 'https://groundbreaker.utourhomes.com/visitor/select-home'
    },
    {
      type: 'townhomes',
      status: 'New construction',
      plan: 'Two-story townhome',
      neighborhood: 'Great Western Crossing',
      address: '1615 Harvest Sunset Ave',
      price: '$379,900',
      beds: 3,
      baths: 3,
      sqft: '1,688',
      garage: 2,
      perk: 'Lawn care and snow removal included',
      features: 'This middle unit two-story townhome offers a thoughtfully designed layout with bright, open living spaces. The main level features a welcoming living room, dining area, and kitchen ideal for everyday living and entertaining, along with a convenient half bath and attached two-car garage. Upstairs, you’ll find three bedrooms, including a spacious primary suite with a private bath and walk-in closet, plus two additional bedrooms, a full hall bath, and second-floor laundry. The unfinished lower level offers the option for a flexible living space with a large family room and an additional half bath, perfect for a home office, gym, or media room.',
      builder: 'Ground Breaker Homes',
      agent: 'Kalen Ludwig, REALTOR® | Peoples Company | Cumming, Iowa | Licensed in Iowa',
      contacts: PEOPLES_COMPANY_AGENTS,
      photos: [
        { src: 'images/Interactive-Map/Townhomes/Two-story/1619-homestead-townhome (2).webp', alt: 'The front of a three-unit two-story townhome building with three garages' },
        { src: 'images/Interactive-Map/Townhomes/Two-story/1615-homestead-townhome (1).webp', alt: 'An open kitchen and living area with a red tile backsplash' },
        { src: 'images/Interactive-Map/Townhomes/Two-story/1615-homestead-townhome (2).webp', alt: 'A mudroom bench by the entry' },
        { src: 'images/Interactive-Map/Townhomes/Two-story/1615-homestead-townhome (3).webp', alt: 'A half bath with a pedestal sink' },
        { src: 'images/Interactive-Map/Townhomes/Two-story/1615-homestead-townhome (5).webp', alt: 'A primary bedroom with a tray ceiling' },
        { src: 'images/Interactive-Map/Townhomes/Two-story/1615-homestead-townhome (6).webp', alt: 'A double vanity with white cabinets' },
        { src: 'images/Interactive-Map/Townhomes/Two-story/1615-homestead-townhome (7).webp', alt: 'A walk-in closet beside a glass shower' },
        { src: 'images/Interactive-Map/Townhomes/Two-story/1615-homestead-townhome (4).webp', alt: 'A bedroom with a window' }
      ],
      link: 'https://groundbreakerhomes.com/1615-harvest-sunset/'
    },
    {
      type: 'townhomes',
      status: 'New construction',
      plan: 'Two-story townhome',
      neighborhood: 'Great Western Crossing',
      address: '1619 Harvest Sunset Ave',
      price: '$405,900',
      beds: 3,
      baths: 4,
      sqft: '1,674',
      lowerLevel: '623',
      garage: 2,
      perk: 'Lawn care and snow removal included',
      features: 'This end unit two-story townhome offers a thoughtfully designed layout with bright, open living spaces. The main level features a welcoming living room, dining area, and kitchen ideal for everyday living and entertaining, along with a convenient half bath and attached two-car garage. Upstairs, you’ll find three bedrooms, including a spacious primary suite with a private bath and walk-in closet, plus two additional bedrooms, a full hall bath, and second-floor laundry. The finished lower level provides extra living space with a large family room and an additional half bath, perfect for a home office, gym, or media room.',
      builder: 'Ground Breaker Homes',
      agent: 'Kalen Ludwig, REALTOR® | Peoples Company | Cumming, Iowa | Licensed in Iowa',
      contacts: PEOPLES_COMPANY_AGENTS,
      photos: [
        { src: 'images/Interactive-Map/Townhomes/Two-story/02-middlebrook-homestead-townhomes-connected-exterior.webp', alt: 'The two-story Homestead Townhomes, with white board and batten gables' },
        { src: 'images/Interactive-Map/Townhomes/Two-story/1619-homestead-townhome (2).webp', alt: 'The front of a three-unit two-story townhome building with three garages' },
        { src: 'images/Interactive-Map/Townhomes/Two-story/1619-homestead-townhome (5).webp', alt: 'A stair landing with a large window and a chandelier' },
        { src: 'images/Interactive-Map/Townhomes/Two-story/1619-homestead-townhome (3).webp', alt: 'A primary bedroom with a tray ceiling and ceiling fan' },
        { src: 'images/Interactive-Map/Townhomes/Two-story/1619-homestead-townhome (4).webp', alt: 'A glass shower and a walk-in closet' },
        { src: 'images/Interactive-Map/Townhomes/Two-story/1619-homestead-townhome (1).webp', alt: 'A finished lower level family room' }
      ],
      link: 'https://peoplescompany.com/listings/residential-warren-county-iowa-19172'
    },
    {
      type: 'townhomes',
      status: 'New construction',
      plan: 'One-story townhome',
      neighborhood: 'Great Western Crossing',
      address: '1715 or 1725 Homestead Lane',
      price: '$429,900',
      beds: 2,
      baths: 2,
      sqft: '1,417',
      garage: 2,
      perk: 'Lawn care and snow removal included',
      features: 'This one-story ranch townhome features 1,417 square feet of finished living space on the first floor, plus an unfinished basement with the option to add a third bedroom and full bathroom. Enjoy a covered front porch, architectural shingles, black vinyl windows, luxury vinyl plank flooring, quartz countertops, stainless steel appliances, geothermal energy, and more.',
      builder: 'Ground Breaker Homes',
      agent: 'Kalen Ludwig, REALTOR® | Peoples Company | Cumming, Iowa | Licensed in Iowa',
      contacts: PEOPLES_COMPANY_AGENTS,
      photos: ONE_STORY_PHOTOS,
      link: 'https://groundbreakerhomes.com/1715-homestead-lane-cumming/'
    },
    // Villas. Details from the Peoples Company listing (October 2026). Photos: Jake Boyd, December 22, 2026 (GBH/Marketing/Photos/2930 N Brier Lane).
    {
      type: 'villas',
      status: 'New construction',
      plan: 'Zero-entry villa',
      neighborhood: 'Great Western Crossing',
      address: '2930 N Brier Lane',
      price: '$539,900',
      beds: 4,
      baths: 3,
      sqft: '1,484',
      lowerLevel: '1,062',
      garage: 2,
      perk: 'Lawn care and snow removal included',
      features: 'A craftsman bungalow villa with an open main floor, 9 ft ceilings, and a gas fireplace. The kitchen has an island and quartz countertops, and the primary suite on the main level has a walk-in closet and tile shower. The finished lower level adds two bedrooms, a full bath, and a family room, and the laundry is in the mudroom off the two-car attached garage.',
      builder: 'Ground Breaker Homes, Brierwood Villa',
      agent: 'Kalen Ludwig, REALTOR® | Peoples Company | Cumming, Iowa | Licensed in Iowa',
      contacts: PEOPLES_COMPANY_AGENTS,
      photos: [
        { src: 'images/villas/middlebrook-villa-2930-n-brier-lane-front.webp', alt: 'A sage green villa with a white stone entry and a two-car garage' },
        { src: 'images/villas/middlebrook-villa-2930-n-brier-lane-front-angle.webp', alt: 'The villa from the corner, with its gabled front and stone entry' },
        { src: 'images/villas/middlebrook-villa-2930-n-brier-lane-living-room.webp', alt: 'A living room with a vaulted ceiling, a gas fireplace, and tall windows' },
        { src: 'images/villas/middlebrook-villa-2930-n-brier-lane-kitchen-living.webp', alt: 'An open kitchen and living room with wood floors' },
        { src: 'images/villas/middlebrook-villa-2930-n-brier-lane-kitchen-island.webp', alt: 'A kitchen island with quartz countertops and pendant lights' },
        { src: 'images/villas/middlebrook-villa-2930-n-brier-lane-primary-bath.webp', alt: 'A primary bath with a double vanity and brass fixtures' },
        { src: 'images/villas/middlebrook-villa-2930-n-brier-lane-bedroom.webp', alt: 'A bright bedroom with a ceiling fan' },
        { src: 'images/villas/middlebrook-villa-2930-n-brier-lane-lower-level.webp', alt: 'A finished lower level family room' },
        { src: 'images/villas/middlebrook-villa-2930-n-brier-lane-back-deck.webp', alt: 'The back of the villa with a deck' }
      ],
      link: 'https://groundbreakerhomes.com/2930-n-brier-lane/'
    },
    // Cottages. Model homes from the live site (October 2026). Photos of 3023 (one-story) and 3021 (two-story) Spoke Drive, December 2026.
    // tour: Ground Breaker Homes self-guided showings (UTour), from their cottage model pages.
    {
      type: 'cottages',
      status: 'Geothermal',
      plan: 'One-story cottage',
      price: '$334,900+',
      beds: 2,
      baths: 2,
      sqft: '1,085',
      garage: 2,
      perk: 'Lawn care and snow removal included',
      features: 'Vaulted ceilings in the living room, kitchen, and primary bedroom, with quartz countertops, luxury vinyl plank flooring, and a tile backsplash. The primary suite has a dual vanity, linen cabinet, tile shower, and walk-in closet. Outside, a private fenced patio yard. Built with 2x6 construction and geothermal heating and cooling.',
      builder: 'Ground Breaker Homes',
      agent: 'Kalen Ludwig, REALTOR® | Peoples Company | Cumming, Iowa | Licensed in Iowa',
      contacts: PEOPLES_COMPANY_AGENTS,
      photos: [
        { src: 'images/cottages/photos/middlebrook-cottage-one-story-3023-exterior-front.webp', alt: 'The front of a one-story cottage at 3023 Spoke Drive, with dark board and batten siding and a wood-look accent wall' },
        { src: 'images/cottages/photos/middlebrook-cottage-one-story-3023-exterior-angle.webp', alt: 'The one-story cottage from the corner, with its front door, large windows, and wood-look accent' },
        { src: 'images/cottages/photos/middlebrook-cottage-one-story-3023-garage.webp', alt: 'The two-car attached garage of the one-story cottage' },
        { src: 'images/cottages/photos/middlebrook-cottage-one-story-3023-kitchen.webp', alt: 'The one-story cottage kitchen with wood cabinets, a quartz island, and black pendant lights' },
        { src: 'images/cottages/photos/middlebrook-cottage-one-story-3023-kitchen-island.webp', alt: 'The kitchen island with seating for three under a vaulted ceiling' },
        { src: 'images/cottages/photos/middlebrook-cottage-one-story-3023-living-room.webp', alt: 'The vaulted living room with a ceiling fan and windows on three walls' },
        { src: 'images/cottages/photos/middlebrook-cottage-one-story-3023-living-to-kitchen.webp', alt: 'The living room open to the kitchen' },
        { src: 'images/cottages/photos/middlebrook-cottage-one-story-3023-bath.webp', alt: 'A bathroom with a wood vanity and quartz countertop' },
        { src: 'images/cottages/middlebrook-cottage-one-story-floor-plan.jpg', alt: 'One-story cottage floor plan' }
      ],
      link: 'https://groundbreakerhomes.com/one-story-cottage-model/',
      tour: 'https://groundbreaker.utourhomes.com/visitor'
    },
    {
      type: 'cottages',
      status: 'Geothermal',
      plan: 'Two-story cottage',
      price: '$319,900+',
      beds: 2,
      baths: 3, // Client, December 22, 2026: go with 3 (brochure says 2.5)
      sqft: '1,290',
      garage: 2,
      perk: 'Lawn care and snow removal included',
      features: 'Nine-foot ceilings in the living room and kitchen. Upstairs, the primary bedroom has a dual vanity, tile shower, and walk-in closet, with a second bedroom, a bathroom, and the laundry room on the same floor. Quartz countertops, luxury vinyl plank flooring, a tile backsplash, and a private fenced patio yard. Built with 2x6 construction and geothermal heating and cooling.',
      builder: 'Ground Breaker Homes',
      agent: 'Kalen Ludwig, REALTOR® | Peoples Company | Cumming, Iowa | Licensed in Iowa',
      contacts: PEOPLES_COMPANY_AGENTS,
      photos: [
        { src: 'images/cottages/photos/middlebrook-cottage-two-story-3021-exterior-front.webp', alt: 'The front of a two-story cottage at 3021 Spoke Drive, with dark board and batten siding and a tall wood-look accent' },
        { src: 'images/cottages/photos/middlebrook-cottage-two-story-3021-garage.webp', alt: 'The two-car attached garage of the two-story cottage' },
        { src: 'images/cottages/photos/middlebrook-cottage-two-story-3021-patio.webp', alt: 'The concrete side patio beside the two-story cottage' },
        { src: 'images/cottages/photos/middlebrook-cottage-two-story-3021-kitchen.webp', alt: 'The two-story cottage kitchen with white cabinets, a quartz island, and glass pendant lights' },
        { src: 'images/cottages/photos/middlebrook-cottage-two-story-3021-kitchen-island.webp', alt: 'The kitchen island with three stools' },
        { src: 'images/cottages/photos/middlebrook-cottage-two-story-3021-living-room.webp', alt: 'The living room with three windows and the stairs to the second floor' },
        { src: 'images/cottages/photos/middlebrook-cottage-two-story-3021-living-to-kitchen.webp', alt: 'The living room open to the kitchen and dining area' },
        { src: 'images/cottages/photos/middlebrook-cottage-two-story-3021-bath.webp', alt: 'A bathroom vanity beside a walk-in closet' },
        { src: 'images/cottages/photos/middlebrook-cottage-two-story-3021-bedroom.webp', alt: 'An upstairs bedroom with two windows and a ceiling fan' },
        { src: 'images/cottages/middlebrook-cottage-two-story-floor-plan-main-level.jpg', alt: 'Two-story cottage main level floor plan' },
        { src: 'images/cottages/middlebrook-cottage-two-story-floor-plan-second-level.jpg', alt: 'Two-story cottage second level floor plan' }
      ],
      link: 'https://groundbreakerhomes.com/two-story-cottage-model/',
      tour: 'https://groundbreaker.utourhomes.com/visitor'
    },
    // Single-family homes, from the live site (October 2026). Resales list their own agent; check these often.
    {
      type: 'single-family',
      status: 'New construction',
      neighborhood: 'Great Western Crossing',
      address: '117 N 36th St',
      price: '$622,900',
      beds: 5,
      baths: 3,
      sqft: '1,692',
      lowerLevel: '1,252', // Ground Breaker's page, December 22, 2026
      garage: 3,
      builder: 'Ground Breaker Homes, Warren Cottage',
      agent: 'Kalen Ludwig, REALTOR® | Peoples Company | Cumming, Iowa | Licensed in Iowa',
      contacts: PEOPLES_COMPANY_AGENTS,
      photos: [
        { src: 'images/single-family/middlebrook-home-117-n-36th-st.webp', alt: 'The front of the home' },
        { src: 'images/single-family/middlebrook-home-117-n-36th-st-angle.webp', alt: 'The front of the home from the corner' },
        { src: 'images/single-family/middlebrook-home-117-n-36th-st-kitchen.webp', alt: 'The kitchen' },
        { src: 'images/single-family/middlebrook-home-117-n-36th-st-kitchen-island.webp', alt: 'The kitchen island with seating' },
        { src: 'images/single-family/middlebrook-home-117-n-36th-st-living-room.webp', alt: 'The living room' },
        { src: 'images/single-family/middlebrook-home-117-n-36th-st-fireplace.webp', alt: 'The living room fireplace' },
        { src: 'images/single-family/middlebrook-home-117-n-36th-st-office.webp', alt: 'A home office nook by the window' },
        { src: 'images/single-family/middlebrook-home-117-n-36th-st-bath.webp', alt: 'A bathroom vanity' },
        { src: 'images/single-family/middlebrook-home-117-n-36th-st-bedroom.webp', alt: 'A bedroom' }
      ],
      link: 'https://groundbreakerhomes.com/117-n-36th-street/',
      tour: 'https://groundbreaker.utourhomes.com/visitor/select-home'
    },
    {
      type: 'single-family',
      status: 'New construction',
      neighborhood: 'Great Western Crossing',
      address: '325 N 39th St',
      price: '$629,900',
      beds: 4,
      baths: 3,
      sqft: '1,711',
      lowerLevel: '930',
      garage: 3,
      builder: 'Ground Breaker Homes, Liberty',
      agent: 'Kalen Ludwig, REALTOR® | Peoples Company | Cumming, Iowa | Licensed in Iowa',
      contacts: PEOPLES_COMPANY_AGENTS,
      photos: [
        { src: 'images/single-family/middlebrook-home-325-n-39th-st-angle.webp', alt: 'The front of the home from the corner, with white stone, board and batten gables, and black garage doors' },
        { src: 'images/single-family/middlebrook-home-325-n-39th-st-kitchen.webp', alt: 'The kitchen' },
        { src: 'images/single-family/middlebrook-home-325-n-39th-st-kitchen-island.webp', alt: 'The kitchen island with seating' },
        { src: 'images/single-family/middlebrook-home-325-n-39th-st-living-room.webp', alt: 'The living room' },
        { src: 'images/single-family/middlebrook-home-325-n-39th-st-great-room.webp', alt: 'The great room with natural light' },
        { src: 'images/single-family/middlebrook-home-325-n-39th-st-primary-bath.webp', alt: 'The primary bath' },
        { src: 'images/single-family/middlebrook-home-325-n-39th-st-bedroom.webp', alt: 'A bedroom' },
        { src: 'images/single-family/middlebrook-home-325-n-39th-st-lower-level.webp', alt: 'The finished lower level' },
        { src: 'images/single-family/middlebrook-home-325-n-39th-st-back.webp', alt: 'The back of the home and patio' }
      ],
      link: 'https://groundbreakerhomes.com/325-n-39th-street/'
    },
    {
      type: 'single-family',
      status: 'Sale pending', // Ground Breaker's page shows Sale Pending, December 22, 2026
      neighborhood: 'Great Western Crossing',
      address: '3150 N Brier Lane',
      price: '$714,900',
      beds: 5,
      baths: 4,
      sqft: '1,894',
      lowerLevel: '1,377',
      garage: 2,
      builder: 'Ground Breaker Homes, Roseman',
      agent: 'Kalen Ludwig, REALTOR® | Peoples Company | Cumming, Iowa | Licensed in Iowa',
      contacts: PEOPLES_COMPANY_AGENTS,
      photos: [
        { src: 'images/single-family/middlebrook-home-3150-n-brier-lane.webp', alt: 'The front of the home' },
        { src: 'images/single-family/middlebrook-home-3150-n-brier-lane-angle.webp', alt: 'The front of the home from the corner' },
        { src: 'images/single-family/middlebrook-home-3150-n-brier-lane-kitchen.webp', alt: 'The kitchen' },
        { src: 'images/single-family/middlebrook-home-3150-n-brier-lane-kitchen-island.webp', alt: 'The kitchen island with seating' },
        { src: 'images/single-family/middlebrook-home-3150-n-brier-lane-living-room.webp', alt: 'The living room' },
        { src: 'images/single-family/middlebrook-home-3150-n-brier-lane-fireplace.webp', alt: 'The living room fireplace' },
        { src: 'images/single-family/middlebrook-home-3150-n-brier-lane-dining.webp', alt: 'The dining area' },
        { src: 'images/single-family/middlebrook-home-3150-n-brier-lane-primary-bath.webp', alt: 'The primary bath' },
        { src: 'images/single-family/middlebrook-home-3150-n-brier-lane-tub.webp', alt: 'A freestanding tub in the primary bath' },
        { src: 'images/single-family/middlebrook-home-3150-n-brier-lane-bedroom.webp', alt: 'A bedroom' }
      ],
      link: 'https://groundbreakerhomes.com/3150-n-brier-lane/'
    },
    {
      type: 'single-family',
      status: 'Resale',
      neighborhood: 'Great Western Crossing',
      address: '107 N 36th St',
      price: '$645,000',
      beds: 5,
      baths: 3, // Ground Breaker's page, December 22, 2026
      sqft: '2,518',
      lowerLevel: '667',
      garage: 3,
      builder: 'Ground Breaker Homes, Callison Cottage',
      agent: 'Kalen Ludwig, REALTOR® | Peoples Company | Cumming, Iowa | Licensed in Iowa',
      contacts: PEOPLES_COMPANY_AGENTS,
      photos: [
        { src: 'images/single-family/middlebrook-home-107-n-36th-st.webp', alt: 'The front of the home' },
        { src: 'images/single-family/middlebrook-home-107-n-36th-st-kitchen.webp', alt: 'The kitchen' },
        { src: 'images/single-family/middlebrook-home-107-n-36th-st-range.webp', alt: 'The range wall in the kitchen' },
        { src: 'images/single-family/middlebrook-home-107-n-36th-st-living-room.webp', alt: 'The living room' },
        { src: 'images/single-family/middlebrook-home-107-n-36th-st-dining.webp', alt: 'The dining area' },
        { src: 'images/single-family/middlebrook-home-107-n-36th-st-drop-zone.webp', alt: 'The drop zone by the garage entry' },
        { src: 'images/single-family/middlebrook-home-107-n-36th-st-bath.webp', alt: 'A bathroom vanity' },
        { src: 'images/single-family/middlebrook-home-107-n-36th-st-shower.webp', alt: 'Patterned tile in the shower' },
        { src: 'images/single-family/middlebrook-home-107-n-36th-st-bedroom.webp', alt: 'A bedroom' },
        { src: 'images/single-family/middlebrook-home-107-n-36th-st-stairwell.webp', alt: 'The stairwell' }
      ],
      link: 'https://groundbreakerhomes.com/homes/107-n-36th-st'
    },
    {
      type: 'single-family',
      status: 'Resale',
      neighborhood: 'Great Western Crossing',
      address: '127 N 36th St',
      price: '$575,000',
      beds: 4,
      baths: 4,
      sqft: '1,687',
      garage: 3,
      agent: 'Darson Grantham, REALTOR® | Keller Williams Realty GDM | West Des Moines, Iowa | Licensed in Iowa',
      photo: 'images/single-family/middlebrook-home-127-n-36th-st.webp',
      link: 'https://www.zillow.com/homedetails/127-N-36th-St-Cumming-IA-50061/338612893_zpid/'
    },
    {
      type: 'single-family',
      status: 'Resale',
      neighborhood: 'Great Western Crossing',
      address: '130 N 36th St',
      price: '$760,000',
      beds: 4,
      baths: 5,
      sqft: '2,552',
      garage: 3,
      agent: 'Gabby Fisher, REALTOR® | Keller Williams Realty GDM | West Des Moines, Iowa | Licensed in Iowa',
      photo: 'images/single-family/middlebrook-home-130-n-36th-st.webp',
      link: 'https://www.zillow.com/homedetails/130-N-36th-St-Cumming-IA-50061/338612829_zpid/'
    },
    {
      type: 'single-family',
      status: 'Resale',
      neighborhood: 'Great Western Crossing',
      address: '410 N 36th St',
      price: '$875,000',
      beds: 4,
      baths: 4,
      sqft: '2,650',
      garage: 3,
      agent: 'Knickerbocker Real Estate Team | Keller Williams Realty GDM | West Des Moines, Iowa | Licensed in Iowa',
      photo: 'images/single-family/middlebrook-home-410-n-36th-st.webp',
      link: 'https://www.zillow.com/homedetails/2078196909_zpid/' // Knickerbocker page was disabled; Zillow listing, still for sale at $875,000 (client, December 22, 2026)
    },
    {
      type: 'single-family',
      status: 'Resale',
      neighborhood: 'Great Western Crossing',
      address: '3671 N Callison Ave',
      price: '$725,000', // Zillow, per client, December 22, 2026
      beds: 5,
      baths: 4,
      sqft: '2,246',
      garage: 2,
      agent: 'Kate Anderson, REALTOR® | REMAX Concepts | Des Moines, Iowa | Licensed in Iowa',
      photo: 'images/single-family/middlebrook-home-3671-n-callison-ave.webp',
      link: 'https://www.zillow.com/homedetails/3671-N-Callison-Ave-Cumming-IA-50061/445864609_zpid/'
    },
    {
      type: 'live-work',
      status: 'New construction',
      plan: 'LiveWork Townhome',
      neighborhood: 'Middlebrook Town Center',
      address: '1103 S 44th Street #103',
      price: '$850,000',
      beds: 2,
      baths: 2,
      sqft: '1,450',
      commercial: '1,240',
      garage: 2,
      perk: 'Fee simple: own your building just like a townhome',
      features: 'These townhomes are designed to support local businesses while enhancing the walkable, community-focused lifestyle Middlebrook is known for. Owners can live above and work below, eliminating the commute and staying connected to the neighborhood. They also present a strong investment opportunity, with the option to lease either the commercial or residential space independently. Residentially, they offer approximately 1,450 square feet with two bedrooms, two bathrooms, open-concept living, a two-car garage, 600 square feet of basement bonus space for storage or a gym, and a private rooftop patio overlooking The Town Center. The main level includes approximately 1,240 square feet of commercial space delivered as a vanilla shell and ready for customization. The stand-alone space is flexible for retail, office, studio, or boutique use and features a separate entrance and dedicated electrical and mechanical systems, making it ideal for owner use or leasing as an investment.',
      builder: 'Diligent Development',
      agent: 'Kalen Ludwig, REALTOR® | Peoples Company | Cumming, Iowa | Licensed in Iowa',
      contacts: PEOPLES_COMPANY_AGENTS,
      photos: [
        { src: 'images/live-work-townhomes/middlebrook-live-work-townhomes-front-dusk.webp', alt: 'The LiveWork Townhomes at dusk, with lit storefronts below, homes above, and rooftop pergolas' },
        { src: 'images/live-work-townhomes/middlebrook-live-work-townhomes-living-room-fireplace.webp', alt: 'The open living room with a fireplace and big windows' },
        { src: 'images/live-work-townhomes/middlebrook-live-work-townhomes-kitchen-island.webp', alt: 'The kitchen with a green tile backsplash and a white island' },
        { src: 'images/live-work-townhomes/middlebrook-live-work-townhomes-roof-patio-pergola.webp', alt: 'The private roof patio under a pergola' },
        { src: 'images/live-work-townhomes/middlebrook-live-work-townhomes-storefront-shell.webp', alt: 'The storefront level as a vanilla shell, with glass doors to the street' },
        { src: 'images/live-work-townhomes/middlebrook-live-work-townhomes-back-garages.webp', alt: 'The back of the building, with a garage door for each unit' }
      ],
      link: ''
    }
  ]
};
