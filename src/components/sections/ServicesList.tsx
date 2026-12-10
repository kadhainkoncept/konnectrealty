import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { services } from '../../data/services'
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion'
import { Button } from '../ui/Button'
import { ArrowRight } from '../ui/Icons'
import { Img } from '../ui/Img'
import { Reveal } from '../ui/Reveal'
import { TwoTone } from '../ui/TwoTone'

/**
 * Dark list of services with a giant word per row. On desktop, the service's 3D render
 * follows the cursor and leans with its movement (the "hover preview" pattern on 21st.dev);
 * keyboard focus shows it beside the row. On touch screens each row shows a small render inline.
 */
export function ServicesList({ showHeading = true }: { showHeading?: boolean }) {
  const [active, setActive] = useState(-1)
  const section = useRef<HTMLElement>(null)
  const follower = useRef<HTMLDivElement>(null)
  const target = useRef({ x: 0, y: 0 })
  const reduced = usePrefersReducedMotion()

  // Smoothly chase the pointer; the lean comes from horizontal speed.
  useEffect(() => {
    if (active < 0) return
    const el = follower.current
    if (!el) return
    let x = target.current.x, y = target.current.y, frame = 0
    const tick = () => {
      const k = reduced ? 1 : 0.14
      const dx = (target.current.x - x) * k
      x += dx
      y += (target.current.y - y) * k
      const lean = reduced ? 0 : Math.max(-18, Math.min(18, dx * 0.6))
      el.style.transform = `translate3d(${x - 150}px, ${y - 150}px, 0) perspective(900px) rotateY(${lean}deg) rotateZ(${lean * 0.3}deg)`
      frame = requestAnimationFrame(tick)
    }
    tick()
    return () => cancelAnimationFrame(frame)
  }, [active, reduced])

  const moveTo = (clientX: number, clientY: number) => {
    const r = section.current!.getBoundingClientRect()
    target.current = { x: clientX - r.left, y: clientY - r.top }
  }

  return (
    <section ref={section} className="relative overflow-hidden bg-ink py-20 sm:py-28 text-white sm:py-36">
      {showHeading && (
        <div className="container-x mb-16 flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <Reveal>
            <TwoTone strong="What We" soft="Offer." invert className="display-lg" />
          </Reveal>
          <Reveal delay={100} className="max-w-md text-lg text-white/60">
            Four in-house service lines, one accountable partner for every stage of property ownership.
          </Reveal>
        </div>
      )}
      <ul
        className="border-t border-white/15"
        onPointerMove={(e) => e.pointerType === 'mouse' && moveTo(e.clientX, e.clientY)}
        onPointerLeave={() => setActive(-1)}
      >
        {services.map((s, i) => (
          <li key={s.path} className="border-b border-white/15">
            <Link
              to={s.path}
              className="group relative block"
              onPointerEnter={(e) => {
                if (e.pointerType !== 'mouse') return
                moveTo(e.clientX, e.clientY)
                setActive(i)
              }}
              onFocus={(e) => {
                const r = e.currentTarget.getBoundingClientRect()
                moveTo(r.left + r.width * 0.78, r.top + r.height / 2)
                setActive(i)
              }}
              onBlur={() => setActive(-1)}
            >
              <div className="absolute inset-0 bg-white/[0.04] opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-focus-visible:opacity-100" />
              <div className="container-x relative grid items-center gap-6 py-12 lg:grid-cols-12 lg:py-16">
                <div className="flex items-center justify-between lg:col-span-1">
                  <span className="grid size-11 place-items-center rounded-full border border-white/60 text-sm">{i + 1}</span>
                  <span className="grid size-24 place-items-center rounded-2xl bg-[#f4e0c8] p-2 lg:hidden">
                    <Img asset={s.render} sizes="96px" decorative className="max-h-full object-contain" />
                  </span>
                </div>
                <div className="lg:col-span-4">
                  <h3 className="text-2xl font-medium tracking-tight">{s.name}</h3>
                  <p className="mt-3 max-w-sm leading-relaxed text-white/65">{s.summary}</p>
                </div>
                <span className="text-[clamp(3.2rem,9vw,8.5rem)] leading-none font-medium tracking-[-0.04em] transition-transform duration-700 group-hover:translate-x-4 lg:col-span-6">
                  {s.word}
                </span>
                <ArrowRight className="hidden size-14 -translate-x-6 opacity-0 transition-all duration-500 group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100 lg:col-span-1 lg:block" />
              </div>
            </Link>
          </li>
        ))}
      </ul>

      {/* Cursor-following 3D render (desktop) */}
      <div ref={follower} aria-hidden className="pointer-events-none absolute top-0 left-0 z-10 hidden size-[300px] lg:block">
        <div
          className={`relative size-full rounded-[1.75rem] bg-[radial-gradient(circle_at_50%_40%,#fbefe1,#f4e0c8_60%,#e9cdab)] shadow-[0_40px_80px_rgba(0,0,0,0.45)] transition-[scale,opacity] duration-500 ease-out ${
            active >= 0 ? 'scale-100 opacity-100' : 'scale-50 opacity-0'
          }`}
        >
          {services.map((s, i) => (
            <Img
              key={s.path}
              asset={s.render}
              sizes="320px"
              decorative
              className={`absolute inset-0 size-full object-contain p-7 transition-opacity duration-300 ${active === i ? 'opacity-100' : 'opacity-0'}`}
            />
          ))}
        </div>
      </div>

      <div className="container-x mt-14">
        <Button to="/konnect-services/" variant="light">View All Services</Button>
      </div>
    </section>
  )
}
