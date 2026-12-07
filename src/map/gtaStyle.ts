import type { LayerSpecification, StyleSpecification } from 'maplibre-gl'

export type MapMode = 'day' | 'night'

/**
 * Basemap palette modelled on the GTA-series pause-map look: flat grey-lilac ground,
 * cyan water, green parks, steel-blue buildings, pale lilac streets and cream interstates.
 * Day values follow public colour measurements of the in-game map; night values were
 * sampled from a published map screenshot. Beach, rail, runway and label colours are our own picks.
 */
export const PALETTE = {
  day: {
    ground: '#AAB4BC',
    landuse: '#A4AEB8',
    park: '#6CA48C',
    sand: '#D9D4DE',
    water: '#38ACCC',
    waterBank: '#0088A8',
    waterway: '#38ACCC',
    street: '#CECFD8',
    streetSmall: '#C6C8D3',
    secondary: '#D8D9E2',
    primary: '#E3E2E8',
    motorway: '#EFE6C8',
    motorwayCase: '#B7B29C',
    rail: '#8E95AA',
    runway: '#C3C5D1',
    buildingLow: '#96AAC4',
    buildingHigh: '#7A94BA',
    label: '#4B5468',
    labelHalo: 'rgba(170,180,188,0.92)',
    waterLabel: '#05688C',
  },
  night: {
    ground: '#101433',
    landuse: '#141838',
    park: '#0B4A46',
    sand: '#2A2D52',
    water: '#2E3170',
    waterBank: '#4A4F9C',
    waterway: '#2E3170',
    street: '#484A82',
    streetSmall: '#3E4076',
    secondary: '#585A92',
    primary: '#686C83',
    motorway: '#8A8DA6',
    motorwayCase: '#26284E',
    rail: '#5A5E84',
    runway: '#3A3D6A',
    buildingLow: '#404C78',
    buildingHigh: '#4B5A88',
    label: '#A9B0CE',
    labelHalo: '#101433',
    waterLabel: '#8F95DA',
  },
} as const

export const MAP_ATTRIBUTION =
  '<a href="https://openfreemap.org" target="_blank" rel="noreferrer">OpenFreeMap</a> © <a href="https://www.openmaptiles.org/" target="_blank" rel="noreferrer">OpenMapTiles</a> Data from <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noreferrer">OpenStreetMap</a>'

const isClass = (...classes: string[]) => ['in', ['get', 'class'], ['literal', classes]] as never
const notTunnel = ['!=', ['get', 'brunnel'], 'tunnel'] as never
const width = (stops: [number, number][]) =>
  ['interpolate', ['exponential', 1.4], ['zoom'], ...stops.flat()] as never
const labelName = ['coalesce', ['get', 'name:en'], ['get', 'name']] as never

