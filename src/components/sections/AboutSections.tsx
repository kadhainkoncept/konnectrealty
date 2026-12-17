import { useEffect, useState } from 'react'
import { useInView } from '../../hooks/useInView'
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion'
import { approach, coreValues, differentiators, whyChoose } from '../../data/content'
import { site } from '../../data/site'
import { Reveal } from '../ui/Reveal'
import { TwoTone } from '../ui/TwoTone'

/**
 * Core values as a selector on black: the five titles on the left, the chosen one shown
 * large on the right. It steps through them on its own until someone picks one.
 */
export function ValuesPanels() {
  const [active, setActive] = useState(0)
  const [touched, setTouched] = useState(false)
  const [ref, inView] = useInView<HTMLDivElement>('0px 0px -30% 0px')
  const reduced = usePrefersReducedMotion()

  useEffect(() => {
    if (!inView || touched || reduced) return
    const id = window.setInterval(() => setActive((a) => (a + 1) % coreValues.length), 4500)
    return () => window.clearInterval(id)
  }, [inView, touched, reduced])

  const v = coreValues[active]
  return (
    <section className="bg-ink py-20 text-white sm:py-32">
      <div ref={ref} className="container-x">
        <Reveal className="max-w-2xl">
          <TwoTone strong="Our core" soft="values." invert />
        </Reveal>
        <div className="mt-12 grid gap-8 sm:mt-16 lg:grid-cols-12 lg:gap-12">
          <ul className="lg:col-span-5" role="tablist" aria-label="Core values">
            {coreValues.map((c, i) => (
              <li key={c.title} className="border-t border-white/10 last:border-b">
                <button
                  type="button"
                  role="tab"
                  aria-selected={active === i}
                  onClick={() => {
                    setTouched(true)
                    setActive(i)
                  }}
                  className={`flex w-full items-center gap-5 py-5 text-left text-[clamp(1.15rem,1.8vw,1.5rem)] tracking-tight transition-colors duration-300 ${
                    active === i ? 'text-white' : 'text-white/40 hover:text-white/75'
                  }`}
                >
                  <span className={`text-sm tabular-nums transition-colors ${active === i ? 'text-blue' : ''}`}>{String(i + 1).padStart(2, '0')}</span>
                  {c.title}
                </button>
              </li>
            ))}
          </ul>
          <div role="tabpanel" className="relative overflow-hidden rounded-[2rem] bg-blue p-8 sm:p-12 lg:col-span-7">
            <div key={active} className="animate-settle flex min-h-[260px] flex-col justify-between gap-10 sm:min-h-[320px]">
              <span className="text-[clamp(4rem,9vw,8rem)] leading-none tracking-[-0.05em] text-white/25 tabular-nums">{String(active + 1).padStart(2, '0')}</span>
              <div>
                <h3 className="text-[clamp(1.8rem,3vw,2.75rem)] leading-tight tracking-tight">{v.title}</h3>
                <p className="mt-4 max-w-lg text-lg leading-relaxed text-white/80">{v.text}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

/** "What sets us apart" as a numbered editorial list: one ruled row per point. */
export function ApartBento() {
  return (
    <section className="bg-white py-20 sm:py-32">
      <div className="container-x grid gap-10 lg:grid-cols-12">
        <Reveal className="lg:col-span-4">
          <TwoTone strong="What sets" soft="us apart." />
        </Reveal>
        <ol className="lg:col-span-8">
          {differentiators.map((d, i) => (
            <Reveal
              as="li"
              key={d.title}
              delay={(i % 3) * 60}
              className="group grid gap-2 border-t border-ink/10 py-7 last:border-b sm:grid-cols-[4rem_1fr_1.2fr] sm:gap-8"
            >
              <span className="text-sm text-ink/40 tabular-nums transition-colors duration-300 group-hover:text-blue">{String(i + 1).padStart(2, '0')}</span>
              <h3 className="text-xl leading-snug tracking-tight transition-transform duration-500 group-hover:translate-x-1">{d.title}</h3>
              <p className="leading-relaxed text-ink/60">{d.text}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}

/** "Why owners choose us": heading pinned on the left, cards that stack as you scroll on the right. */
export function WhyChooseScroll() {
  return (
    <section className="bg-mist py-20 sm:py-32">
      <div className="container-x grid gap-10 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <Reveal className="lg:sticky lg:top-32">
            <TwoTone strong="Why property owners" soft="choose Konnect Realty." />
            <p className="mt-6 text-lg leading-relaxed text-ink/65">{whyChoose.lead}</p>
          </Reveal>
        </div>
        <div className="space-y-5 lg:col-span-7">
          {whyChoose.items.map((w, i) => (
            <article
              key={w.title}
              className="rounded-[1.75rem] border border-ink/5 bg-white p-7 shadow-[0_18px_40px_-24px_rgba(11,11,12,0.25)] sm:p-10 lg:sticky"
              style={{ top: `${8 + i * 1.25}rem` }}
            >
              <span className="grid size-11 place-items-center rounded-full bg-blue text-sm text-white tabular-nums">{String(i + 1).padStart(2, '0')}</span>
              <h3 className="mt-10 text-2xl leading-tight tracking-tight sm:mt-16">{w.title}</h3>
              <p className="mt-3 max-w-lg leading-relaxed text-ink/60">{w.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

/** Approach as an editorial spread: a large pull-quote, then the rest in columns. */
export function ApproachEditorial() {
  return (
    <section className="bg-white py-20 sm:py-32">
      <div className="container-x">
        <Reveal className="label text-center text-blue">Our Approach to Property Management and Real Estate</Reveal>
        <Reveal delay={80} className="relative mx-auto mt-10 max-w-5xl text-center">
          <span aria-hidden className="block text-[7rem] leading-[0.5] text-blue">“</span>
          <p className="mt-2 text-[clamp(1.5rem,2.8vw,2.4rem)] leading-[1.35] text-ink">{approach[0]}</p>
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
            <span className="size-2 rounded-full bg-blue" /> {site.membership}
          </span>
        </Reveal>
      </div>
    </section>
  )
}
