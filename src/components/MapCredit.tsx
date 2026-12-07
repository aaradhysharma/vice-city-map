import { useEffect, useRef, useState } from 'react'
import { MAP_ATTRIBUTION } from '../map/gtaStyle'

/** Compact ⓘ map credit, collapsed by default. Opens on tap, closes on a second tap, outside tap or Esc. */
export function MapCredit() {
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!open) return
    const onDown = (event: PointerEvent) => {
      if (ref.current && !ref.current.contains(event.target as Node)) setOpen(false)
    }
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }
    document.addEventListener('pointerdown', onDown)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('pointerdown', onDown)
      document.removeEventListener('keydown', onKey)
    }
  }, [open])

  return (
    <div ref={ref} className={open ? 'map-credit is-open' : 'map-credit'}>
      {open ? (
        <span className="map-credit-text" id="map-credit-text" dangerouslySetInnerHTML={{ __html: MAP_ATTRIBUTION }} />
      ) : null}
      <button
        type="button"
        className="map-credit-btn"
        aria-expanded={open}
        aria-controls="map-credit-text"
        aria-label="Map data credits"
        onClick={() => setOpen((value) => !value)}
      >
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="12" cy="12" r="10" fill="none" stroke="currentColor" strokeWidth="2" />
          <circle cx="12" cy="7.6" r="1.4" fill="currentColor" />
          <path d="M12 11v6" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      </button>
    </div>
  )
}
