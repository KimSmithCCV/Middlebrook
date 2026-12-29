# Share images and tags (December 28, 2026).
# For each page: picks its main photo (the hero, or the first big photo in <main>), makes a 1200 x 630 JPG in images/share/,
# and adds Open Graph and Twitter tags after the page's description, so links shared on Facebook, LinkedIn, X, and in texts
# show a picture, title, and description. Pages whose photo is too small use the default (the home page's).
# Run again after adding a page: pages that already have og:image are skipped. -DryRun lists the picks without changing anything.
# To use a specific photo for a page, add it to $pick below.
param([string]$Dir = $PSScriptRoot, [switch]$DryRun)
$ErrorActionPreference = 'Stop'
$utf8 = New-Object System.Text.UTF8Encoding($false)
$base = 'https://middlebrookfarm.com/'   # confirm the domain before launch (same as tools-seo-structured-data.ps1)
$ffBin = Get-ChildItem "$env:LOCALAPPDATA\Microsoft\WinGet\Packages" -Recurse -Filter ffmpeg.exe -ErrorAction SilentlyContinue | Select-Object -First 1
$ffmpeg = $ffBin.FullName; $ffprobe = Join-Path $ffBin.DirectoryName 'ffprobe.exe'
$skip = @('404.html', 'demo-meadow-trail.html', 'search.html')
$pick = @{
  'index.html' = 'images/home/hero/middlebrook-home-hero-video-poster.webp'
  # Vision Board photos are stock we don't own: share an owned rendering instead
  'vision-board.html' = 'images/town-center/renderings/middlebrook-main-street-porch-view-rendering.webp'
  'blog-rethinking-waste-at-middlebrook.html' = 'images/blog/rethinking-waste/middlebrook-compost-pile-wide.webp'
  'homes-for-sale.html' = 'images/villas/middlebrook-villa-2930-n-brier-lane-front-hero.webp'
}
$default = 'images/share/index.jpg'
$outDir = Join-Path $Dir 'images/share'
if (-not $DryRun) { New-Item -ItemType Directory -Force $outDir | Out-Null }

function Get-Width($rel) {
  $p = Join-Path $Dir $rel
  if (-not (Test-Path -LiteralPath $p)) { return 0 }
  $w = & $ffprobe -v error -select_streams v:0 -show_entries stream=width -of csv=p=0 "$p" 2>$null
  if ($w) { return [int]($w | Select-Object -First 1) } else { return 0 }
}

function Find-Photo($h, $name) {
  if ($pick.ContainsKey($name)) { return $pick[$name] }
  $main = [regex]::Match($h, '(?s)<main.*?</main>').Value
  $cands = @()
  foreach ($m in [regex]::Matches($main, "--page-hero-image:\s*url\('([^']+)'\)")) { $cands += $m.Groups[1].Value }
  foreach ($m in [regex]::Matches($main, '<img[^>]+src="(images/[^"]+\.(?:webp|jpg|jpeg|png))"')) {
    if ($m.Groups[1].Value -notmatch 'brand/|logo|sprig|chicken|icon') { $cands += $m.Groups[1].Value }
  }
  foreach ($c in $cands) { if ((Get-Width $c) -ge 1000) { return $c } }
  return $null
}

$files = Get-ChildItem $Dir -Filter *.html | Sort-Object { $_.Name -ne 'index.html' }, Name
foreach ($f in $files) {
  $name = $f.Name
  if ($skip -contains $name) { continue }
  $h = [IO.File]::ReadAllText($f.FullName, $utf8)
  if ($h -match 'property="og:image"') { Write-Output "skip  $name (already has share tags)"; continue }
  $photo = Find-Photo $h $name
  $slug = [IO.Path]::GetFileNameWithoutExtension($name)
  $img = if ($photo) { "images/share/$slug.jpg" } else { $default }
  Write-Output ("{0,-48} {1}" -f $name, $(if ($photo) { "$photo ($(Get-Width $photo) px)" } else { 'default image' }))
  if ($DryRun) { continue }

  if ($photo) {
    & $ffmpeg -v error -y -i (Join-Path $Dir $photo) -vf "scale=1200:630:force_original_aspect_ratio=increase,crop=1200:630" -q:v 3 (Join-Path $Dir $img) 2>&1 | Out-Null
  }
  $title = [regex]::Match($h, '<title>([^<]*)</title>').Groups[1].Value
  $desc = [regex]::Match($h, '<meta name="description" content="([^"]*)"').Groups[1].Value
  $url = if ($name -eq 'index.html') { $base } else { "$base$name" }
  $type = if ($name -like 'blog-*' -and $name -ne 'blog.html') { 'article' } else { 'website' }
  $tags = @(
    "<meta property=`"og:type`" content=`"$type`">",
    "<meta property=`"og:site_name`" content=`"Middlebrook Agrihood`">",
    "<meta property=`"og:title`" content=`"$title`">",
    "<meta property=`"og:description`" content=`"$desc`">",
    "<meta property=`"og:url`" content=`"$url`">",
    "<meta property=`"og:image`" content=`"$base$img`">",
    "<meta property=`"og:image:width`" content=`"1200`">",
    "<meta property=`"og:image:height`" content=`"630`">",
    "<meta name=`"twitter:card`" content=`"summary_large_image`">"
  ) -join "`n"
  if ($h -match '<meta name="description"[^>]*>\r?\n') {
    $h = ([regex]'(<meta name="description"[^>]*>\r?\n)').Replace($h, { param($m) $m.Value + $tags + "`n" }, 1)
  } else {
    $h = ([regex]'(</title>\r?\n)').Replace($h, { param($m) $m.Value + $tags + "`n" }, 1)
  }
  [IO.File]::WriteAllText($f.FullName, $h, $utf8)
}
