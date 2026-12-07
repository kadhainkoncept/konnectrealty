import { useEffect, useState } from 'react'
import { testimonials } from '../../data/testimonials'
import { ParallaxImage } from '../ui/ParallaxImage'
import { Reveal } from '../ui/Reveal'
import { TwoTone } from '../ui/TwoTone'

/** Image left; numbered testimonial switcher right (auto-advances, pauses on hover/focus). */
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
    <section className="bg-mist py-28 sm:py-36">
      <div className="container-x">
        <Reveal>
          <TwoTone strong="Hear From" soft="Happy Homeowners." />
        </Reveal>
        <div className="mt-16 grid gap-12 lg:grid-cols-12 lg:gap-20">
          <Reveal className="lg:col-span-7">
            <ParallaxImage asset="testimonialPhoto" speed={0.08} className="aspect-[16/15] w-full" />
          </Reveal>
          <div
            className="flex flex-col lg:col-span-5"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            onFocus={() => setPaused(true)}
            onBlur={() => setPaused(false)}
          >
            <div className="flex items-center justify-between border-t border-ink pt-10">
              <div className="flex flex-wrap gap-2" role="tablist" aria-label="Testimonials">
                {testimonials.map((item, i) => (
                  <button
                    key={item.name}
                    role="tab"
                    aria-selected={i === active}
                    aria-label={`Testimonial from ${item.name}`}
                    onClick={() => setActive(i)}
                    className={`grid size-11 place-items-center rounded-full border text-sm transition-colors ${
                      i === active ? 'border-ink text-ink' : 'border-ink/20 text-ink/45 hover:border-ink/50'
                    }`}
                  >
                    {i + 1}
                  </button>
                ))}
              </div>
              <span aria-hidden className="font-serif text-8xl leading-[0.6] text-sand-dark">”</span>
            </div>
            <figure key={active} className="mt-10 animate-[fadeUp_0.7s_var(--ease-out-soft)]" role="tabpanel">
              <blockquote className={`font-serif leading-[1.5] text-ink ${t.quote.length > 420 ? 'text-[clamp(1rem,1.2vw,1.15rem)]' : 'text-[clamp(1.15rem,1.6vw,1.5rem)]'}`}>“{t.quote}”</blockquote>
              <figcaption className="mt-8 flex items-center gap-4 text-sm tracking-wide uppercase">
                <span className="font-semibold">{t.name}</span>
                <span className="text-ink/30">/</span>
                <span className="text-ink/60">{t.location}</span>
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  )
}
