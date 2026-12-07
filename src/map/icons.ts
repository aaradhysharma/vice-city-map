import { divIcon } from 'leaflet'
import type { Category } from '../data/model'

export const CATEGORY_LABEL: Record<Category, string> = {
  blimp: 'Blimp',
  arena: 'Arena',
  stadium: 'Stadium',
  ads: 'Billboards & ads',
  art: 'Art & murals',
  beach: 'Beach',
  hotel: 'Hotel',
  event: 'Event',
  cars: 'Cars',
  club: 'Club',
  restaurant: 'Food & drink',
  landmark: 'Landmark',
  shop: 'Shop',
}

/** One glyph colour per category. Blips are white game-style tiles, so these stay deep enough to read on white. */
export const CATEGORY_COLOR: Record<Category, string> = {
  blimp: '#d98a00',
  arena: '#e0226f',
  stadium: '#e8480f',
  ads: '#008f84',
  art: '#7a3ff2',
  beach: '#0078c8',
  hotel: '#e83e8c',
  event: '#3f8a00',
  cars: '#2454ff',
  club: '#c2074f',
  restaurant: '#e86a08',
  landmark: '#5b2dff',
  shop: '#0b8576',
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

const SVG_OPEN =
  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'

/** Plain white-on-colour glyphs, one per category, readable at 14px. */
export const CATEGORY_GLYPH: Record<Category, string> = {
  arena:
    SVG_OPEN +
    '<circle cx="12" cy="12" r="8.5"/><path d="M3.5 12h17M12 3.5v17M6 6c3 3 3 9 0 12M18 6c-3 3-3 9 0 12"/></svg>',
  stadium:
    SVG_OPEN + '<ellipse cx="12" cy="12" rx="9.5" ry="6.5"/><ellipse cx="12" cy="12" rx="4.5" ry="2.6"/></svg>',
  art:
    SVG_OPEN +
    '<path d="M12 3.5c-5 0-8.5 3.4-8.5 8 0 4.5 3.6 8 8 8 1.5 0 2-1 1.4-2-.7-1.2 0-2.5 1.5-2.5H18c1.6 0 2.5-1 2.5-2.6C20.5 6.7 16.8 3.5 12 3.5z"/><circle cx="8" cy="11" r="1" fill="currentColor"/><circle cx="11.5" cy="7.5" r="1" fill="currentColor"/><circle cx="16" cy="9" r="1" fill="currentColor"/></svg>',
  ads:
    SVG_OPEN + '<rect x="3" y="4" width="18" height="10" rx="1.5"/><path d="M8 14v6M16 14v6M7 9h10"/></svg>',
  beach: SVG_OPEN + '<path d="M3.5 12a8.5 8.5 0 0 1 17 0z"/><path d="M12 12v7.5a1.8 1.8 0 0 1-3.6 0"/></svg>',
  hotel:
    SVG_OPEN +
    '<path d="M3 18V6M3 14h18v4M21 14v-2.5A2.5 2.5 0 0 0 18.5 9H11v5"/><circle cx="7" cy="11" r="1.6"/></svg>',
  event:
    SVG_OPEN +
    '<path d="M3.5 8.5A1.5 1.5 0 0 1 5 7h14a1.5 1.5 0 0 1 1.5 1.5V10a2 2 0 0 0 0 4v1.5A1.5 1.5 0 0 1 19 17H5a1.5 1.5 0 0 1-1.5-1.5V14a2 2 0 0 0 0-4z"/><path d="M14 8v8" stroke-dasharray="2 2"/></svg>',
  blimp:
    SVG_OPEN +
    '<ellipse cx="11" cy="10" rx="8" ry="4.5"/><path d="M16 6l3.5-2.5M16 14l3.5 2.5"/><rect x="8" y="15" width="6" height="3" rx="1"/></svg>',
  cars:
    SVG_OPEN +
    '<path d="M4 15l1.5-5A2 2 0 0 1 7.4 8.5h9.2a2 2 0 0 1 1.9 1.5L20 15v3h-2.5M4 15v3h2.5M4 15h16"/><circle cx="8" cy="17.5" r="1.6"/><circle cx="16" cy="17.5" r="1.6"/></svg>',
  club:
    SVG_OPEN +
    '<path d="M9 18V6l10-2v12"/><circle cx="6.5" cy="18" r="2.5" fill="currentColor"/><circle cx="16.5" cy="16" r="2.5" fill="currentColor"/></svg>',
  restaurant:
    SVG_OPEN + '<path d="M6 3v6a2 2 0 0 0 4 0V3M8 3v18M17 21V3c-2.5 1.5-3.5 4.5-3.5 8H17"/></svg>',
  landmark: SVG_OPEN + '<path d="M6 21V4M6 5h11l-2.5 4 2.5 4H6"/></svg>',
  shop: SVG_OPEN + '<path d="M5 8h14l-1 12H6z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/></svg>',
}

/** Kept for the "all" legend row and detail kicker: a coloured disc with the glyph. */
export function blipHtml(category: Category): string {
  return `<span class="blip-chip" style="--cat:${CATEGORY_COLOR[category]}">${CATEGORY_GLYPH[category]}</span>`
}

export const CAMERA_SVG =
  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 8h1.5l1.2-2h6.6l1.2 2H18a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2z"/><circle cx="12" cy="13.5" r="3"/></svg>'

export function markerIcon(
  category: Category,
  flags: {
    selected: boolean
    next: boolean
    hot: boolean
    hasPhotos: boolean
    photoSrc?: string | null
  },
) {
  const classes = [
    'vc-blip',
    flags.selected ? 'is-selected' : '',
    flags.next ? 'is-next' : '',
    flags.hot ? 'is-hot' : '',
    flags.photoSrc ? 'has-photo' : '',
  ]
    .filter(Boolean)
    .join(' ')

  const face = flags.photoSrc
    ? `<img class="vc-blip-thumb" src="${flags.photoSrc}" alt="" width="30" height="30">`
    : CATEGORY_GLYPH[category]
  const badge = flags.hasPhotos ? `<span class="vc-blip-cam">${CAMERA_SVG}</span>` : ''
  const waypoint = flags.selected ? '<span class="vc-blip-wp"></span>' : ''

  return divIcon({
    className: 'vc-marker-wrap',
    html:
      `<div class="${classes}" style="--cat:${CATEGORY_COLOR[category]}">` +
      '<span class="vc-blip-ring"></span>' +
      `<span class="vc-blip-dot">${face}</span>` +
      badge +
      waypoint +
      '</div>',
    iconSize: [34, 42],
    iconAnchor: [17, 38],
    tooltipAnchor: [0, -38],
  })
}
