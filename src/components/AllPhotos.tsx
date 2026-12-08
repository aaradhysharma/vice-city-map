import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { allPhotos, formatShortDay, thumbSrc, type GalleryPhoto } from '../data/model'

const GRID_SVG =
  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="8" height="8" rx="1.5"/><rect x="13" y="3" width="8" height="8" rx="1.5"/><rect x="3" y="13" width="8" height="8" rx="1.5"/><circle cx="17" cy="17" r="4"/></svg>'

export function AllPhotosButton({ onClick }: { onClick: () => void }) {
  return (
    <button type="button" className="all-photos-btn" onClick={onClick} aria-haspopup="dialog">
      <span className="all-photos-ico" dangerouslySetInnerHTML={{ __html: GRID_SVG }} />
      All photos
      <span className="all-photos-n">{allPhotos.length}</span>
    </button>
  )
}

function dims(photo: GalleryPhoto, long: number) {
  const wide = photo.width >= photo.height
  return {
    width: Math.round(wide ? long : (long * photo.width) / photo.height),
    height: Math.round(wide ? (long * photo.height) / photo.width : long),
  }
}

/** Full-screen grid of every photo; tap one for a swipeable viewer with a "Show on map" action. */
export function AllPhotosGallery({
  onClose,
  onShowOnMap,
}: {
  onClose: () => void
  onShowOnMap: (locationId: string) => void
}) {
  const [viewer, setViewer] = useState<number | null>(null)
  const gridRef = useRef<HTMLDivElement>(null)
  const returnFocus = useRef<HTMLElement | null>(null)
  const lastGridScroll = useRef(0)

  useEffect(() => {
    const onPop = () => {
      if (window.history.state?.vcg !== 'viewer') setViewer(null)
    }
    window.addEventListener('popstate', onPop)
    return () => window.removeEventListener('popstate', onPop)
  }, [])

  useEffect(() => {
    if (viewer !== null) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [viewer, onClose])

  useEffect(() => {
    document.body.classList.add('has-overlay')
    return () => document.body.classList.remove('has-overlay')
  }, [])

  const openViewer = useCallback((index: number, from: HTMLElement) => {
    returnFocus.current = from
    lastGridScroll.current = gridRef.current?.scrollTop ?? 0
    window.history.pushState({ vcg: 'viewer' }, '')
    setViewer(index)
  }, [])

  const closeViewer = useCallback(() => {
    if (window.history.state?.vcg === 'viewer') window.history.back()
    else setViewer(null)
  }, [])

  useLayoutEffect(() => {
    if (viewer === null && gridRef.current) gridRef.current.scrollTop = lastGridScroll.current
    if (viewer === null) returnFocus.current?.focus({ preventScroll: true })
  }, [viewer])

  const showOnMap = useCallback(
    (locationId: string) => {
      onShowOnMap(locationId)
    },
    [onShowOnMap],
  )

  return (
    <div className="ap" role="dialog" aria-modal="true" aria-label="All photos">
      <header className="ap-bar">
        <h2>
          All photos
          <span>{allPhotos.length} · Aadi’s own shots</span>
        </h2>
        <button type="button" className="ap-close" aria-label="Close all photos" onClick={onClose} autoFocus>
          ✕
        </button>
      </header>
      <div className="ap-scroll" ref={gridRef}>
        <ul className="ap-grid">
          {allPhotos.map((photo, index) => {
            const size = dims(photo, 480)
            return (
              <li key={photo.src}>
                <button
                  type="button"
                  className="ap-card"
                  aria-label={`Open photo: ${photo.caption}, ${formatShortDay(photo.takenOn)}`}
                  onClick={(event) => openViewer(index, event.currentTarget)}
                >
                  <span className="ap-img">
                    <img
                      src={thumbSrc(photo.src, 480)}
                      alt=""
                      width={size.width}
                      height={size.height}
                      loading={index < 6 ? 'eager' : 'lazy'}
                      decoding="async"
                    />
                  </span>
                  <span className="ap-date">{formatShortDay(photo.takenOn)}</span>
                  <span className="ap-cap">{photo.caption.replace(/ — Aadi's photo$/, '')}</span>
                </button>
              </li>
            )
          })}
        </ul>
      </div>
      {viewer !== null ? (
        <Viewer start={viewer} onBack={closeViewer} onShowOnMap={showOnMap} />
      ) : null}
    </div>
  )
}

function Viewer({
  start,
  onBack,
  onShowOnMap,
}: {
  start: number
  onBack: () => void
  onShowOnMap: (locationId: string) => void
}) {
  const [index, setIndex] = useState(start)
  const track = useRef<HTMLDivElement>(null)
  const raf = useRef(0)

  useLayoutEffect(() => {
    const el = track.current
    if (el) el.scrollLeft = start * el.clientWidth
  }, [start])

  const onScroll = useCallback(() => {
    cancelAnimationFrame(raf.current)
    raf.current = requestAnimationFrame(() => {
      const el = track.current
      if (!el || el.clientWidth === 0) return
      setIndex(Math.min(allPhotos.length - 1, Math.max(0, Math.round(el.scrollLeft / el.clientWidth))))
    })
  }, [])

  const go = useCallback((to: number) => {
    const el = track.current
    if (!el) return
    const next = Math.min(allPhotos.length - 1, Math.max(0, to))
    el.scrollTo({ left: next * el.clientWidth, behavior: 'smooth' })
  }, [])

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.stopPropagation()
        onBack()
      } else if (event.key === 'ArrowRight') go(index + 1)
      else if (event.key === 'ArrowLeft') go(index - 1)
    }
    window.addEventListener('keydown', onKey, true)
    return () => window.removeEventListener('keydown', onKey, true)
  }, [index, go, onBack])

  const current = allPhotos[index]

  return (
    <div className="ap-viewer" role="dialog" aria-modal="true" aria-label={`Photo ${index + 1} of ${allPhotos.length}`}>
      <header className="ap-bar is-viewer">
        <button type="button" className="ap-close is-back" aria-label="Back to all photos" onClick={onBack} autoFocus>
          ‹
        </button>
        <p className="ap-count">
          {index + 1} / {allPhotos.length}
        </p>
      </header>
      <div className="ap-track" ref={track} onScroll={onScroll}>
        {allPhotos.map((photo, i) => (
          <figure className="ap-slide" key={photo.src} aria-hidden={i !== index}>
            <img
              src={Math.abs(i - index) <= 1 ? photo.src : thumbSrc(photo.src, 480)}
              alt={i === index ? photo.caption : ''}
              decoding="async"
              draggable={false}
            />
          </figure>
        ))}
      </div>
      <div className="ap-info">
        <p className="ap-where">
          <time dateTime={current.takenOn}>{formatShortDay(current.takenOn)}</time>
          <span>{current.place}</span>
        </p>
        <p className="ap-caption">{current.caption.replace(/ — Aadi's photo$/, '')}</p>
        <div className="ap-actions">
          <button type="button" className="ap-nav" aria-label="Previous photo" disabled={index === 0} onClick={() => go(index - 1)}>
            ‹
          </button>
          <button type="button" className="ap-map" onClick={() => onShowOnMap(current.locationId)}>
            Show on map
          </button>
          <button
            type="button"
            className="ap-nav"
            aria-label="Next photo"
            disabled={index === allPhotos.length - 1}
            onClick={() => go(index + 1)}
          >
            ›
          </button>
        </div>
      </div>
    </div>
  )
}
