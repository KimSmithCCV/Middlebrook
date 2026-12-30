# Middlebrook Brand & Language Style Guide

## Naming shorthand
Shorthand property/place names can be used on Middlebrook's own channels (website, social, email) without first spelling out the full name. For outside publications, give the full name first.

- "Agrihood" — capitalized on its own or as part of "Middlebrook Agrihood." In a sentence: "life in the Agrihood."
- Community can be called "Middlebrook" after first being introduced as "Middlebrook Agrihood."

### Property / place shorthand pairs
| Full name | Shorthand (own channels) |
|---|---|
| Middlebrook Mercantile | The Merc |
| Middlebrook Meadow | The Meadow |
| The Homestead Townhomes | The Townhomes |
| The Cottages at Middlebrook | The Cottages |
| The Villas at Middlebrook | The Villas |
| The Middlebrook Lofts | The Lofts |
| Middlebrook Town Center | Town Center |

### Other named places
Great Western Crossing, Mayor Tom Becker Park, The LiveWork Townhomes, Middlebrook Farm.

### Outside-publication phrasing
- Mayor Tom Becker Park → "featuring an agriculture-inspired playground"
- Middlebrook Meadow → "Middlebrook Meadow nature trails" or "1.5 miles of trails" (total; the trail is a Y, three arms from three trailheads meeting in the middle, so it is not a loop and one walk does not cover all of it; client, December 22, 2026)
- Middlebrook Town Center → "an extension of historic Cumming," "embodies the feel of small-town Iowa main streets." **Never** call it "Middlebrook Main Street."

## Farm-area terminology
- **The Farm** — the area within the black fence (not "Farm Grounds" or "garden")
- **Farm Grounds** — The Farm + The Farmhouse together (used for Fridays at the Farm venue references)
- "you-pick flower field"
- **Community High Tunnel** — never "hoop house" or "greenhouse"
- "community garden plots"
- "town garden"
- Farm Stand
- The Farmhouse

**Capital "The" before places (client, December 14, 2026):** write "The" with a capital T before Middlebrook places, even mid-sentence: The Farm, The Farmhouse, The Farm Grounds, The Farm Stand, The Farmstand, The Town Garden, The Meadow, The Town Center, The Mercantile, The Lofts, The Cottages, The Villas, The Townhomes, The Homestead Townhomes, The Live-Work Townhomes. Event names keep their own spelling ("Fridays at the Farm").

## Businesses at Middlebrook
| Full name | Use case |
|---|---|
| Wilson's Orchard & Farm | Whole business (orchards, farm, venue, restaurant) |
| Wilson's Ciderhouse | The restaurant specifically |
| The Farmstand by Manastash Mercantile | Can shorten to "The Farmstand" |
| Reese Marie Salon | Can shorten to "Reese Marie" |
| Cups & Cones Ice Cream Shoppe | Can shorten to "Cups & Cones" |
| Bloom Play Co. | Can shorten to "Bloom" |
| FreeBird & Co | Storefront name TBD |

## Named recurring events
- Fridays at the Farm — uses "lineup" for musicians/vendors
- Farmers' Market
- Sip & Shop
- Farm to Table Dinner
- Smoke & Sip BBQ Festival
- Porchfest

