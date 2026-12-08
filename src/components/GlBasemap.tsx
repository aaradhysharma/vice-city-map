import { useEffect, useRef } from 'react'
import L from 'leaflet'
import { setWorkerUrl } from 'maplibre-gl'
import workerUrl from 'maplibre-gl/dist/maplibre-gl-worker.mjs?url'
import '@maplibre/maplibre-gl-leaflet'
import { useMap } from 'react-leaflet'
import { gtaStyle, type MapMode } from '../map/gtaStyle'

setWorkerUrl(new URL(workerUrl, window.location.href).href)

interface GatedLayer {
  _map: L.Map | null
  _zooming: boolean
  _origin: L.Point | null
  _update: (e?: unknown) => void
  _pinchZoom: (e?: unknown) => void
  _glMap: { jumpTo: (o: unknown) => void; once: (e: string, f: () => void) => void; _actualCanvas: HTMLElement }
  getSize: () => L.Point
  _throttledUpdate: (e?: unknown) => void
  options: { padding: number; updateInterval: number }
}

const PINCH_MS = 90

/**
 * maplibre-gl-leaflet redraws the whole vector map on every Leaflet "move" event, i.e. every
 * touchmove while panning. The canvas already travels with the map pane, so we only need a redraw
 * once the view has slid most of the way through the extra margin that was drawn around the screen.
 */
function gateRedraws(layer: L.MaplibreGL) {
  const g = layer as unknown as GatedLayer
  const draw = g._update
  g._update = function (this: GatedLayer, e) {
    draw.call(this, e)
    if (!this._zooming && this._map) this._origin = this._map.containerPointToLayerPoint([0, 0])
  }
  const gated = function (this: GatedLayer, e?: unknown) {
    if (this._map && !this._zooming && this._origin) {
      const now = this._map.containerPointToLayerPoint([0, 0])
      const size = this._map.getSize()
      const reach = this.options.padding * 0.7
      if (
        Math.abs(now.x - this._origin.x) < size.x * reach &&
        Math.abs(now.y - this._origin.y) < size.y * reach
      ) {
        return
      }
    }
    this._update(e)
  }
  g._throttledUpdate = L.Util.throttle(gated, g.options.updateInterval, g)

  // Pinch: the stock layer jumps the vector map on every zoom event (every touchmove). Redraw about
  // every PINCH_MS instead and, in between, scale the last drawn canvas so it stays under the markers.
  const drawPinch = g._pinchZoom
  let lastDraw = 0
  let drawnCenter: L.LatLng | null = null
  let drawnZoom = 0
  g._pinchZoom = function (this: GatedLayer, e) {
    const map = this._map
    if (!map) return
    const now = performance.now()
    const canvas = this._glMap._actualCanvas
    if (!drawnCenter || now - lastDraw >= PINCH_MS) {
      lastDraw = now
      drawPinch.call(this, e)
      drawnCenter = map.getCenter()
      drawnZoom = map.getZoom()
      this._glMap.once('render', () => L.DomUtil.setTransform(canvas, null as unknown as L.Point, 1))
      return
    }
    const scale = map.getZoomScale(map.getZoom(), drawnZoom)
    const shift = map.project(drawnCenter).subtract(map.project(map.getCenter()))
    const size = this.getSize()
    L.DomUtil.setTransform(canvas, shift.add(size.multiplyBy((1 - scale) / 2)), scale)
  }
  const start = (g as unknown as { _zoomStart: (e?: unknown) => void })._zoomStart
  ;(g as unknown as { _zoomStart: (e?: unknown) => void })._zoomStart = function (e) {
    drawnCenter = null
    start.call(g, e)
  }
}

/** Vector basemap (OpenFreeMap tiles, our own GTA-palette style) drawn under the Leaflet markers. */
export function GlBasemap({ mode, onReady }: { mode: MapMode; onReady: () => void }) {
  const map = useMap()
  const layerRef = useRef<L.MaplibreGL | null>(null)
  const modeRef = useRef(mode)

  useEffect(() => {
    const phone = window.matchMedia('(max-width: 860px), (pointer: coarse)').matches
    const layer = L.maplibreGL({
      style: gtaStyle(modeRef.current),
      attributionControl: false,
      // Phones: a lower pixel ratio and a wider drawn margin. Panning slides the already drawn canvas,
      // and the vector map is only redrawn once the pan nears the edge of that margin.
      pixelRatio: Math.min(window.devicePixelRatio || 1, phone ? 1.5 : 2),
      padding: phone ? 0.25 : 0.1,
      fadeDuration: 0,
      renderWorldCopies: false,
    } as L.LeafletMaplibreGLOptions & { padding: number })
    gateRedraws(layer)
    layer.addTo(map)
    layerRef.current = layer
    const gl = layer.getMaplibreMap()
    gl.once('load', onReady)
    const redraw = () => (layer as unknown as GatedLayer)._update()
    map.on('moveend', redraw)
    return () => {
      map.off('moveend', redraw)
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
