import { useEffect, useState } from 'react'
import { testimonials } from '../../data/testimonials'
import { ParallaxImage } from '../ui/ParallaxImage'
import { Reveal } from '../ui/Reveal'
import { TwoTone } from '../ui/TwoTone'

/**
 * Client reviews, the same on every page: a photo tile beside a quote tile with a
 * numbered switcher. It moves to the next review on its own and pauses on hover or focus.
 */
export function Testimonials() {
  const [active, setActive] = useState(0)
  const [paused, setPaused] = useState(false)
  const t = testimonials[active]

  useEffect(() => {
    if (paused) return
    const id = window.setTimeout(() => setActive((a) => (a + 1) % testimonials.length), 9000)
    return () => window.clearTimeout(id)
  }, [active, paused])

  return (
    <section className="bg-mist py-20 sm:py-36">
      <div className="container-x">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <Reveal>
            <TwoTone strong="Hear From" soft="Happy Homeowners." />
          </Reveal>
          <Reveal delay={100} as="p" className="max-w-sm text-ink/55">
            In their own words: owners and NRIs who trust us with their homes in Chennai.
          </Reveal>
        </div>
        <div className="mt-12 grid grid-cols-1 gap-4 sm:mt-16 lg:grid-cols-12">
          <Reveal variant="clip" className="min-h-[320px] overflow-hidden rounded-[2rem] lg:col-span-5">
            <ParallaxImage asset="testimonialPhoto" sizes="(min-width: 1024px) 40vw, 100vw" speed={0.06} className="size-full" />
          </Reveal>
          <Reveal
            delay={100}
            className="flex flex-col rounded-[2rem] bg-white p-7 sm:p-12 lg:col-span-7 lg:min-h-[560px]"
          >
            <div
              className="flex h-full flex-col"
              onMouseEnter={() => setPaused(true)}
              onMouseLeave={() => setPaused(false)}
              onFocus={() => setPaused(true)}
              onBlur={() => setPaused(false)}
            >
              <div className="flex items-start justify-between gap-6">
                <span aria-hidden className="font-serif text-8xl leading-[0.6] text-sand-dark">“</span>
                <span className="text-sm text-ink/45 tabular-nums">
                  {String(active + 1).padStart(2, '0')} / {String(testimonials.length).padStart(2, '0')}
                </span>
              </div>
              <figure key={active} className="mt-8 animate-[fadeUp_0.7s_var(--ease-out-soft)]" role="tabpanel">
                <blockquote
                  className={`font-serif leading-[1.55] text-ink ${t.quote.length > 420 ? 'text-[clamp(1rem,1.2vw,1.15rem)]' : 'text-[clamp(1.15rem,1.6vw,1.5rem)]'}`}
                >
                  {t.quote}
                </blockquote>
                <figcaption className="mt-8 flex items-center gap-3">
                  <span aria-hidden className="grid size-11 shrink-0 place-items-center rounded-full bg-peach font-semibold text-sand-dark">
                    {t.name.replace(/^(Mr|Mrs|Ms|Dr)\.?\s+/, '').charAt(0)}
                  </span>
                  <span>
                    <span className="block font-medium">{t.name}</span>
                    <span className="block text-sm text-ink/50">{t.location}</span>
                  </span>
                </figcaption>
              </figure>
              <div className="mt-auto flex flex-wrap gap-2 border-t border-ink/10 pt-8" role="tablist" aria-label="Testimonials">
                {testimonials.map((item, i) => (
                  <button
                    key={item.name}
                    type="button"
                    role="tab"
                    aria-selected={i === active}
                    aria-label={`Testimonial from ${item.name}`}
                    onClick={() => setActive(i)}
                    className={`grid size-11 place-items-center rounded-full text-sm transition-colors ${
                      i === active ? 'bg-ink text-white' : 'bg-mist text-ink/55 hover:bg-sand/50'
                    }`}
                  >
                    {i + 1}
                  </button>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
