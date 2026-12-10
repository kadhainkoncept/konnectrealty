import { useEffect, useRef, useState } from 'react'
import { approach, coreValues, differentiators, whyChoose } from '../../data/content'
import { site } from '../../data/site'
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion'
import { useScrollProgress } from '../../hooks/useScrollProgress'
import { Reveal } from '../ui/Reveal'
import { TwoTone } from '../ui/TwoTone'

/**
 * Core values as expanding panels (21st.dev "image accordion" pattern, type-only).
 * Hover, tap or keyboard focus opens a panel. Below lg the panels stack.
 */
export function ValuesPanels() {
  const [active, setActive] = useState(0)
  return (
    <section className="bg-ink py-20 sm:py-28 text-white sm:py-36">
      <div className="container-x">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <Reveal>
            <TwoTone strong="Our Core" soft="Values." invert />
          </Reveal>
          <Reveal delay={100} as="p" className="max-w-sm text-white/55">
            Five principles behind every tenant we place and every property we look after.
          </Reveal>
        </div>
        <Reveal delay={120} className="mt-16 flex flex-col gap-3 lg:h-[480px] lg:flex-row">
          {coreValues.map((v, i) => {
            const on = i === active
            return (
              <div
                key={v.title}
                onPointerEnter={(e) => e.pointerType === 'mouse' && setActive(i)}
                className={`relative flex min-w-0 flex-col justify-between gap-6 overflow-hidden rounded-[1.75rem] p-7 transition-[flex-grow,background-color,color] duration-700 ease-[var(--ease-out-soft)] sm:p-9 ${
                  on ? 'bg-sand text-ink lg:flex-[4.5]' : 'bg-white/[0.06] text-white max-lg:flex-row max-lg:items-baseline max-lg:justify-start lg:flex-1'
                }`}
              >
                <span className={`text-sm tabular-nums ${on ? 'text-ink/60' : 'text-white/45'}`}>{String(i + 1).padStart(2, '0')}</span>
                <div>
                  <h3>
                    <button
                      type="button"
                      aria-expanded={on}
                      onClick={() => setActive(i)}
                      onFocus={() => setActive(i)}
                      className={`text-left font-medium tracking-tight after:absolute after:inset-0 after:content-[''] ${
                        on ? 'text-[clamp(1.8rem,3vw,2.75rem)] leading-tight' : 'text-xl lg:rotate-180 lg:whitespace-nowrap lg:[writing-mode:vertical-rl]'
                      }`}
                    >
                      {v.title}
                    </button>
                  </h3>
                  {on && <p className="mt-5 max-w-md animate-[fadeUp_0.7s_var(--ease-out-soft)] text-lg leading-relaxed text-ink/75">{v.text}</p>}
                </div>
              </div>
            )
          })}
        </Reveal>
      </div>
    </section>
  )
}

