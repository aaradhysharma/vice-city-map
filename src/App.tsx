import { useCallback, useEffect, useMemo, useState } from 'react'
import { MapCanvas } from './components/MapCanvas'
import { MapCredit } from "./components/MapCredit"
import { Panel } from './components/Panel'
import { DaySlider } from './components/DaySlider'
import { Brand } from './components/Brand'
import { Legend } from './components/Legend'
import { AllPhotosButton, AllPhotosGallery } from './components/AllPhotos'
import type { Snap } from './components/useSheetDrag'
import type { MapMode } from './map/gtaStyle'
import {
  hasPhotos,
  locationForVenue,
  locations,
  matchesFilter,
  miamiTodayISO,
  nextFlyover,
  asOf,
  latestDay,
  type FilterId,
} from './data/model'
import { CAMERA_SVG } from './map/icons'

export function App() {
  const [filter, setFilter] = useState<FilterId>('all')
  const [photoMode, setPhotoMode] = useState(true)
  const [legendOpen, setLegendOpen] = useState(false)
  const [galleryOpen, setGalleryOpen] = useState(false)
  const [mode, setMode] = useState<MapMode>(() => {
    try {
      return localStorage.getItem('vcm.mode') === 'night' ? 'night' : 'day'
    } catch {
      return 'day'
    }
  })
  const chooseMode = (next: MapMode) => {
    setMode(next)
    try {
      localStorage.setItem('vcm.mode', next)
    } catch {
      /* private mode */
    }
  }
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const [hoverId, setHoverId] = useState<string | null>(null)
  const [snap, setSnap] = useState<Snap>('peek')
  const expanded = snap !== 'peek'
  const [day, setDay] = useState(latestDay)
  const [fitTick, setFitTick] = useState(0)
  const today = useMemo(() => miamiTodayISO(), [])
  const next = useMemo(() => nextFlyover(today), [today])
  const universe = useMemo(
    () => (photoMode ? locations.filter(hasPhotos) : locations),
    [photoMode],
  )
  const visible = useMemo(
    () => asOf(universe, day).filter((location) => matchesFilter(filter, location.category)),
    [filter, day, universe],
  )
  const selected = visible.find((location) => location.id === selectedId) ?? null
  const nextVenueId = next ? (locationForVenue(next.venue)?.id ?? null) : null

  const selectLocation = useCallback((id: string) => {
    const location = locations.find((item) => item.id === id)
    if (!location) return
    if (!hasPhotos(location)) setPhotoMode(false)
    setFilter((current) =>
      current !== 'all' && !matchesFilter(current, location.category) ? 'all' : current,
    )
    setSelectedId(id)
    setSnap((current) => (current === 'peek' ? 'half' : current))
  }, [])

  const chooseFilter = useCallback((nextFilter: FilterId) => {
    setFilter(nextFilter)
    if (window.innerWidth <= 860) setLegendOpen(false)
    setSelectedId((current) => {
      if (!current) return null
      const location = locations.find((item) => item.id === current)
      if (!location || !matchesFilter(nextFilter, location.category)) return null
      return current
    })
  }, [])

  const togglePhotoMode = useCallback(() => {
    setPhotoMode((on) => {
      const nextOn = !on
      if (nextOn) {
        setSelectedId((current) => {
          if (!current) return null
          const location = locations.find((item) => item.id === current)
          return location && hasPhotos(location) ? current : null
        })
      }
      return nextOn
    })
  }, [])

  const showAll = useCallback(() => {
    setFilter('all')
    setPhotoMode(false)
    setLegendOpen(false)
    setSelectedId(null)
    setHoverId(null)
    setSnap('peek')
    setFitTick((tick) => tick + 1)
  }, [])

  const clearSelection = useCallback(() => setSelectedId(null), [])

  const openGallery = useCallback(() => {
    window.history.pushState({ vcg: 'grid' }, '')
    setLegendOpen(false)
    setGalleryOpen(true)
  }, [])

  const closeGallery = useCallback(() => {
    if (window.history.state?.vcg) window.history.back()
    else setGalleryOpen(false)
  }, [])

  const showPhotoOnMap = useCallback(
    (id: string) => {
      const depth = window.history.state?.vcg === 'viewer' ? 2 : window.history.state?.vcg ? 1 : 0
      setDay(latestDay)
      selectLocation(id)
      setGalleryOpen(false)
      if (depth) window.history.go(-depth)
    },
    [selectLocation],
  )

  useEffect(() => {
    const onPop = () => {
      if (!window.history.state?.vcg) setGalleryOpen(false)
    }
    window.addEventListener('popstate', onPop)
    return () => window.removeEventListener('popstate', onPop)
  }, [])

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedId(null)
        setLegendOpen(false)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const live = selected
    ? `${selected.name}. ${selected.realName}. ${selected.address}.`
    : photoMode
      ? `${visible.length} stops with photos shown.`
      : `${visible.length} stops shown.`

  return (
    <div className={mode === 'night' ? 'app is-night' : 'app'}>
      <p className="sr-only" aria-live="polite">
        {live}
      </p>
      <div className={expanded ? "map-shell is-sheet-open" : "map-shell"}>
        <MapCanvas
          visible={visible}
          selectedId={selectedId}
          hoverId={hoverId}
          nextVenueId={nextVenueId}
          fitTick={fitTick}
          sheetExpanded={expanded}
          photoMode={photoMode}
          mode={mode}
          onSelect={selectLocation}
          onClear={clearSelection}
        />
        <div className="vignette" aria-hidden="true" />
        <MapCredit />
        <Brand />
        <AllPhotosButton onClick={openGallery} />
        <button type="button" className="map-fit" onClick={showAll}>
          All stops
        </button>
        <button
          type="button"
          className={photoMode ? 'photo-mode is-on' : 'photo-mode'}
          aria-pressed={photoMode}
          aria-label={
            photoMode
              ? 'My photos is on. Showing only stops with photos. Tap to show every stop again.'
              : 'My photos. Show only stops with photos.'
          }
          onClick={togglePhotoMode}
        >
          <span className="photo-mode-ico" dangerouslySetInnerHTML={{ __html: CAMERA_SVG }} />
          My photos
        </button>
        <Legend
          filter={filter}
          photoMode={photoMode}
          mode={mode}
          onMode={chooseMode}
          open={legendOpen}
          onFilter={chooseFilter}
          onToggle={() => setLegendOpen((open) => !open)}
        />
        <DaySlider day={day} onDay={setDay} shown={visible.length} universe={universe} />
      </div>
      <Panel
        filter={filter}
        visible={visible}
        selected={selected}
        today={today}
        next={next}
        snap={snap}
        onSnap={setSnap}
        photoMode={photoMode}
        onFilter={chooseFilter}
        onSelect={selectLocation}
        onHover={setHoverId}
        onClose={clearSelection}
      />
      {galleryOpen ? <AllPhotosGallery onClose={closeGallery} onShowOnMap={showPhotoOnMap} /> : null}
    </div>
  )
}
