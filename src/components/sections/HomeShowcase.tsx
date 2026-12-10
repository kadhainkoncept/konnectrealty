import { useEffect, useRef, useState } from 'react'
import { services } from '../../data/services'
import { useInView } from '../../hooks/useInView'
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion'
import { Img } from '../ui/Img'
import { Reveal } from '../ui/Reveal'
import { TiltCard, TiltLayer } from '../ui/TiltCard'
import { TwoTone } from '../ui/TwoTone'

/** Pin positions on iso-villa.webp (percent of the image); copy is the Property Management offerings. */
const pins = [
  { x: 38, y: 74 },
  { x: 50, y: 58 },
  { x: 51, y: 42 },
  { x: 70, y: 17 },
]
const spots = services[0].offerings.map((o, i) => ({ ...o, ...pins[i] }))

/**
 * Interactive 3D villa from the old site: numbered hotspots on the model, synced with a list.
 * The card tilts back and flattens as it scrolls in, follows the mouse, and the pins float
 * above the model in 3D. It cycles through the points on its own until someone picks one.
 */
export function HomeShowcase() {
  const [active, setActive] = useState(0)
  const [touched, setTouched] = useState(false)
  const [ref, inView] = useInView<HTMLDivElement>('0px 0px -30% 0px')
  const reduced = usePrefersReducedMotion()
  const timer = useRef(0)

  useEffect(() => {
    if (!inView || touched || reduced) return
    timer.current = window.setInterval(() => setActive((a) => (a + 1) % spots.length), 3800)
    return () => window.clearInterval(timer.current)
  }, [inView, touched, reduced])

  const pick = (i: number) => {
    setTouched(true)
    setActive(i)
  }

  return (
    <div ref={ref}>
      <TiltCard scrollTilt={18} max={5} className="rounded-[2rem]">
        {/* Background child carries the rounding; the card itself must not clip. */}
        <div
          aria-hidden
          className="absolute inset-0 rounded-[2rem] bg-[radial-gradient(ellipse_at_65%_50%,#fbefe1_0%,#f4e0c8_55%,#ecd2b4_100%)]"
        />
        <div className="relative grid items-center gap-4 p-5 [transform-style:preserve-3d] sm:p-8 lg:grid-cols-12 lg:gap-0 lg:p-0">
          {/* The model with its pins */}
          <div className="relative mx-auto aspect-[1250/1035] w-full max-w-[640px] [transform-style:preserve-3d] lg:order-2 lg:col-span-7 lg:max-w-none">
            <Img asset="isoVilla" sizes="(min-width: 1024px) 55vw, 100vw" className="size-full object-contain drop-shadow-[0_30px_30px_rgba(110,80,40,0.22)]" />
            {spots.map((s, i) => (
              <TiltLayer key={s.title} depth={45} className="absolute" style={{ left: `${s.x}%`, top: `${s.y}%` }}>
                <button
                  type="button"
                  onClick={() => pick(i)}
                  aria-label={s.title}
                  aria-pressed={active === i}
                  className={`relative grid size-9 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full text-sm font-semibold shadow-[0_8px_20px_rgba(28,25,21,0.25)] transition-all duration-500 sm:size-11 ${
                    active === i ? 'scale-110 bg-ink text-white' : 'bg-white text-ink hover:scale-110'
                  }`}
                >
                  {active === i && <span aria-hidden className="absolute inset-0 animate-ping rounded-full bg-ink/30 motion-reduce:hidden" />}
                  <span className="relative">{i + 1}</span>
                </button>
              </TiltLayer>
            ))}
          </div>

          {/* Synced list */}
          <TiltLayer depth={0} className="lg:order-1 lg:col-span-5 lg:py-16 lg:pl-14">
            <Reveal>
              <TwoTone strong="Every corner," soft="covered." className="display-md" />
              <p className="mt-4 max-w-sm text-ink/60">Tap a point on the home to see what we take care of.</p>
            </Reveal>
            <ol className="mt-8 border-t border-ink/15">
              {spots.map((s, i) => (
                <li key={s.title} className="border-b border-ink/15">
                  <button
                    type="button"
                    onClick={() => pick(i)}
                    aria-expanded={active === i}
                    className="flex w-full items-baseline gap-4 py-4 text-left"
                  >
                    <span className={`text-sm tabular-nums transition-colors ${active === i ? 'text-ink' : 'text-muted'}`}>
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <span
                      className={`text-lg font-medium tracking-tight transition-colors sm:text-xl ${active === i ? 'text-ink' : 'text-ink/45'}`}
                    >
                      {s.title}
                    </span>
                  </button>
                  <div
                    className={`grid transition-[grid-template-rows] duration-500 ease-out ${active === i ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}
                  >
                    <p className="overflow-hidden pl-9 text-ink/65">
                      <span className="block pb-5">{s.text}</span>
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </TiltLayer>
        </div>
      </TiltCard>
    </div>
  )
}
