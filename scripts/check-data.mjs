import { existsSync, readFileSync } from 'node:fs'

const read = (path) => readFileSync(new URL(path, import.meta.url), 'utf8')
const data = JSON.parse(read('../src/data/locations.json'))
const pkg = JSON.parse(read('../package.json'))
const model = read('../src/data/model.ts')
const panel = read('../src/components/Panel.tsx')

let failed = false
const fail = (message) => {
  console.error(message)
  failed = true
}

const locations = data.locations
const CATEGORIES = new Set([
  'arena', 'stadium', 'art', 'ads', 'beach', 'hotel', 'event', 'blimp', 'cars', 'club', 'restaurant', 'landmark', 'shop',
])
const ISO = /^\d{4}-\d{2}-\d{2}$/

if (!Array.isArray(locations)) fail('locations missing')
if (!Array.isArray(data.blimp_schedule)) fail('blimp_schedule missing')
console.log(`locations: ${locations?.length ?? 0}`)
console.log(`blimp_schedule: ${data.blimp_schedule?.length ?? 0}`)
console.log(`version: ${pkg.version}`)

if (data.version !== pkg.version) fail(`locations.json version ${data.version} != package ${pkg.version}`)
if (!model.includes(`export const APP_VERSION = '${pkg.version}'`)) fail('APP_VERSION drift')
if (!panel.includes('Mark 3')) fail('Mark 3 label missing')
if (panel.includes('colophon') || panel.includes('Marketing')) {
  fail('panel footer should stay removed (v2.8.1)')
}

// Pins are never removed. Every id that has ever shipped must still be present.
const NEVER_REMOVE = ['kaseya-center', 'nine1nine', 'club-space', 'clevelander', 'clevelander-launch-party', 'sweat-annex-gta-album-popup']
for (const id of NEVER_REMOVE) {
  if (!locations.some((loc) => loc.id === id)) fail(`pin removed: ${id}`)
}
if (locations.length < 57) fail(`pin count dropped below 57: ${locations.length}`)

const ids = new Set()
let photoCount = 0
for (const loc of locations) {
  for (const key of ['id', 'name', 'realName', 'category', 'lat', 'lng', 'address', 'whats_here', 'events']) {
    if (loc[key] === undefined || loc[key] === null || loc[key] === '') fail(`${loc.id ?? '?'} missing ${key}`)
  }
  if (!ISO.test(loc.addedOn ?? '')) fail(`${loc.id} bad addedOn`)
  if (!('parodyOf' in loc)) fail(`${loc.id} missing parodyOf`)
  if (loc.parodyOf !== null && typeof loc.parodyOf !== 'string') fail(`${loc.id} bad parodyOf`)
  if (ids.has(loc.id)) fail(`duplicate id ${loc.id}`)
  ids.add(loc.id)
  if (!CATEGORIES.has(loc.category)) fail(`unknown category on ${loc.id}: ${loc.category}`)
  if (typeof loc.lat !== 'number' || typeof loc.lng !== 'number') fail(`bad coords ${loc.id}`)
  if (loc.lat < 24 || loc.lat > 28 || loc.lng > -79 || loc.lng < -82) {
    fail(`coord out of South Florida range: ${loc.id}`)
  }
  if (!Array.isArray(loc.whats_here) || loc.whats_here.length === 0) fail(`whats_here empty: ${loc.id}`)
  for (const event of loc.events) {
    if (!ISO.test(event.date) || !event.title) fail(`bad event on ${loc.id}`)
  }
  for (const photo of loc.photos ?? []) {
    photoCount += 1
    if (!/^\/photos\/[a-z0-9-]+\.(webp|jpg)$/.test(photo.src ?? '')) fail(`bad photo src on ${loc.id}: ${photo.src}`)
    else if (!existsSync(new URL(`../public${photo.src}`, import.meta.url))) fail(`photo file missing: ${photo.src}`)
    for (const size of [160, 480]) {
      if (!existsSync(new URL(`../public${photo.src.replace('/photos/', `/photos/thumbs/${size}/`)}`, import.meta.url))) {
        fail(`thumbnail ${size} missing for ${photo.src} (run: python3 scripts/make_thumbs.py)`)
      }
    }
    if (existsSync(new URL(`../public${photo.src}`, import.meta.url))) {
      const head = readFileSync(new URL(`../public${photo.src}`, import.meta.url))
      if (head.includes('EXIF') || head.includes('XMP ')) fail(`photo carries metadata: ${photo.src}`)
    }
    if ('takenOn' in photo) fail(`photo-taken date must not be published (v2.9.5): ${photo.src}`)
    if (!photo.caption) fail(`photo caption missing on ${loc.id}`)
    if (!(photo.width > 0 && photo.height > 0)) fail(`photo size missing on ${loc.id}`)
    // GPS / coordinates must never ride along in public copy.
    if (/\d{2}\.\d{4,}/.test(photo.caption)) fail(`coordinates in photo caption on ${loc.id}`)
  }
}
console.log(`photos: ${photoCount}`)

