import { useEffect, useState } from 'react'
import { testimonials, type Testimonial } from '../../data/testimonials'
import { ParallaxImage } from '../ui/ParallaxImage'
import { Reveal } from '../ui/Reveal'
import { TwoTone } from '../ui/TwoTone'

/**
 * classic: image left, numbered switcher right (home).
 * wall: columns of cards drifting up and down (21st.dev "testimonials with marquee").
 */
export function Testimonials({ variant = 'classic' }: { variant?: 'classic' | 'wall' }) {
  return variant === 'wall' ? <TestimonialWall /> : <TestimonialSwitcher />
}

/** Image left; numbered testimonial switcher right (auto-advances, pauses on hover/focus). */
function TestimonialSwitcher() {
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
        <Reveal>
          <TwoTone strong="Hear From" soft="Happy Homeowners." />
        </Reveal>
        <div className="mt-16 grid gap-12 lg:grid-cols-12 lg:gap-20">
          <Reveal className="lg:col-span-7">
            <ParallaxImage asset="testimonialPhoto" sizes="(min-width: 1024px) 45vw, 100vw" speed={0.08} className="aspect-[16/15] w-full" />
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

function QuoteCard({ t, clamp }: { t: Testimonial; clamp?: boolean }) {
  const [open, setOpen] = useState(false)
  const long = clamp && t.quote.length > 260
  return (
    <figure className="rounded-[1.5rem] bg-white p-7 shadow-[0_1px_0_rgba(28,25,21,0.06)]">
      <span aria-hidden className="font-serif text-5xl leading-[0.5] text-sand-dark">“</span>
      <blockquote className={`mt-4 font-serif text-[1.05rem] leading-[1.6] text-ink/85 ${long && !open ? 'line-clamp-6' : ''}`}>{t.quote}</blockquote>
      {long && (
        <button type="button" onClick={() => setOpen(!open)} aria-expanded={open} className="mt-3 text-sm font-medium text-sand-dark underline-offset-4 hover:underline">
          {open ? 'Show less' : 'Read full review'}
        </button>
      )}
      <figcaption className="mt-6 flex items-center gap-3 border-t border-ink/10 pt-5">
        <span aria-hidden className="grid size-10 shrink-0 place-items-center rounded-full bg-peach text-sm font-semibold text-sand-dark">
          {t.name.replace(/^(Mr|Mrs|Ms|Dr)\.?\s+/, '').charAt(0)}
        </span>
        <span>
          <span className="block font-medium">{t.name}</span>
          <span className="block text-sm text-ink/50">{t.location}</span>
        </span>
      </figcaption>
    </figure>
  )
}

/** Three columns that loop vertically in alternate directions; a scrollable row on small screens. */
function TestimonialWall() {
  const n = testimonials.length
  const columns = [0, 1, 2].map((c) => testimonials.map((_, i) => testimonials[(i + c * 2) % n]))
  return (
    <section className="overflow-hidden bg-mist py-20 sm:py-36">
      <div className="container-x">
        <Reveal className="mx-auto max-w-3xl text-center">
          <span className="inline-flex rounded-full bg-white px-4 py-1.5 text-sm font-medium text-sand-dark">Testimonials</span>
          <TwoTone strong="Hear From" soft="Happy Homeowners." className="display-lg mt-6" />
        </Reveal>

        {/* Desktop: drifting columns, quotes in full. Column 1 (first copy) is the one screen readers get;
            the loop copies and the other two columns (the same quotes, offset) are aria-hidden. */}
        <div className="relative mt-16 hidden h-[760px] grid-cols-3 gap-5 overflow-hidden [mask-image:linear-gradient(to_bottom,transparent,#000_12%,#000_88%,transparent)] lg:grid motion-reduce:lg:hidden">
          {columns.map((col, c) => (
            <div
              key={c}
              className="animate-marquee-y flex flex-col"
              // Inline, because the unlayered .animate-marquee-y rule outranks Tailwind utilities.
              style={c === 1 ? { animationDirection: 'reverse', animationDuration: '70s' } : undefined}
            >
              {[0, 1].map((copy) => (
                <div key={copy} aria-hidden={copy === 1 || c > 0 || undefined} className={`flex flex-col gap-5 pb-5 ${copy ? 'motion-reduce:hidden' : ''}`}>
                  {col.map((t, i) => (
                    <QuoteCard key={`${copy}-${i}`} t={t} />
                  ))}
                </div>
              ))}
            </div>
          ))}
        </div>

        {/* Small screens (and reduced motion): swipeable row */}
        <ul className="-mx-5 mt-12 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-4 sm:-mx-8 sm:px-8 lg:hidden motion-reduce:lg:flex">
          {testimonials.map((t) => (
            <li key={t.name} className="w-[85%] max-w-[380px] shrink-0 snap-start">
              <QuoteCard t={t} clamp />
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
