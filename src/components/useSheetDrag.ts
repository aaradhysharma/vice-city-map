import { useCallback, useEffect, useRef, type PointerEvent as ReactPointerEvent, type RefObject } from 'react'

export type Snap = 'peek' | 'half' | 'full'

const ORDER: Snap[] = ['peek', 'half', 'full']
const PEEK_PX = 54
const MOVE_SLOP = 6

export function isPhoneLayout() {
  return window.matchMedia('(max-width: 860px)').matches
}

/** Pixels the sheet is pushed down from fully open, for each snap point. */
function offsetFor(snap: Snap, height: number) {
  if (snap === 'full') return 0
  if (snap === 'peek') return Math.max(0, height - PEEK_PX)
  return Math.max(0, height - window.innerHeight * 0.46)
}

/**
 * One-finger drag on the sheet handle. The sheet moves with a transform (no layout, no React
 * renders while dragging), then snaps to peek / half / full with a short fling allowance.
 * The map underneath is never touched, so it keeps its own pan and pinch gestures.
 */
export function useSheetDrag(
  ref: RefObject<HTMLElement | null>,
  snap: Snap,
  onSnap: (snap: Snap) => void,
) {
  const state = useRef<{
    id: number
    startY: number
    startOffset: number
    moved: boolean
    offset: number
    samples: { t: number; y: number }[]
  } | null>(null)
  const suppressClick = useRef(false)
  const snapRef = useRef(snap)
  snapRef.current = snap

  const onPointerDown = useCallback(
    (event: ReactPointerEvent<HTMLElement>) => {
      const el = ref.current
      if (!el || !isPhoneLayout() || (event.pointerType === 'mouse' && event.button !== 0)) return
      if ((event.target as HTMLElement).closest('a, .text-btn')) return
      state.current = {
        id: event.pointerId,
        startY: event.clientY,
        startOffset: offsetFor(snapRef.current, el.offsetHeight),
        moved: false,
        offset: offsetFor(snapRef.current, el.offsetHeight),
        samples: [{ t: event.timeStamp, y: event.clientY }],
      }
      event.currentTarget.setPointerCapture(event.pointerId)
    },
    [ref],
  )

  const onPointerMove = useCallback(
    (event: ReactPointerEvent<HTMLElement>) => {
      const el = ref.current
      const s = state.current
      if (!el || !s || s.id !== event.pointerId) return
      const dy = event.clientY - s.startY
      if (!s.moved && Math.abs(dy) < MOVE_SLOP) return
      if (!s.moved) {
        s.moved = true
        el.classList.add('is-dragging')
        el.style.transition = 'none'
      }
      s.samples.push({ t: event.timeStamp, y: event.clientY })
      if (s.samples.length > 6) s.samples.shift()
      const max = offsetFor('peek', el.offsetHeight)
      const y = Math.min(max, Math.max(0, s.startOffset + dy))
      s.offset = y
      el.style.transform = `translate3d(0, ${y}px, 0)`
    },
    [ref],
  )

  const finish = useCallback(
    (event: ReactPointerEvent<HTMLElement>) => {
      const el = ref.current
      const s = state.current
      if (!el || !s || s.id !== event.pointerId) return
      state.current = null
      if (event.currentTarget.hasPointerCapture(event.pointerId)) {
        event.currentTarget.releasePointerCapture(event.pointerId)
      }
      if (!s.moved) return
      suppressClick.current = true
      window.setTimeout(() => (suppressClick.current = false), 350)
      const current = s.offset
      const first = s.samples[0]
      const last = s.samples[s.samples.length - 1]
      const velocity = last.t > first.t ? (last.y - first.y) / (last.t - first.t) : 0 // px per ms, + is down
      const height = el.offsetHeight
      const projected = current + velocity * 180
      let best: Snap = 'peek'
      let bestDist = Infinity
      for (const candidate of ORDER) {
        const dist = Math.abs(offsetFor(candidate, height) - projected)
        if (dist < bestDist) {
          bestDist = dist
          best = candidate
        }
      }
      el.style.transition = ''
      el.classList.remove('is-dragging')
      el.style.transform = ''
      onSnap(best)
    },
    [ref, onSnap],
  )

  const onClickCapture = useCallback((event: ReactPointerEvent<HTMLElement> | React.MouseEvent<HTMLElement>) => {
    if (suppressClick.current) {
      event.preventDefault()
      event.stopPropagation()
    }
  }, [])

  useEffect(() => {
    const el = ref.current
    if (el) {
      el.style.transform = ''
      el.style.transition = ''
    }
  }, [ref, snap])

  return {
    handleProps: {
      onPointerDown,
      onPointerMove,
      onPointerUp: finish,
      onPointerCancel: finish,
      onClickCapture,
    },
  }
}
