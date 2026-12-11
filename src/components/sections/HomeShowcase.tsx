import { useEffect, useRef, useState } from 'react'
import { services } from '../../data/services'
import { useInView } from '../../hooks/useInView'
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion'
import { Img } from '../ui/Img'
import { Reveal } from '../ui/Reveal'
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
 * Bento: the 3D villa from the old site with numbered points on one large tile, the four
 * Property Management offerings as tiles beside it. Pointing at a tile (or a pin) highlights
 * its pair; it steps through them on its own until someone picks one.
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
    <div ref={ref} className="grid gap-4 xl:grid-cols-12">
      {/* Model tile */}
      <Reveal className="relative overflow-hidden rounded-[2rem] bg-[radial-gradient(ellipse_at_55%_50%,#fbefe1_0%,#f4e0c8_60%,#ecd2b4_100%)] p-6 sm:p-10 xl:col-span-7">
        <TwoTone strong="Every corner," soft="covered." className="display-md" />
        <p className="mt-3 max-w-sm text-ink/60">Tap a point on the home to see what we take care of.</p>
        <div className="relative mx-auto mt-6 aspect-[1250/1035] w-full max-w-[620px]">
          <Img asset="isoVilla" sizes="(min-width: 1280px) 50vw, 100vw" className="size-full object-contain drop-shadow-[0_24px_24px_rgba(110,80,40,0.2)]" />
          {spots.map((s, i) => (
            <button
              key={s.title}
              type="button"
              onClick={() => pick(i)}
              aria-label={s.title}
              aria-pressed={active === i}
              className={`absolute grid size-9 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full text-sm font-semibold shadow-[0_8px_20px_rgba(28,25,21,0.2)] transition-colors duration-300 sm:size-11 ${
                active === i ? 'bg-ink text-white' : 'bg-white text-ink hover:bg-ink hover:text-white'
              }`}
              style={{ left: `${s.x}%`, top: `${s.y}%` }}
            >
              {active === i && <span aria-hidden className="absolute inset-0 animate-ping rounded-full bg-ink/25 motion-reduce:hidden" />}
              <span className="relative">{i + 1}</span>
            </button>
          ))}
        </div>
      </Reveal>

      {/* Offering tiles */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 xl:col-span-5 xl:grid-cols-2">
        {spots.map((s, i) => (
          <Reveal key={s.title} delay={i * 70} className="h-full">
            <button
              type="button"
              onClick={() => pick(i)}
              onPointerEnter={(e) => e.pointerType === 'mouse' && pick(i)}
              aria-pressed={active === i}
              className={`flex h-full w-full flex-col rounded-[1.75rem] p-6 text-left transition-colors duration-500 sm:p-7 ${
                active === i ? 'bg-ink text-white' : 'bg-mist text-ink hover:bg-sand/40'
              }`}
            >
              <span className={`grid size-9 place-items-center rounded-full text-sm font-semibold tabular-nums ${active === i ? 'bg-white text-ink' : 'bg-white text-ink/70'}`}>
                {i + 1}
              </span>
              <span className="mt-8 text-lg leading-snug font-medium tracking-tight sm:mt-auto sm:pt-10">{s.title}</span>
              <span className={`mt-2 text-sm leading-relaxed ${active === i ? 'text-white/65' : 'text-ink/55'}`}>{s.text}</span>
            </button>
          </Reveal>
        ))}
      </div>
    </div>
  )
}