const nine = locations.find((loc) => loc.id === 'nine1nine')
if (!nine || nine.name !== 'NINE1NINE' || nine.realName !== 'E11EVEN') fail('NINE1NINE parody mapping missing')
if (!nine?.parodyOf?.includes('E11EVEN') || !nine.parodyOf.includes('NINE1NINE')) fail('NINE1NINE parodyOf line missing')

function venueMatches(loc, venue) {
  const needle = venue.trim().toLowerCase()
  return [loc.name, loc.realName, `${loc.realName} / ${loc.name}`, `${loc.name} / ${loc.realName}`].some(
    (candidate) => candidate.toLowerCase() === needle,
  )
}

for (const row of data.blimp_schedule) {
  if (!ISO.test(row.date) || !row.venue || !row.event) fail(`bad schedule row ${JSON.stringify(row)}`)
  const venue = locations.find((loc) => venueMatches(loc, row.venue))
  if (!venue) fail(`schedule venue is not a location: ${row.venue}`)
  else if (!venue.events.some((event) => event.date === row.date)) {
    fail(`schedule date missing from ${row.venue} events: ${row.date}`)
  }
}

const app = read('../src/App.tsx')
if (!app.includes('My photos') || !app.includes('photoMode')) fail('Photo mode toggle missing from App')
if (!app.includes('AllPhotosButton') || !app.includes('AllPhotosGallery')) fail('All photos gallery missing from App')
const icons = read('../src/map/icons.ts')
if (!icons.includes('CAMERA_SVG') || !icons.includes('photoSrc')) fail('Photo-mode marker extras missing')
if (!icons.includes('CATEGORY_GLYPH')) fail('Blip glyphs missing')
for (const category of CATEGORIES) {
  if (!new RegExp(`\\b${category}:\\s*\\n?\\s*SVG_OPEN`).test(icons)) fail(`no blip glyph for category ${category}`)
}
if (!read('../src/components/Legend.tsx').includes('aria-pressed')) fail('Legend filter missing')

const photosPins = locations.filter((loc) => Array.isArray(loc.photos) && loc.photos.length > 0)
if (photosPins.length < 17) fail(`expected at least 17 pins with photos, found ${photosPins.length}`)

// Photo mode must never move existing pins.
const frozen = {
  'gta-vi-festival-mana': [25.8015, -80.2058],
  'kaseya-center': [25.7814, -80.1881],
  'kaseya-lot-billboards': [25.7826, -80.1877],
  'shoreline-wheel': [25.7753, -80.186],
}
for (const [id, [lat, lng]] of Object.entries(frozen)) {
  const loc = locations.find((item) => item.id === id)
  if (!loc || loc.lat !== lat || loc.lng !== lng) fail(`pin coordinates changed: ${id}`)
}

if (failed) {
  console.error('FAILED')
  process.exit(1)
}
console.log(`OK — ${locations.length} locations, ${photoCount} photos, ${photosPins.length} photo pins`)
