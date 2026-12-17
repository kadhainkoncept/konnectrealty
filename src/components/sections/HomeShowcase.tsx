import { useEffect, useRef, useState } from 'react'
import { services } from '../../data/services'
import { useInView } from '../../hooks/useInView'
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion'
import { Img } from '../ui/Img'
import { Reveal } from '../ui/Reveal'
import { TwoTone } from '../ui/TwoTone'

/** Pin positions on 3d/iso-villa.webp (percent of the image), in offering order. Re-place them if the image changes. */
const pins = [
  { x: 38, y: 74 },
  { x: 50, y: 58 },
  { x: 51, y: 42 },
  { x: 70, y: 17 },
]
const spots = services[0].offerings.map((o, i) => ({ ...o, ...pins[i] }))

/**
 * "Every corner, covered": a cutaway home with numbered pins beside the four Property
 * Management offerings as cards. Pins and cards highlight together; it steps through them
 * on its own until someone picks one. A blue banner sums up the outcome.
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
    <section className="bg-white py-20 sm:py-32">
      <div ref={ref} className="container-x">
        <Reveal className="mx-auto max-w-2xl text-center">
          <TwoTone strong="Every corner," soft="covered." className="display-lg" />
          <p className="mt-5 text-lg text-ink/60">Tap a point on the home to see what we take care of.</p>
        </Reveal>

        <div className="mt-14 grid items-center gap-8 sm:mt-16 lg:grid-cols-12 lg:gap-12">
          <Reveal className="relative mx-auto w-full max-w-[600px] lg:col-span-7 lg:max-w-none">
            <Img asset="isoVilla" sizes="(min-width: 1024px) 50vw, 100vw" className="w-full" />
            {spots.map((s, i) => (
              <button
                key={s.title}
                type="button"
                onClick={() => pick(i)}
                aria-label={s.title}
                aria-pressed={active === i}
                className={`absolute grid size-9 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full text-sm font-semibold shadow-[0_6px_16px_rgba(11,11,12,0.18)] transition-colors duration-300 sm:size-10 ${
                  active === i ? 'bg-blue text-white' : 'bg-white text-ink ring-1 ring-ink/15 hover:bg-ink hover:text-white'
                }`}
                style={{ left: `${s.x}%`, top: `${s.y}%` }}
              >
                {active === i && <span aria-hidden className="absolute inset-0 animate-ping rounded-full bg-blue/30 motion-reduce:hidden" />}
                <span className="relative">{i + 1}</span>
              </button>
            ))}
          </Reveal>

          <ol className="grid gap-3 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1">
            {spots.map((s, i) => (
              <Reveal as="li" key={s.title} delay={i * 70}>
                <button
                  type="button"
                  onClick={() => pick(i)}
                  onPointerEnter={(e) => e.pointerType === 'mouse' && pick(i)}
                  aria-pressed={active === i}
                  className={`h-full w-full rounded-[1.25rem] border bg-white p-5 text-left transition-[border-color,box-shadow] duration-500 ${
                    active === i ? 'border-blue shadow-[0_12px_30px_rgba(29,132,240,0.14)]' : 'border-ink/10 hover:border-ink/25'
                  }`}
                >
                  <span className="flex items-center gap-3 font-medium tracking-tight">
                    <span
                      className={`grid size-7 shrink-0 place-items-center rounded-full text-xs tabular-nums transition-colors duration-300 ${
                        active === i ? 'bg-blue text-white' : 'bg-mist text-ink/60'
                      }`}
                    >
                      {i + 1}
                    </span>
                    {s.title}
                  </span>
                  <span className="mt-2 block pl-10 text-[15px] leading-relaxed text-ink/60">{s.text}</span>
                </button>
              </Reveal>
            ))}
          </ol>
        </div>

        <Reveal className="relative mt-10 overflow-hidden rounded-[1.75rem] bg-blue px-7 py-8 text-white sm:mt-14 sm:px-12 sm:py-10">
          <p className="text-sm text-white/70">The result?</p>
          <p className="mt-2 max-w-3xl text-[clamp(1.25rem,2vw,1.75rem)] leading-snug tracking-[-0.02em]">
            Tenants. Rent. Repairs. Paperwork. We handle the details, so your property stays secure, well-maintained and
            profitable.
          </p>
        </Reveal>
      </div>
    </section>
  )
}