/** "What sets us apart" as a bento grid of mixed-size cards. */
export function ApartBento() {
  const spans = ['lg:col-span-2', '', '', 'lg:col-span-2', 'lg:col-span-2', '']
  const tones = ['bg-ink text-white', 'bg-mist', 'border border-ink/15', 'bg-peach', 'bg-mist', 'border border-ink/15']
  return (
    <section className="bg-white py-20 sm:py-36">
      <div className="container-x">
        <Reveal className="max-w-2xl">
          <TwoTone strong="What Sets" soft="Us Apart." />
        </Reveal>
        <ul className="mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {differentiators.map((d, i) => (
            <Reveal
              as="li"
              key={d.title}
              delay={(i % 3) * 80}
              className={`flex min-h-[260px] flex-col justify-between gap-10 rounded-[1.75rem] p-8 sm:p-10 ${spans[i]} ${tones[i]}`}
            >
              <span
                className={`grid size-11 place-items-center rounded-full text-sm tabular-nums ${i === 0 ? 'bg-white/10 text-white' : tones[i].includes('border') ? 'bg-mist' : 'bg-white'}`}
              >
                {String(i + 1).padStart(2, '0')}
              </span>
              <div>
                <h3 className={`font-medium tracking-tight ${spans[i] ? 'text-[clamp(1.6rem,2.6vw,2.25rem)] leading-tight' : 'text-xl'}`}>{d.title}</h3>
                <p className={`mt-3 max-w-md ${i === 0 ? 'text-white/60' : 'text-ink/60'}`}>{d.text}</p>
              </div>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}

/**
 * "Why owners choose us": on large screens the section pins and the cards slide sideways
 * as you scroll (21st.dev horizontal scroll pattern). On small screens, or with reduced
 * motion, it is a normal swipeable row.
 */
export function WhyChooseScroll() {
  const track = useRef<HTMLDivElement>(null)
  const [dist, setDist] = useState(0)
  const [wide, setWide] = useState(false)
  const reduced = usePrefersReducedMotion()

  useEffect(() => {
    const measure = () => {
      const el = track.current
      if (!el) return
      const box = el.parentElement!
      const cs = getComputedStyle(box)
      const inner = box.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight)
      const w = !reduced && window.innerWidth >= 1024
      setWide(w)
      setDist(w ? Math.max(0, el.scrollWidth - inner) : 0)
    }
    measure()
    window.addEventListener('resize', measure)
    return () => window.removeEventListener('resize', measure)
  }, [reduced, wide])

  const section = useScrollProgress<HTMLElement>((p) => {
    if (track.current) track.current.style.transform = dist ? `translate3d(${-p * dist}px,0,0)` : ''
  })

  const pinned = wide && dist > 0
  return (
    <section ref={section} className="bg-mist" style={pinned ? { height: `calc(100vh + ${dist}px)` } : undefined}>
      <div className={pinned ? 'sticky top-0 flex h-screen items-center overflow-hidden' : 'py-20 sm:py-36'}>
        <div className={"container-x"}>
          <div ref={track} className={wide ? `flex w-max gap-5 ${pinned ? 'will-change-transform' : ''}` : 'grid gap-4 sm:grid-cols-2 sm:gap-5'}>
            <div className={`flex shrink-0 flex-col justify-between gap-6 pb-4 sm:gap-8 ${wide ? 'w-[480px] gap-10 pr-6 pb-0' : 'sm:col-span-2 sm:pb-6'}`}>
              <TwoTone strong="Why Property Owners" soft="Choose Konnect Realty." />
              <p className="text-lg leading-relaxed text-ink/65">{whyChoose.lead}</p>
            </div>
            {whyChoose.items.map((w, i) => (
              <article key={w.title} className={`flex shrink-0 flex-col rounded-[1.75rem] bg-white p-7 sm:p-10 ${wide ? 'min-h-[420px] w-[400px]' : 'sm:min-h-[340px]'}`}>
                <span className="text-[3.5rem] leading-none font-semibold tracking-[-0.05em] text-sand/70 tabular-nums sm:text-[5rem]">{String(i + 1).padStart(2, '0')}</span>
                <h3 className="mt-auto pt-6 text-2xl leading-tight sm:pt-10 font-medium tracking-tight">{w.title}</h3>
                <p className="mt-4 leading-relaxed text-ink/60">{w.text}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

/** Approach as an editorial spread: serif pull-quote, then the rest in columns. */
export function ApproachEditorial() {
  return (
    <section className="bg-cream py-20 sm:py-36">
      <div className="container-x">
        <Reveal className="label text-center text-sand-dark">Our Approach to Property Management and Real Estate</Reveal>
        <Reveal delay={80} className="relative mx-auto mt-10 max-w-5xl text-center">
          <span aria-hidden className="block font-serif text-[7rem] leading-[0.5] text-sand">“</span>
          <p className="mt-2 font-serif text-[clamp(1.5rem,2.8vw,2.4rem)] leading-[1.35] text-ink">{approach[0]}</p>
        </Reveal>
        <div className="mt-12 sm:mt-20 grid gap-10 border-t border-ink/15 pt-12 md:grid-cols-3">
          {approach.slice(1).map((p, i) => (
            <Reveal key={i} delay={i * 80} as="p" className="leading-relaxed text-ink/65">
              {p}
            </Reveal>
          ))}
        </div>
        <Reveal className="mt-14 flex justify-center">
          <span className="inline-flex items-center gap-4 rounded-full border border-ink/15 bg-white px-6 py-3 text-sm font-medium">
            <span className="size-2 rounded-full bg-sand-dark" /> {site.membership}
          </span>
        </Reveal>
      </div>
    </section>
  )
}
