import { useEffect, useRef, type RefObject } from 'react'
import { usePrefersReducedMotion } from './usePrefersReducedMotion'

/**
 * Scroll-linked progress for an element moving through the viewport (no pinning).
 *
 * `p` is 0 when the element's top edge is at `start` (fraction of viewport height
 * from the top) and 1 when it reaches `end`. Defaults: from 90% down the screen to 35%.
 * With `full: true`, 1 is reached when the element's *bottom* edge gets to `end` (for tall lists).
 * Like useScrollProgress, it writes straight to the DOM in rAF and only runs on screen.
 * With reduced motion the callback gets 1 once, so everything shows in its final state.
 */
export function useViewportProgress<T extends HTMLElement>(
  onProgress: (progress: number, el: T) => void,
  { start = 0.9, end = 0.35, full = false }: { start?: number; end?: number; full?: boolean } = {},
): RefObject<T | null> {
  const ref = useRef<T>(null)
  const cb = useRef(onProgress)
  const reduced = usePrefersReducedMotion()

  useEffect(() => {
    cb.current = onProgress
  })

  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (reduced) {
      cb.current(1, el)
      return
    }
    let frame = 0
    let active = false
    const update = () => {
      frame = 0
      const vh = window.innerHeight
      const rect = el.getBoundingClientRect()
      const p = (vh * start - rect.top) / (vh * (start - end) + (full ? rect.height : 0))
      cb.current(Math.min(1, Math.max(0, p)), el)
    }
    const onScroll = () => {
      if (active && !frame) frame = requestAnimationFrame(update)
    }
    const io = new IntersectionObserver(
      ([e]) => {
        active = e.isIntersecting
        if (active) onScroll()
      },
      { rootMargin: '100px 0px' },
    )
    io.observe(el)
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    update()
    return () => {
      io.disconnect()
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (frame) cancelAnimationFrame(frame)
    }
  }, [reduced, start, end, full])

  return ref
}
