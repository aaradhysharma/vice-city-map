import { useEffect, useRef } from 'react'
import L from 'leaflet'
import { setWorkerUrl } from 'maplibre-gl'
import workerUrl from 'maplibre-gl/dist/maplibre-gl-worker.mjs?url'
import '@maplibre/maplibre-gl-leaflet'
import { useMap } from 'react-leaflet'
import { MAP_ATTRIBUTION, gtaStyle, type MapMode } from '../map/gtaStyle'

setWorkerUrl(new URL(workerUrl, window.location.href).href)

/** Vector basemap (OpenFreeMap tiles, our own GTA-palette style) drawn under the Leaflet markers. */
export function GlBasemap({ mode, onReady }: { mode: MapMode; onReady: () => void }) {
  const map = useMap()
  const layerRef = useRef<L.MaplibreGL | null>(null)
  const modeRef = useRef(mode)

  useEffect(() => {
    const layer = L.maplibreGL({
      style: gtaStyle(modeRef.current),
      attributionControl: false,
      pixelRatio: Math.min(window.devicePixelRatio || 1, 2),
      fadeDuration: 0,
    })
    layer.addTo(map)
    layerRef.current = layer
    const gl = layer.getMaplibreMap()
    gl.once('load', onReady)
    map.attributionControl.addAttribution(MAP_ATTRIBUTION)
    if (window.matchMedia('(max-width: 860px)').matches) map.attributionControl.setPrefix(false)
    return () => {
      map.attributionControl.removeAttribution(MAP_ATTRIBUTION)
      map.removeLayer(layer)
      layerRef.current = null
    }
  }, [map, onReady])

  useEffect(() => {
    if (modeRef.current === mode) return
    modeRef.current = mode
    layerRef.current?.getMaplibreMap().setStyle(gtaStyle(mode))
  }, [mode])

  return null
}
