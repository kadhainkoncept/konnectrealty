import { useEffect, useRef, type CSSProperties, type ReactNode } from 'react'
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion'

type Props = {
  children: ReactNode
  /** Classes for the 3D card itself (size, aspect, background child goes inside). */
  className?: string
  /** Classes for the outer perspective wrapper. */
  wrapperClassName?: string
  /** Max pointer tilt in degrees (mouse / trackpad only). */
  max?: number
  /** Start tilted back by this many degrees and flatten as the card scrolls in. Works on touch too. */
  scrollTilt?: number
  /** Soft light that follows the pointer. */
  glare?: boolean
}

const ease = (t: number) => 1 - Math.pow(1 - t, 3)

/**
 * 3D tilt card, after the "3D card effect" and "spotlight card" patterns on 21st.dev,
 * rebuilt without framer-motion: rAF + direct style writes, like the hero.
 *
 * Put depth layers inside with <TiltLayer depth={40}>. Keep `overflow-hidden` and
 * rounded clipping on a background child, never on this card: either one would
 * flatten the 3D layers. Pointer tilt is off for touch screens and reduced motion.
 */
export function TiltCard({ children, className = '', wrapperClassName = '', max = 10, scrollTilt = 0, glare = true }: Props) {
  const outer = useRef<HTMLDivElement>(null)
  const inner = useRef<HTMLDivElement>(null)
  const reduced = usePrefersReducedMotion()

  useEffect(() => {
    const wrap = outer.current
    const card = inner.current
    if (!wrap || !card) return
    if (reduced) {
      card.style.transform = ''
      return
    }

    const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches
    let tx = 0, ty = 0, cx = 0, cy = 0, sx = scrollTilt
    let frame = 0
    let visible = false

    const apply = () => {
      card.style.transform = `rotateX(${(sx + cx).toFixed(2)}deg) rotateY(${cy.toFixed(2)}deg)`
    }
    const tick = () => {
      frame = 0
      cx += (tx - cx) * 0.12
      cy += (ty - cy) * 0.12
      apply()
      if (Math.abs(tx - cx) > 0.02 || Math.abs(ty - cy) > 0.02) frame = requestAnimationFrame(tick)
    }
    const kick = () => {
      if (!frame) frame = requestAnimationFrame(tick)
    }

    const onMove = (e: PointerEvent) => {
      const r = wrap.getBoundingClientRect()
      const nx = (e.clientX - r.left) / r.width
      const ny = (e.clientY - r.top) / r.height
      ty = (nx - 0.5) * max * 2
      tx = -(ny - 0.5) * max * 2
      card.style.setProperty('--gx', `${(nx * 100).toFixed(1)}%`)
      card.style.setProperty('--gy', `${(ny * 100).toFixed(1)}%`)
      card.style.setProperty('--go', '1')
      kick()
    }
    const onLeave = () => {
      tx = ty = 0
      card.style.setProperty('--go', '0')
      kick()
    }

    const onScroll = () => {
      if (!visible || !scrollTilt) return
      const vh = window.innerHeight
      const top = wrap.getBoundingClientRect().top
      const p = Math.min(1, Math.max(0, (vh - top) / (vh * 0.6)))
      sx = scrollTilt * (1 - ease(p))
      kick()
    }
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting
      onScroll()
    })

    if (fine) {
      wrap.addEventListener('pointermove', onMove)
      wrap.addEventListener('pointerleave', onLeave)
    }
    if (scrollTilt) {
      io.observe(wrap)
      window.addEventListener('scroll', onScroll, { passive: true })
    }
    apply()
    return () => {
      wrap.removeEventListener('pointermove', onMove)
      wrap.removeEventListener('pointerleave', onLeave)
      window.removeEventListener('scroll', onScroll)
      io.disconnect()
      if (frame) cancelAnimationFrame(frame)
    }
  }, [reduced, max, scrollTilt])

  return (
    <div ref={outer} className={`[perspective:1400px] ${wrapperClassName}`}>
      <div ref={inner} className={`relative [transform-style:preserve-3d] will-change-transform ${className}`}>
        {children}
        {glare && (
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 rounded-[inherit] opacity-[var(--go,0)] transition-opacity duration-500"
            style={{
              background: 'radial-gradient(circle at var(--gx,50%) var(--gy,50%), rgba(255,255,255,0.38), transparent 45%)',
              transform: 'translateZ(1px)',
            }}
          />
        )}
      </div>
    </div>
  )
}

/** A layer inside <TiltCard> that floats `depth` px towards the viewer. */
export function TiltLayer({
  depth = 30,
  className = '',
  style,
  children,
}: {
  depth?: number
  className?: string
  style?: CSSProperties
  children: ReactNode
}) {
  return (
    <div className={className} style={{ ...style, transform: `translateZ(${depth}px)` }}>
      {children}
    </div>
  )
}
