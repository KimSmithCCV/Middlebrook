param([string]$Dir, [switch]$SkipLd)
$ErrorActionPreference = 'Stop'
$utf8 = New-Object System.Text.UTF8Encoding($false)
$base = 'https://middlebrookfarm.com/'
$rs = [char]0x2019

$desc = [ordered]@{
  'index.html' = "Middlebrook is Iowa${rs}s first Agrihood: new homes, a working farm, a Town Garden, and Main Street shops in Cumming, about 25 minutes from downtown Des Moines."
  'cottages.html' = "Modern one-story and two-story cottages at Middlebrook in Cumming, Iowa, with fenced patio yards, geothermal heating and cooling, and HOA lawn care and snow removal."
  'design-guidelines.html' = "Middlebrook${rs}s design guidelines for Great Western Crossing: front porches, pitched roofs, and garages that never dominate, inspired by Des Moines${rs} historic neighborhoods."
  'fridays-at-the-farm.html' = "Free live music, food trucks, and farmers${rs} market vendors on the Farm Grounds at Middlebrook in Cumming, Iowa, every Friday from mid-May through September."
  'geothermal.html' = "How geothermal heating and cooling works at Middlebrook in Cumming, Iowa: standard in the Townhomes, Cottages, and Lofts, and an option in every new build."
  'great-western-trail.html' = "The paved Great Western Trail runs through the center of Middlebrook in Cumming, Iowa, north to Des Moines${rs} Water Works Park and south to Martensdale."
  'homes-for-sale.html' = "New homes for sale at Middlebrook in Cumming, Iowa, near Des Moines: cottages, townhomes, villas, single-family homes, and live-work townhomes."
  'lots.html' = "Lots for sale in Great Western Crossing at Middlebrook in Cumming, Iowa, with tree-lined streets and quick access to I-35 and West Des Moines. Bring your own builder."
  'mayor-tom-becker-park.html' = "Mayor Tom Becker Park in Cumming, Iowa: a farm-inspired playground with a windmill, play barn, and tractor, plus open lawn, a picnic pavilion, and a walking loop."
  'middlebrook-meadow.html' = "Middlebrook Meadow in Cumming, Iowa: more than 50 acres of native grasses, wildflowers, a creek, and mowed walking trails, open sunup to sundown."
  'single-family.html' = "Single-family homes in Great Western Crossing at Middlebrook in Cumming, Iowa: new builds, spec homes, and resales. Bring your own builder."
  'smoke-and-sip-bbq-festival.html' = "Smoke &amp; Sip BBQ Festival at Middlebrook in Cumming, Iowa, Saturday, May 15, 2027, 11 AM to 3 PM: pitmasters, cold drinks, live music, and yard games. Free admission."
  'town-garden.html' = "Middlebrook${rs}s two-acre Town Garden in Cumming, Iowa: a Farm Stand, a you-pick flower field, community garden plots, and a pollinator habitat."
  'townhomes.html' = "The Homestead Townhomes at Middlebrook in Cumming, Iowa: for-sale farmhouse-style townhomes with geothermal heating and cooling and outside work covered by the HOA."
  'villas.html' = "The Villas at Great Western Crossing in Cumming, Iowa: zero-entry homes by Ground Breaker Homes with a main-level primary suite and HOA lawn care and snow removal."
  'vision.html' = "Middlebrook is Iowa${rs}s first Agrihood, a community in Cumming built around a working farm. Read the founder${rs}s vision and how the land shaped the plan."
}