## Copy style rules
- Use Oxford commas.
- Hyphenate ranges like "one- to three-bedroom."
- No "&" in body paragraphs (fine in headers/sub-headers).
- Times: "X:XX" or "XX:XX" format, with AM/PM on both times in a range (can break this if space-constrained).
- Dates: "December 2, 2025" — not "December 2nd, 2025."
- "Cumming, IA" (don't abbreviate "Street").
- No em dashes in generated copy (client preference).
- Avoid future-tense copy describing the community ("the agrihood will be...") — write in present tense; this is an established, 7-year-old community.
- Never frame a specific home type as being "for" a specific age group or family role — describe configuration/function instead (fair housing).

## Admin / contact info
- Phone: none on the site (the office line, 515.309.0705, was removed December 30, 2026)
- Email: Info@MiddlebrookFarm.com
- Site: MiddlebrookFarm.com
- Address: 4300 Cumming Ave, Cumming, Iowa 50061

## Social photo posting
- Use "Natural" filter and generally brighten on iPhone.
- For Instagram/social Stories: "Poster" font for headlines, "Deco" font for copy.

## Brand visual system
- **Primary colors:** Black `#000000`, White `#FFFFFF`, Green `#898F70`, Mustard `#A9A47C` (approx.), Mustard Shade `#F3E9D8`
- **Secondary colors:** Burnt Umber `#AC8561`, Dusty Pink `#BAA894`, Chestnut `#894A3A`, Grey Blue `#6B7276`, Forest Green `#3E4332`, Muted Brown `#8B8572`, Light Grey `#ECEBE6`
- **Primary typefaces:** Playfair Display (headers, quotes, call-outs — uppercase/title/sentence case, italics and bold both okay), Montserrat (same uses), Montserrat Light (body copy)
- **Secondary typefaces (print only — not freely licensed for web):** Niagara Solid (Messenger, GBH Housing materials), Market Deco (Messenger, always uppercase), "A Love of Thunder" (Fridays at the Farm promo materials)
- **Brand elements:** thin mustard-colored floral line-vector illustrations, used sparingly as dividers/accents, often on white or a mustard tint background
- **Photography direction:** light and airy; people, produce, homes

### For the website specifically
- Lean on the neutral/secondary palette (white, light grey, sage green) as the dominant base, with mustard and the floral linework as accents — not dominant background fills. This was a deliberate shift from the original print materials, which the client felt leaned too heavily on mustard to read as "light, airy, and sophisticated" on screen.
- Texture: subtle procedural grain on solid-color sections, not a tiled photo (a tiled paper-stock photo with a multiply blend looked muddy and showed visible seams — avoid this approach).
- Third accent font for the site: **Niagara**, loaded through Adobe Fonts (kit tcg6hwg in style.css, `--font-accent`). It works while the Creative Cloud plan is active; if the plan lapses, the site falls back to Arial Narrow. (An earlier plan to use Bebas Neue was dropped.)
- Links: a link inside a sentence is bold mustard (`--mustard-deep`, weight 600), underlined on hover (class `inline-link`; it was bold dark ink until December 14, 2026). A link that stands on its own line after a paragraph uses `underline-link`. On dark backgrounds, sentence links are white.

### When to use Niagara on the website
Niagara is the farm-sign voice: **a word or a number painted or stamped on something.** Decided December 14, 2026.

**Use it for:**
| Role | Examples | Size | Color |
|---|---|---|---|
| Stamped tags (`.season-stamp`) | "Full for 2026", "Coming soon", "Season wrapped", event dates | 20px, outlined, tilted about 2° | Mustard deep on light; mustard tint on dark |
| Big numbers | Stats band, Farm Grounds facts, BBQ prices, square feet on plan drawings | 48px and up | Forest or mustard |
| Captions | Under drawings and photos, photo counts | 20px | Sage deep |
| Labels on things | Map labels, lot status chips, Town Center building names, photo and video tile titles | 20px, often on a cream chip | Forest |
| Short list titles | Over a short list of notes: "Parking", "Seating", "Play", trailhead names, "Where you'll find it"; on dark bands, the home "Built differently" points | 20px | Mustard deep or forest on light; mustard tint on dark |

**Always:** uppercase, letter spacing about 0.08em, regular weight, a few words at most. Every Niagara word is 20px sitewide (decided December 15, 2026); only numbers (square feet, prices, stats) and the lot labels drawn inside the map run larger or smaller. Small screens may scale a label down where it would crowd.

**Never:** section headings (Playfair Display), sentences or body copy (Montserrat), buttons or the menu (Montserrat). A stamp may be clickable when it names the place it goes (the "The Vision Board" stamp on the commercial pages), but it never stands in for a button or a section heading. A section heading set as a Niagara stamp (the old home page "Explore the map") reads as a tag, not a heading; use a Playfair heading instead.
