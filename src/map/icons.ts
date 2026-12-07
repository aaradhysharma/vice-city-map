import { divIcon } from 'leaflet'
import type { Category, FilterId } from '../data/model'

export const CATEGORY_LABEL: Record<Category, string> = {
  blimp: 'Blimp',
  arena: 'Arena',
  stadium: 'Stadium',
  ads: 'Ads',
  art: 'Art',
  beach: 'Beach',
  hotel: 'Hotel',
  event: 'Event',
  cars: 'Cars',
  club: 'Club',
  restaurant: 'Restaurant',
  landmark: 'Landmark',
  shop: 'Shop',
}

export const CATEGORY_COLOR: Record<Category, string> = {
  blimp: '#f5b400',
  arena: '#ff2f86',
  stadium: '#ff5a1f',
  ads: '#00a99a',
  art: '#7a3ff2',
  beach: '#0090e8',
  hotel: '#ff4f9a',
  event: '#5aa000',
  cars: '#2454ff',
  club: '#d10a5c',
  restaurant: '#ff7a18',
  landmark: '#5b2dff',
  shop: '#0d9b8a',
}

export const CATEGORY_ORDER: Category[] = [
  'club',
  'landmark',
  'shop',
  'restaurant',
  'hotel',
  'beach',
  'arena',
  'stadium',
  'art',
  'ads',
  'blimp',
  'event',
  'cars',
]

export function filterAccent(id: FilterId): string {
  switch (id) {
    case 'all':
      return '#f4efe8'
    case 'blimp':
      return CATEGORY_COLOR.blimp
    case 'ads':
      return CATEGORY_COLOR.ads
    case 'arenas':
      return CATEGORY_COLOR.arena
    case 'beach':
      return CATEGORY_COLOR.beach
    case 'events':
      return CATEGORY_COLOR.event
    case 'art':
      return CATEGORY_COLOR.art
    case 'cars':
      return CATEGORY_COLOR.cars
    case 'clubs':
      return CATEGORY_COLOR.club
    case 'landmarks':
      return CATEGORY_COLOR.landmark
    case 'shops':
      return CATEGORY_COLOR.shop
  }
}

export const CATEGORY_EMOJI: Record<Category, string> = {
  blimp: '🎈',
  arena: '🏀',
  stadium: '🏟️',
  ads: '🪧',
  art: '🎨',
  beach: '🏖️',
  hotel: '🏨',
  event: '🎟️',
  cars: '🚗',
  club: '🪩',
  restaurant: '🍽️',
  landmark: '📍',
  shop: '🛍️',
}

export const CATEGORY_ICON: Record<Category, string> = Object.fromEntries(
  Object.entries(CATEGORY_EMOJI).map(([k, v]) => [k, `<span class="vc-emoji" aria-hidden="true">${v}</span>`]),
) as Record<Category, string>

export const FILTER_EMOJI: Record<FilterId, string> = {
  all: '🗺️',
  blimp: '🎈',
  ads: '🪧',
  arenas: '🏟️',
  beach: '🏖️',
  clubs: '🪩',
  landmarks: '📍',
  shops: '🛍️',
  events: '🎟️',
  art: '🎨',
  cars: '🚗',
}

export const CAMERA_SVG =
  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 8h1.5l1.2-2h6.6l1.2 2H18a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2z"/><circle cx="12" cy="13.5" r="3"/></svg>'

export function markerIcon(
  category: Category,
  flags: { selected: boolean; next: boolean; hot: boolean; photoSrc?: string | null },
) {
  const classes = [
    'vc-pin',
    flags.selected ? 'is-selected' : '',
    flags.next ? 'is-next' : '',
    flags.hot ? 'is-hot' : '',
    flags.photoSrc ? 'has-photo' : '',
  ]
    .filter(Boolean)
    .join(' ')

  const head = flags.photoSrc
    ? `<img class="vc-pin-thumb" src="${flags.photoSrc}" alt="" width="38" height="38">`
    : CATEGORY_ICON[category]
  const badge = flags.photoSrc ? `<span class="vc-pin-cam">${CAMERA_SVG}</span>` : ''

  return divIcon({
    className: 'vc-marker-wrap',
    html:
      `<div class="${classes}" style="--cat:${CATEGORY_COLOR[category]}">` +
      '<span class="vc-pin-pulse"></span>' +
      `<span class="vc-pin-head">${head}</span>` +
      badge +
      '<span class="vc-pin-point"></span>' +
      '</div>',
    iconSize: [44, 52],
    iconAnchor: [22, 50],
    tooltipAnchor: [0, -46],
  })
}