function Dec([string]$s) { return [System.Net.WebUtility]::HtmlDecode($s) }
function J([string]$s) { return ($s -replace '\\', '\\' -replace '"', '\"') }
function Addr($street) {
  $st = if ($street) { "`"streetAddress`": `"$(J $street)`", " } else { '' }
  return "{ `"@type`": `"PostalAddress`", $st`"addressLocality`": `"Cumming`", `"addressRegion`": `"IA`", `"postalCode`": `"50061`", `"addressCountry`": `"US`" }"
}
$org = "{ `"@type`": `"Organization`", `"@id`": `"${base}#organization`", `"name`": `"Middlebrook Agrihood`", `"url`": `"$base`", `"logo`": `"${base}images/brand/middlebrook-logo-ink.png`" }"

# Pages that also describe a business, place, or event
$biz = @{
  'bloom-play-co.html'            = @{ t='EntertainmentBusiness'; st='1103 South 44th Street, Unit 102'; tel='+1-515-216-4268'; web='https://bloomplayco.com'; hours=@('Mo-Fr 08:30-18:00','Sa-Su 08:30-13:00') }
  'freebird-and-co.html'          = @{ t='CafeOrCoffeeShop'; st=''; web='https://www.freebirdandco.com' }
  'cups-and-cones.html'           = @{ t='IceCreamShop'; st='1107 South 44th Street, Suite 113'; web='https://cupsandconesicecream.com' }
  'reese-marie-salon.html'        = @{ t='HairSalon'; st='1107 South 44th Street, Suite 109'; tel='+1-515-681-3199'; web='https://reesemariesalon.com'; hours=@('Mo 12:00-20:00','Tu-We 10:00-20:00','Th-Fr 10:00-17:00','Sa 09:00-15:00') }
  'the-farmstand.html'            = @{ t='Store'; st='1107 South 44th Street' }
  'the-merc.html'                 = @{ t='BarOrPub'; st='4125 Cumming Avenue'; tel='+1-515-981-0494'; web='https://middlebrookmercantile.com/' }
  'wilsons-orchard-and-farm.html' = @{ t='LocalBusiness'; st='3201 15th Avenue'; tel='+1-515-216-0027'; web='https://www.wilsonsorchard.com/des-moines' }
  'middlebrook-lofts.html'        = @{ t='ApartmentComplex'; st=''; web='https://middlebrooklofts.com/' }
  'mayor-tom-becker-park.html'    = @{ t='Park'; st='' }
  'middlebrook-meadow.html'       = @{ t='Park'; st='' }
}

$files = Get-ChildItem -Path $Dir -Filter *.html | Where-Object { $_.Name -ne 'demo-meadow-trail.html' }
foreach ($f in $files) {
  $h = [IO.File]::ReadAllText($f.FullName, $utf8)
  $name = $f.Name
  if ($h -match 'application/ld\+json') { continue }

  # Home page title (client, December 14, 2026)
  if ($name -eq 'index.html') {
    $h = $h.Replace('<title>Middlebrook Agrihood — Cumming, Iowa</title>', '<title>Middlebrook Agrihood | New Homes in Cumming, Iowa, near Des Moines</title>')
  }

  if ($name -eq '404.html') {
    if ($h -notmatch 'name="robots"') { $h = $h -replace '(</title>\r?\n)', "`$1<meta name=`"robots`" content=`"noindex`">`n" }
    [IO.File]::WriteAllText($f.FullName, $h, $utf8); continue
  }

  if ($desc.Contains($name) -and $h -notmatch 'name="description"') {
    $h = $h -replace '(</title>\r?\n)', "`$1<meta name=`"description`" content=`"$($desc[$name])`">`n"
  }
  if ($SkipLd) { [IO.File]::WriteAllText($f.FullName, $h, $utf8); Write-Output "desc $name"; continue }

  $title = Dec (([regex]::Match($h, '<title>([^<]*)</title>')).Groups[1].Value)
  $pageName = ($title -split ' \| ')[0]
  $d = Dec (([regex]::Match($h, '<meta name="description" content="([^"]*)"')).Groups[1].Value)
  $url = if ($name -eq 'index.html') { $base } else { "$base$name" }

  $nodes = New-Object System.Collections.Generic.List[string]
  $nodes.Add("    { `"@type`": `"WebPage`", `"@id`": `"$url`", `"url`": `"$url`", `"name`": `"$(J $title)`", `"description`": `"$(J $d)`", `"isPartOf`": { `"@id`": `"${base}#website`" }, `"publisher`": { `"@id`": `"${base}#organization`" } }")

  if ($name -eq 'index.html') {
    $nodes.Add("    { `"@type`": `"WebSite`", `"@id`": `"${base}#website`", `"url`": `"$base`", `"name`": `"Middlebrook Agrihood`", `"publisher`": { `"@id`": `"${base}#organization`" } }")
    $nodes.Add("    { `"@type`": `"Organization`", `"@id`": `"${base}#organization`", `"name`": `"Middlebrook Agrihood`", `"alternateName`": `"Middlebrook Farm`", `"url`": `"$base`", `"logo`": `"${base}images/brand/middlebrook-logo-ink.png`", `"email`": `"Info@MiddlebrookFarm.com`", `"telephone`": `"+1-515-309-0705`", `"address`": $(Addr '4300 Cumming Ave'), `"description`": `"$(J $d)`", `"sameAs`": [`"https://www.facebook.com/MiddlebrookAgrihood`", `"https://www.instagram.com/middlebrookagrihood/`"] }")
  } else {
    $nodes.Add("    $org")
  }

  if ($biz.ContainsKey($name)) {
    $b = $biz[$name]
    $parts = @("`"@type`": `"$($b.t)`"", "`"name`": `"$(J $pageName)`"", "`"address`": $(Addr $b.st)")
    if ($b.tel) { $parts += "`"telephone`": `"$($b.tel)`"" }
    if ($b.web) { $parts += "`"url`": `"$($b.web)`"" }
    if ($b.hours) { $parts += "`"openingHours`": [" + (($b.hours | ForEach-Object { "`"$_`"" }) -join ', ') + "]" }
    $parts += "`"containedInPlace`": { `"@type`": `"Place`", `"name`": `"Middlebrook Agrihood`", `"address`": $(Addr '') }"
    $nodes.Add("    { " + ($parts -join ', ') + " }")
  }

  if ($name -eq 'smoke-and-sip-bbq-festival.html') {
    $nodes.Add("    { `"@type`": `"Event`", `"name`": `"Smoke & Sip BBQ Festival`", `"startDate`": `"2027-05-15T11:00:00-05:00`", `"endDate`": `"2027-05-15T15:00:00-05:00`", `"eventStatus`": `"https://schema.org/EventScheduled`", `"eventAttendanceMode`": `"https://schema.org/OfflineEventAttendanceMode`", `"isAccessibleForFree`": true, `"description`": `"$(J $d)`", `"location`": { `"@type`": `"Place`", `"name`": `"Middlebrook Farm`", `"address`": $(Addr '4300 Cumming Ave') }, `"organizer`": { `"@id`": `"${base}#organization`" } }")
  }

  if ($name -eq 'faq.html') {
    # FAQPage from each <details class="faq-item">: the <h3 class="faq-q"> is the question, the text of <div class="faq-a"> the answer.
    $qa = New-Object System.Collections.Generic.List[string]
    foreach ($m in [regex]::Matches($h, '(?s)<h3 class="[^"]*faq-q[^"]*">(.*?)</h3>(?:</summary>)?\s*<div class="faq-a">(.*?)</div>')) {
      $q = Dec ($m.Groups[1].Value -replace '<[^>]+>', '')
      $a = Dec ((($m.Groups[2].Value -replace '<span class="sr-only">[^<]*</span>', '') -replace '<[^>]+>', '' -replace '\s+', ' ').Trim())
      $qa.Add("{ `"@type`": `"Question`", `"name`": `"$(J $q)`", `"acceptedAnswer`": { `"@type`": `"Answer`", `"text`": `"$(J $a)`" } }")
    }
    if ($qa.Count) { $nodes.Add("    { `"@type`": `"FAQPage`", `"mainEntity`": [ " + ($qa -join ', ') + " ] }") }
  }

  if ($name -like 'blog-*' -and $name -ne 'blog.html') {
    # A post with a byline (By <a href="our-team.html#mosa-shayan">Mosa Shayan</a>, Farm Manager) credits that person,
    # linked to their card on Our Team. Posts without a byline are credited to Middlebrook.
    $author = "{ `"@id`": `"${base}#organization`" }"
    $by = [regex]::Match($h, '<p class="[^"]*post-byline[^"]*">By <a href="our-team\.html#([^"]+)"[^>]*>([^<]+)</a>,\s*([^<]+)</p>')
    if ($by.Success) {
      $author = "{ `"@type`": `"Person`", `"name`": `"$(J $by.Groups[2].Value)`", `"jobTitle`": `"$(J $by.Groups[3].Value.Trim())`", `"url`": `"${base}our-team.html#$($by.Groups[1].Value)`", `"worksFor`": { `"@id`": `"${base}#organization`" } }"
    }
    $nodes.Add("    { `"@type`": `"BlogPosting`", `"headline`": `"$(J $pageName)`", `"description`": `"$(J $d)`", `"mainEntityOfPage`": { `"@id`": `"$url`" }, `"author`": $author, `"publisher`": { `"@id`": `"${base}#organization`" } }")
  }

  # ---- Added December 28, 2026 (client approved): rentals, venues, events, breadcrumbs, videos ----
  $farmAddr = Addr '4300 Cumming Avenue'
  # Overnight rentals, booked on Lodgify. Guests, bedrooms, and baths are the numbers on each page.
  if ($name -eq 'middlebrook-farmhouse.html') {
    $nodes.Add("    { `"@type`": `"VacationRental`", `"name`": `"The Middlebrook Farmhouse`", `"description`": `"$(J $d)`", `"url`": `"$url`", `"image`": `"${base}images/share/middlebrook-farmhouse.jpg`", `"address`": $farmAddr, `"containsPlace`": { `"@type`": `"Accommodation`", `"occupancy`": { `"@type`": `"QuantitativeValue`", `"maxValue`": 8 }, `"numberOfBedrooms`": 5, `"numberOfFullBathrooms`": 1, `"numberOfPartialBathrooms`": 1 }, `"sameAs`": `"https://www.lodgify.com/en/middlebrook-farmhouse`" }")
  }
  if ($name -eq 'middlebrook-vacation-rental.html') {
    $nodes.Add("    { `"@type`": `"VacationRental`", `"name`": `"Middlebrook Vacation Rental`", `"description`": `"$(J $d)`", `"url`": `"$url`", `"image`": `"${base}images/share/middlebrook-vacation-rental.jpg`", `"address`": $(Addr ''), `"containsPlace`": { `"@type`": `"Accommodation`", `"occupancy`": { `"@type`": `"QuantitativeValue`", `"maxValue`": 8 }, `"numberOfBedrooms`": 4, `"numberOfFullBathrooms`": 2, `"numberOfPartialBathrooms`": 1 }, `"sameAs`": `"https://www.lodgify.com/en/middlebrook-retreat`" }")
  }
  # Private event venues. Capacity is the indoor number on each page (The Farmhouse seats 40; The Merc holds 65 inside, plus 35 on the patio).
  if ($name -eq 'farmhouse-and-farm-grounds.html') {
    $nodes.Add("    { `"@type`": `"EventVenue`", `"name`": `"The Farmhouse and The Farm Grounds`", `"description`": `"$(J $d)`", `"url`": `"$url`", `"address`": $farmAddr, `"maximumAttendeeCapacity`": 40, `"email`": `"Events@MiddlebrookFarm.com`", `"containedInPlace`": { `"@id`": `"${base}#organization`" } }")
  }
  if ($name -eq 'mercantile-private-rental.html') {
    $nodes.Add("    { `"@type`": `"EventVenue`", `"name`": `"Middlebrook Mercantile`", `"description`": `"$(J $d)`", `"url`": `"$url`", `"address`": $(Addr '4125 Cumming Avenue'), `"maximumAttendeeCapacity`": 65, `"email`": `"Events@MiddlebrookFarm.com`" }")
  }
  # Porchfest: the date is set; add startTime and endTime to startDate/endDate once the 2027 times are confirmed.
  if ($name -eq 'porchfest.html') {
    $nodes.Add("    { `"@type`": `"Event`", `"name`": `"Middlebrook Porchfest 2027`", `"startDate`": `"2027-10-10`", `"endDate`": `"2027-10-10`", `"eventStatus`": `"https://schema.org/EventScheduled`", `"eventAttendanceMode`": `"https://schema.org/OfflineEventAttendanceMode`", `"description`": `"$(J $d)`", `"image`": `"${base}images/share/porchfest.jpg`", `"location`": { `"@type`": `"Place`", `"name`": `"Great Western Crossing at Middlebrook`", `"address`": $(Addr '') }, `"organizer`": { `"@id`": `"${base}#organization`" } }")
  }
  # Fridays at the Farm: every Friday, May through September, 4:30 to 7:30 PM, free.
  # When the 2027 first and last Fridays are set, add "startDate" and "endDate" (for example "2027-05-14") to the Schedule.
  if ($name -eq 'fridays-at-the-farm.html') {
    $nodes.Add("    { `"@type`": `"EventSeries`", `"name`": `"Fridays at the Farm`", `"description`": `"$(J $d)`", `"url`": `"$url`", `"image`": `"${base}images/share/fridays-at-the-farm.jpg`", `"isAccessibleForFree`": true, `"eventAttendanceMode`": `"https://schema.org/OfflineEventAttendanceMode`", `"eventSchedule`": { `"@type`": `"Schedule`", `"repeatFrequency`": `"P1W`", `"byDay`": `"https://schema.org/Friday`", `"byMonth`": [5, 6, 7, 8, 9], `"startTime`": `"16:30`", `"endTime`": `"19:30`", `"scheduleTimezone`": `"America/Chicago`" }, `"location`": { `"@type`": `"Place`", `"name`": `"The Farm Grounds at Middlebrook`", `"address`": $farmAddr }, `"organizer`": { `"@id`": `"${base}#organization`" } }")
  }
  # Breadcrumbs: Home > page, and Home > Blog > post for blog posts.
  if ($name -ne 'index.html') {
    $crumbs = @("{ `"@type`": `"ListItem`", `"position`": 1, `"name`": `"Home`", `"item`": `"$base`" }")
    if ($name -like 'blog-*') { $crumbs += "{ `"@type`": `"ListItem`", `"position`": 2, `"name`": `"Blog`", `"item`": `"${base}blog.html`" }" }
    $crumbs += "{ `"@type`": `"ListItem`", `"position`": $($crumbs.Count + 1), `"name`": `"$(J $pageName)`", `"item`": `"$url`" }"
    $nodes.Add("    { `"@type`": `"BreadcrumbList`", `"itemListElement`": [ " + ($crumbs -join ', ') + " ] }")
  }
  # Videos on the page (pop-up video buttons and <video> players; the home page background video is skipped).
  # Upload date is the video file's date.
  $vids = [ordered]@{}
  foreach ($m in [regex]::Matches($h, '<button[^>]*data-video-src="([^"]+)"[^>]*>')) {
    $tag = $m.Value
    $poster = [regex]::Match($tag, 'data-video-poster="([^"]+)"').Groups[1].Value
    $vt = Dec ([regex]::Match($tag, 'data-title="([^"]+)"').Groups[1].Value)
    if (-not $vids.Contains($m.Groups[1].Value)) { $vids[$m.Groups[1].Value] = @($poster, $vt) }
  }
  foreach ($m in [regex]::Matches($h, '(?s)<video\b([^>]*)>(.*?)</video>')) {
    $attrs = $m.Groups[1].Value
    $src = [regex]::Match($attrs, '\ssrc="([^"]+)"').Groups[1].Value
    if (-not $src) { $src = [regex]::Match($m.Groups[2].Value, '<source src="([^"]+)"').Groups[1].Value }
    if (-not $src -or $src -match '/hero/') { continue }
    $poster = [regex]::Match($attrs, 'poster="([^"]+)"').Groups[1].Value
    $vt = Dec ([regex]::Match($attrs, 'aria-label="([^"]+)"').Groups[1].Value)
    if (-not $vids.Contains($src)) { $vids[$src] = @($poster, $vt) }
  }
  foreach ($src in $vids.Keys) {
    $poster, $vt = $vids[$src]
    if (-not $poster) { continue }
    if (-not $vt) { $vt = ((([IO.Path]::GetFileNameWithoutExtension($src)) -replace '^middlebrook-', '' -replace '-video$', '' -replace '-', ' ')) ; $vt = (Get-Culture).TextInfo.ToTitleCase($vt) }
    $file = Join-Path $Dir $src
    $date = if (Test-Path -LiteralPath $file) { (Get-Item -LiteralPath $file).LastWriteTime.ToString('yyyy-MM-dd') } else { (Get-Date).ToString('yyyy-MM-dd') }
    $nodes.Add("    { `"@type`": `"VideoObject`", `"name`": `"$(J $vt)`", `"description`": `"$(J "$vt, from the $pageName page. $d")`", `"thumbnailUrl`": `"$base$poster`", `"contentUrl`": `"$base$src`", `"uploadDate`": `"$date`", `"publisher`": { `"@id`": `"${base}#organization`" } }")
  }

  $ld = "<!-- Structured data for search engines (December 14, 2026). Confirm the domain before launch. -->`n<script type=`"application/ld+json`">`n{`n  `"@context`": `"https://schema.org`",`n  `"@graph`": [`n" + ($nodes -join ",`n") + "`n  ]`n}`n</script>`n</head>"
  $h = ([regex]'</head>').Replace($h, $ld.Replace('$', '$$'), 1)
  [IO.File]::WriteAllText($f.FullName, $h, $utf8)
  Write-Output "ok $name"
}

# demo page: keep it out of search
$demo = Join-Path $Dir 'demo-meadow-trail.html'
if (Test-Path $demo) {
  $h = [IO.File]::ReadAllText($demo, $utf8)
  if ($h -notmatch 'name="robots"') { $h = $h -replace '(</title>\r?\n)', "`$1<meta name=`"robots`" content=`"noindex`">`n"; [IO.File]::WriteAllText($demo, $h, $utf8) }
}