export function gtaStyle(mode: MapMode): StyleSpecification {
  const c = PALETTE[mode]
  const src = 'openmaptiles'
  const roadLayer = (
    id: string,
    classes: string[],
    color: string,
    stops: [number, number][],
    minzoom = 0,
    extra: Partial<LayerSpecification> = {},
  ): LayerSpecification =>
    ({
      id,
      type: 'line',
      source: src,
      'source-layer': 'transportation',
      minzoom,
      filter: ['all', isClass(...classes), notTunnel],
      layout: { 'line-cap': 'round', 'line-join': 'round' },
      paint: { 'line-color': color, 'line-width': width(stops) },
      ...extra,
    }) as LayerSpecification

  const label = (
    id: string,
    layer: string,
    filter: unknown,
    size: [number, number][],
    minzoom: number,
    color: string,
    extra: Record<string, unknown> = {},
  ): LayerSpecification =>
    ({
      id,
      type: 'symbol',
      source: src,
      'source-layer': layer,
      minzoom,
      filter,
      layout: {
        'text-field': labelName,
        'text-font': ['Noto Sans Bold'],
        'text-size': ['interpolate', ['linear'], ['zoom'], ...size.flat()],
        'text-transform': 'uppercase',
        'text-letter-spacing': 0.08,
        'text-max-width': 8,
        ...extra,
      },
      paint: { 'text-color': color, 'text-halo-color': c.labelHalo, 'text-halo-width': 1.4 },
    }) as unknown as LayerSpecification

  return {
    version: 8,
    name: `vice-city-irl-${mode}`,
    glyphs: 'https://tiles.openfreemap.org/fonts/{fontstack}/{range}.pbf',
    sources: {
      [src]: { type: 'vector', url: 'https://tiles.openfreemap.org/planet', maxzoom: 14 },
    },
    layers: [
      { id: 'ground', type: 'background', paint: { 'background-color': c.ground } },
      {
        id: 'landuse',
        type: 'fill',
        source: src,
        'source-layer': 'landuse',
        filter: isClass('residential', 'suburb', 'neighbourhood', 'commercial', 'industrial', 'retail'),
        paint: { 'fill-color': c.landuse },
      },
      {
        id: 'landcover-green',
        type: 'fill',
        source: src,
        'source-layer': 'landcover',
        minzoom: 11,
        filter: isClass('grass', 'wood'),
        paint: { 'fill-color': c.park, 'fill-opacity': 0.85 },
      },
      {
        id: 'park',
        type: 'fill',
        source: src,
        'source-layer': 'park',
        paint: { 'fill-color': c.park },
      },
      {
        id: 'landuse-green',
        type: 'fill',
        source: src,
        'source-layer': 'landuse',
        filter: isClass('cemetery', 'pitch', 'playground', 'stadium', 'track', 'zoo'),
        paint: { 'fill-color': c.park, 'fill-opacity': 0.7 },
      },
      {
        id: 'water',
        type: 'fill',
        source: src,
        'source-layer': 'water',
        paint: { 'fill-color': c.water },
      },
      {
        id: 'landcover-sand',
        type: 'fill',
        source: src,
        'source-layer': 'landcover',
        filter: isClass('sand'),
        paint: { 'fill-color': c.sand },
      },
      {
        id: 'water-bank',
        type: 'line',
        source: src,
        'source-layer': 'water',
        paint: {
          'line-color': c.waterBank,
          'line-width': ['interpolate', ['linear'], ['zoom'], 8, 0.8, 14, 2.4],
          'line-opacity': 0.8,
        },
      },
      {
        id: 'waterway',
        type: 'line',
        source: src,
        'source-layer': 'waterway',
        minzoom: 9,
        paint: { 'line-color': c.waterway, 'line-width': width([[9, 0.5], [14, 2], [18, 8]]) },
      },
      {
        id: 'aeroway-fill',
        type: 'fill',
        source: src,
        'source-layer': 'aeroway',
        minzoom: 10,
        filter: ['==', ['geometry-type'], 'Polygon'] as never,
        paint: { 'fill-color': c.runway, 'fill-opacity': 0.8 },
      },
      {
        id: 'aeroway-runway',
        type: 'line',
        source: src,
        'source-layer': 'aeroway',
        minzoom: 10,
        filter: ['==', ['get', 'class'], 'runway'] as never,
        paint: { 'line-color': c.runway, 'line-width': width([[10, 1.5], [14, 6], [18, 30]]) },
      },
      roadLayer('rail', ['rail', 'transit'], c.rail, [[11, 0.5], [16, 1.6]], 11),
      roadLayer('road-minor', ['minor', 'service', 'track', 'busway'], c.streetSmall, [[12, 0.4], [14, 1.4], [16, 3.4], [18, 8]], 12),
      roadLayer('road-street', ['tertiary', 'secondary'], c.secondary, [[9, 0.5], [12, 1.4], [14, 3.2], [16, 7], [18, 14]], 9),
      roadLayer('road-primary', ['primary', 'trunk'], c.primary, [[8, 0.7], [12, 2.4], [14, 4.6], [16, 10], [18, 18]], 8),
      roadLayer('road-motorway-case', ['motorway'], c.motorwayCase, [[7, 1.4], [12, 4.2], [14, 7], [16, 13], [18, 22]], 7),
      roadLayer('road-motorway', ['motorway'], c.motorway, [[7, 0.9], [12, 3], [14, 5.4], [16, 10.5], [18, 18]], 7),
      {
        id: 'building',
        type: 'fill',
        source: src,
        'source-layer': 'building',
        minzoom: 13,
        paint: {
          'fill-color': [
            'case',
            ['>', ['coalesce', ['get', 'render_height'], 0], 18],
            c.buildingHigh,
            c.buildingLow,
          ],
          'fill-opacity': ['interpolate', ['linear'], ['zoom'], 13, 0, 14, 1],
        },
      },
      label('label-water', 'water_name', ['==', ['geometry-type'], 'Point'], [[8, 10], [14, 14]], 8, c.waterLabel, {
        'text-font': ['Noto Sans Italic'],
        'text-transform': 'none',
      }),
      label(
        'road-name',
        'transportation_name',
        ['in', ['get', 'class'], ['literal', ['motorway', 'trunk', 'primary', 'secondary']]],
        [[13, 9], [18, 12]],
        13,
        c.label,
        { 'symbol-placement': 'line', 'text-font': ['Noto Sans Regular'], 'text-transform': 'none', 'text-letter-spacing': 0 },
      ),
      label('label-neighbourhood', 'place', ['in', ['get', 'class'], ['literal', ['suburb', 'neighbourhood', 'quarter']]], [[12, 9], [16, 12]], 13, c.label),
      label('label-town', 'place', ['in', ['get', 'class'], ['literal', ['village', 'town', 'island']]], [[8, 10], [14, 14]], 9, c.label),
      label('label-city', 'place', ['==', ['get', 'class'], 'city'], [[6, 11], [12, 18]], 6, c.label, { 'text-letter-spacing': 0.12 }),
      label('airport', 'aerodrome_label', ['has', 'iata'], [[10, 9], [14, 11]], 10, c.label),
    ] as LayerSpecification[],
  }
}
