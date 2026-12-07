import type { CSSProperties } from 'react'
import type { MapMode } from '../map/gtaStyle'
import { countFor, type FilterId } from '../data/model'
import { CATEGORY_COLOR, CATEGORY_GLYPH, CATEGORY_LABEL, CATEGORY_ORDER } from '../map/icons'

const MAP_SVG =
  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 4 3.5 6v14L9 18l6 2 5.5-2V4L15 6z"/><path d="M9 4v14M15 6v14"/></svg>'

export function Legend({
  filter,
  photoMode,
  mode,
  onMode,
  open,
  onFilter,
  onToggle,
}: {
  filter: FilterId
  photoMode: boolean
  mode: MapMode
  onMode: (mode: MapMode) => void
  open: boolean
  onFilter: (filter: FilterId) => void
  onToggle: () => void
}) {
  return (
    <>
      <button
        type="button"
        className={open ? 'legend-toggle is-open' : 'legend-toggle'}
        aria-expanded={open}
        aria-controls="map-legend"
        onClick={onToggle}
      >
        <span className="legend-toggle-ico" dangerouslySetInnerHTML={{ __html: MAP_SVG }} />
        Legend
      </button>
      <nav
        id="map-legend"
        className={open ? 'legend is-open' : 'legend'}
        aria-label="Legend. Tap a category to filter the map."
      >
        <p className="legend-title">
          Legend
          <span>tap to filter</span>
        </p>
        <div className="mode-switch" role="group" aria-label="Map time of day">
          <button type="button" aria-pressed={mode === 'day'} onClick={() => onMode('day')}>
            Day map
          </button>
          <button type="button" aria-pressed={mode === 'night'} onClick={() => onMode('night')}>
            Night map
          </button>
        </div>
        <ul>
          <li>
            <button
              type="button"
              className="legend-row"
              aria-pressed={filter === 'all'}
              onClick={() => onFilter('all')}
            >
              <span className="blip-chip is-all" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="12" r="4" /></svg>
              </span>
              <span className="legend-label">All blips</span>
              <span className="legend-n">{countFor('all', photoMode)}</span>
            </button>
          </li>
          {CATEGORY_ORDER.map((category) => {
            const n = countFor(category, photoMode)
            return (
              <li key={category}>
                <button
                  type="button"
                  className="legend-row"
                  aria-pressed={filter === category}
                  disabled={n === 0}
                  style={{ '--cat': CATEGORY_COLOR[category] } as CSSProperties}
                  onClick={() => onFilter(filter === category ? 'all' : category)}
                >
                  <span
                    className="blip-chip"
                    aria-hidden="true"
                    dangerouslySetInnerHTML={{ __html: CATEGORY_GLYPH[category] }}
                  />
                  <span className="legend-label">{CATEGORY_LABEL[category]}</span>
                  <span className="legend-n">{n}</span>
                </button>
              </li>
            )
          })}
        </ul>
      </nav>
    </>
  )
}
