import { useEffect, useRef, type RefObject } from 'react'
import { usePrefersReducedMotion } from './usePrefersReducedMotion'

/**
 * Calls `onProgress(p)` on every animation frame while the element is near
 * the viewport. `p` goes from 0 (element top hits viewport top) to 1 (element
 * bottom hits viewport bottom). Used by pinned scroll scenes like the home hero.
 *
 * Writes go straight to the DOM (no React state) to stay at 60fps.
 */
export function useScrollProgress<T extends HTMLElement>(
  onProgress: (progress: number, el: T) => void,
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
      cb.current(0, el)
      return
    }
    let frame = 0
    let active = false

    const update = () => {
      frame = 0
      const rect = el.getBoundingClientRect()
      const total = rect.height - window.innerHeight
      const p = total > 0 ? Math.min(1, Math.max(0, -rect.top / total)) : 0
      cb.current(p, el)
    }
    const onScroll = () => {
      if (active && !frame) frame = requestAnimationFrame(update)
    }
    const io = new IntersectionObserver(([entry]) => {
      active = entry.isIntersecting
      if (active) onScroll()
    })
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
  }, [reduced])

  return ref
}
