import { useRef, useState } from 'react'
import type { AssetKey } from '../../data/assets'
import { testimonials, type Testimonial } from '../../data/testimonials'
import { ArrowRight } from '../ui/Icons'
import { Img } from '../ui/Img'
import { Reveal } from '../ui/Reveal'
import { TwoTone } from '../ui/TwoTone'

/** Photos placed between the quote cards. */
const photos: AssetKey[] = ['testimonialPhoto', 'introInterior', 'aboutTeam', 'contactOffice']

/**
 * Client reviews, the same on every page: a swipeable row of black quote cards
 * alternating with photo cards, with arrow buttons on larger screens.
 */
export function Testimonials() {
  const track = useRef<HTMLUListElement>(null)
  const items = testimonials.flatMap((t, i) => (i < photos.length ? [{ t }, { photo: photos[i] }] : [{ t }]))

  const scroll = (dir: 1 | -1) => {
    const el = track.current
    if (!el) return
    const card = el.querySelector('li')
    el.scrollBy({ left: dir * ((card?.clientWidth ?? 320) + 16) * 2, behavior: 'smooth' })
  }

  return (
    <section className="overflow-hidden bg-white py-20 sm:py-32">
      <div className="container-x">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <Reveal>
            <TwoTone strong="Our experience" soft="runs deep." className="display-lg" />
            <p className="mt-4 max-w-md text-lg text-ink/60">Here is what owners and NRIs say about working with us.</p>
          </Reveal>
          <Reveal delay={100} className="hidden gap-2 sm:flex">
            {([-1, 1] as const).map((d) => (
              <button
                key={d}
                type="button"
                onClick={() => scroll(d)}
                aria-label={d < 0 ? 'Previous reviews' : 'Next reviews'}
                className="grid size-12 place-items-center rounded-full border border-ink/15 transition-colors hover:border-ink hover:bg-ink hover:text-white"
              >
                <ArrowRight className={`size-5 ${d < 0 ? 'rotate-180' : ''}`} />
              </button>
            ))}
          </Reveal>
        </div>
      </div>
      <Reveal delay={150}>
        <ul
          ref={track}
          className="mt-12 flex snap-x snap-mandatory scroll-px-5 gap-4 overflow-x-auto px-5 pb-4 [scrollbar-width:none] sm:scroll-px-8 sm:px-8 lg:scroll-px-[max(100px,calc((100vw-1240px)/2))] lg:px-[max(100px,calc((100vw-1240px)/2))] [&::-webkit-scrollbar]:hidden"
        >
          {items.map((item, i) => (
            <li key={i} className="w-[82vw] max-w-[340px] shrink-0 snap-start">
              {'t' in item && item.t ? (
                <QuoteCard t={item.t} />
              ) : (
                <Img asset={(item as { photo: AssetKey }).photo} decorative sizes="340px" className="h-full min-h-[420px] w-full rounded-[1.5rem] object-cover" />
              )}
            </li>
          ))}
        </ul>
      </Reveal>
    </section>
  )
}

function QuoteCard({ t }: { t: Testimonial }) {
  const [open, setOpen] = useState(false)
  const long = t.quote.length > 280
  return (
    <figure className="flex h-full min-h-[420px] flex-col rounded-[1.5rem] bg-ink p-7 text-white">
      <span aria-hidden className="text-5xl leading-[0.6] text-blue">“</span>
      <blockquote className={`mt-5 text-[15px] leading-relaxed text-white/85 ${long && !open ? 'line-clamp-[9]' : ''}`}>{t.quote}</blockquote>
      {long && (
        <button type="button" onClick={() => setOpen(!open)} aria-expanded={open} className="mt-3 self-start text-sm font-medium text-blue hover:underline">
          {open ? 'Show less' : 'Read full review'}
        </button>
      )}
      <figcaption className="mt-auto flex items-center gap-3 pt-8">
        <span aria-hidden className="grid size-10 shrink-0 place-items-center rounded-full bg-white/10 text-sm font-semibold">
          {t.name.replace(/^(Mr|Mrs|Ms|Dr)\.?\s+/, '').charAt(0)}
        </span>
        <span>
          <span className="block text-sm font-medium">{t.name}</span>
          <span className="block text-sm text-white/50">{t.location}</span>
        </span>
      </figcaption>
    </figure>
  )
}
