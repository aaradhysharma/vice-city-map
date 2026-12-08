import { useCallback, useEffect, useRef, useState } from 'react'
import type { Photo } from '../data/model'
import { formatShortDay, thumbSrc } from '../data/model'

export function PhotoGallery({ photos, name }: { photos: Photo[]; name: string }) {
  const [open, setOpen] = useState<number | null>(null)
  const returnFocus = useRef<HTMLElement | null>(null)

  const close = useCallback(() => {
    setOpen(null)
    returnFocus.current?.focus()
  }, [])
  const step = useCallback(
    (by: number) => setOpen((index) => (index === null ? null : (index + by + photos.length) % photos.length)),
    [photos.length],
  )

  useEffect(() => {
    if (open === null) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.stopPropagation()
        close()
      } else if (event.key === 'ArrowRight') step(1)
      else if (event.key === 'ArrowLeft') step(-1)
    }
    window.addEventListener('keydown', onKey, true)
    return () => window.removeEventListener('keydown', onKey, true)
  }, [open, close, step])

  const current = open === null ? null : photos[open]

  return (
    <section className="photos" aria-label={`Photos of ${name}`}>
      <h3>
        Photos
        <span className="photos-credit">Aadi’s own shots</span>
      </h3>
      <ul className="photo-strip">
        {photos.map((photo, index) => (
          <li key={photo.src}>
            <button
              type="button"
              className="photo-thumb"
              aria-label={`Enlarge photo ${index + 1} of ${photos.length}: ${photo.caption}`}
              onClick={(event) => {
                returnFocus.current = event.currentTarget
                setOpen(index)
              }}
            >
              <img
                src={thumbSrc(photo.src, 480)}
                alt={photo.caption}
                width={Math.round(photo.width >= photo.height ? 480 : (480 * photo.width) / photo.height)}
                height={Math.round(photo.width >= photo.height ? (480 * photo.height) / photo.width : 480)}
                loading="lazy"
                decoding="async"
              />
            </button>
          </li>
        ))}
      </ul>
      {current ? (
        <div
          className="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={`${name} photo ${open! + 1} of ${photos.length}`}
          onClick={close}
        >
          <figure className="lightbox-card" onClick={(event) => event.stopPropagation()}>
            <img src={current.src} alt={current.caption} />
            <figcaption>
              <span>{current.caption}</span>
              <time dateTime={current.takenOn}>{formatShortDay(current.takenOn)}</time>
            </figcaption>
          </figure>
          <button type="button" className="lightbox-close" aria-label="Close photo" autoFocus onClick={close}>
            ✕
          </button>
          {photos.length > 1 ? (
            <>
              <button
                type="button"
                className="lightbox-nav is-prev"
                aria-label="Previous photo"
                onClick={(event) => {
                  event.stopPropagation()
                  step(-1)
                }}
              >
                ‹
              </button>
              <button
                type="button"
                className="lightbox-nav is-next"
                aria-label="Next photo"
                onClick={(event) => {
                  event.stopPropagation()
                  step(1)
                }}
              >
                ›
              </button>
            </>
          ) : null}
        </div>
      ) : null}
    </section>
  )
}
