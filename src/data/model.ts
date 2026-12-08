import raw from './locations.json'

export const APP_VERSION = '2.9.4'

export type Category =
  | 'arena'
  | 'stadium'
  | 'art'
  | 'ads'
  | 'beach'
  | 'hotel'
  | 'event'
  | 'blimp'
  | 'cars'
  | 'club'
  | 'restaurant'
  | 'landmark'
  | 'shop'

export interface MapEvent {
  date: string
  title: string
}

export interface Photo {
  src: string
  takenOn: string
  caption: string
  width: number
  height: number
}

/** Small copies live in /photos/thumbs/<size>/ (see scripts/make_thumbs.py): 160 for blips, 480 for strips and grids. */
export function thumbSrc(src: string, size: 160 | 480): string {
  return src.replace('/photos/', `/photos/thumbs/${size}/`)
}

export interface Location {
  id: string
  name: string
  realName: string
  parodyOf: string | null
  category: Category
  lat: number
  lng: number
  address: string
  whats_here: string[]
  events: MapEvent[]
  addedOn: string
  photos?: Photo[]
}

export interface BlimpStop {
  date: string
  venue: string
  event: string
}

interface SourceFile {
  version: string
  updated: string
  theme: string
  disclaimer: string
  locations: Location[]
  blimp_schedule: BlimpStop[]
}

const source = raw as SourceFile

/**
 * Street-address corrections. Names, copy, and events stay as published.
 * - w-south-beach: the file point sat about 400m south of 2201 Collins Ave.
 * - biscayne-banner: nudged onto YVE Hotel at 146 Biscayne Blvd.
 * - pompano-blimp-base: the file point matched the airpark centroid. The
 *   Goodyear hangar is on the west side of the field.
 */
const PIN_FIX: Record<string, { lat: number; lng: number }> = {
  'w-south-beach': { lat: 25.79753, lng: -80.12733 },
  'biscayne-banner': { lat: 25.77607, lng: -80.18825 },
  'pompano-blimp-base': { lat: 26.2486, lng: -80.1195 },
}

for (const id of Object.keys(PIN_FIX)) {
  if (!source.locations.some((location) => location.id === id)) {
    throw new Error(`Pin correction has no location: ${id}`)
  }
}

export const updated = source.updated
export const disclaimer = source.disclaimer

export const locations: Location[] = source.locations.map((location) => {
  const pin = PIN_FIX[location.id]
  return pin ? { ...location, lat: pin.lat, lng: pin.lng } : location
})

export const blimpSchedule: BlimpStop[] = [...source.blimp_schedule].sort((a, b) =>
  a.date.localeCompare(b.date),
)

export type FilterId = 'all' | Category

export function matchesFilter(filter: FilterId, category: Category): boolean {
  return filter === 'all' || filter === category
}

export function hasPhotos(location: Location): boolean {
  return (location.photos?.length ?? 0) > 0
}

export function countFor(filter: FilterId, onlyPhotos = false): number {
  return locations.filter(
    (location) =>
      matchesFilter(filter, location.category) && (!onlyPhotos || hasPhotos(location)),
  ).length
}

export function miamiTodayISO(now = new Date()): string {
  return new Intl.DateTimeFormat('en-CA', {
    timeZone: 'America/New_York',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(now)
}

export function nextFlyover(todayIso: string): BlimpStop | null {
  return blimpSchedule.find((stop) => stop.date >= todayIso) ?? null
}

export function locationForVenue(venue: string): Location | undefined {
  const needle = venue.trim().toLowerCase()
  return locations.find((location) => {
    const candidates = [
      location.name,
      location.realName,
      `${location.realName} / ${location.name}`,
      `${location.name} / ${location.realName}`,
    ]
    return candidates.some((candidate) => candidate.toLowerCase() === needle)
  })
}

export function isScheduledHere(location: Location, stop: BlimpStop | null): boolean {
  if (!stop) return false
  return locationForVenue(stop.venue)?.id === location.id
}

export function formatDay(iso: string): string {
  const [year, month, day] = iso.split('-').map(Number)
  const date = new Date(Date.UTC(year, month - 1, day, 16))
  return new Intl.DateTimeFormat('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
    timeZone: 'America/New_York',
  }).format(date)
}

export function formatUpdated(iso: string): string {
  const [year, month, day] = iso.split('-').map(Number)
  const date = new Date(Date.UTC(year, month - 1, day, 16))
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    timeZone: 'America/New_York',
  }).format(date)
}

export function splitEvents(events: MapEvent[], todayIso: string) {
  const sorted = [...events].sort((a, b) => a.date.localeCompare(b.date))
  return {
    upcoming: sorted.filter((event) => event.date >= todayIso),
    earlier: sorted.filter((event) => event.date < todayIso),
  }
}

export const timelineDays: string[] = [...new Set(locations.map((l) => l.addedOn))].sort()
export const latestDay = timelineDays[timelineDays.length - 1]

export function addedOnDay(day: string, pool: Location[] = locations): number {
  return pool.filter((l) => l.addedOn === day).length
}

export function asOf<T extends { addedOn: string }>(items: T[], day: string): T[] {
  return items.filter((item) => item.addedOn <= day)
}

export function formatShortDay(iso: string): string {
  const [year, month, day] = iso.split('-').map(Number)
  return new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric', timeZone: 'UTC' }).format(
    new Date(Date.UTC(year, month - 1, day, 12)),
  )
}

export interface GalleryPhoto extends Photo {
  locationId: string
  place: string
  realPlace: string
}

/** Every photo on the map, newest first (stable within a day). */
export const allPhotos: GalleryPhoto[] = locations
  .flatMap((location) =>
    (location.photos ?? []).map((photo) => ({
      ...photo,
      locationId: location.id,
      place: location.name,
      realPlace: location.realName,
    })),
  )
  .sort((a, b) => (a.takenOn < b.takenOn ? 1 : a.takenOn > b.takenOn ? -1 : 0))

export type StatusTone = 'live' | 'soon' | 'past' | 'spotted'

/** Chip shown on the info card. Derived from the pin's dated events; pins are never removed. */
export function statusFor(location: Location, todayIso: string): { label: string; tone: StatusTone } {
  const { upcoming, earlier } = splitEvents(location.events, todayIso)
  if (upcoming.length > 0) {
    const first = upcoming[0]
    return first.date === todayIso
      ? { label: 'Event today', tone: 'live' }
      : { label: `Upcoming · ${formatShortDay(first.date)}`, tone: 'soon' }
  }
  if (earlier.length > 0) return { label: 'Past event', tone: 'past' }
  return { label: `Spotted ${formatShortDay(location.addedOn)}`, tone: 'spotted' }
}
