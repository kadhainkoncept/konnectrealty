import { useEffect, useRef } from 'react'
import { usePrefersReducedMotion } from './usePrefersReducedMotion'

/**
 * Parallax for a single element: moves it vertically relative to scroll.
 * `speed` 0.15 = moves 15% of its distance from the viewport centre.
 * Positive = slower than the page (classic background parallax).
 *
 * Uses translate3d + rAF, only runs while on screen, and is disabled for
 * prefers-reduced-motion. (No background-attachment: fixed, which breaks on iOS.)
 */
export function useParallax<T extends HTMLElement>(speed = 0.15, scale = 1) {
  const ref = useRef<T>(null)
  const reduced = usePrefersReducedMotion()

  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (reduced) {
      el.style.transform = ''
      return
    }
    let frame = 0
    let active = false
    const update = () => {
      frame = 0
      const rect = el.parentElement!.getBoundingClientRect()
      const offset = rect.top + rect.height / 2 - window.innerHeight / 2
      el.style.transform = `translate3d(0, ${(-offset * speed).toFixed(1)}px, 0) scale(${scale})`
    }
    const onScroll = () => {
      if (active && !frame) frame = requestAnimationFrame(update)
    }
    const io = new IntersectionObserver(([e]) => {
      active = e.isIntersecting
      if (active) onScroll()
    }, { rootMargin: '200px 0px' })
    io.observe(el.parentElement!)
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    update()
    return () => {
      io.disconnect()
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (frame) cancelAnimationFrame(frame)
    }
  }, [speed, scale, reduced])

  return ref
}
