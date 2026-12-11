import { Link } from 'react-router-dom'
import { services } from '../../data/services'
import { ArrowUpRight } from '../ui/Icons'
import { Img } from '../ui/Img'
import { Reveal } from '../ui/Reveal'
import { TwoTone } from '../ui/TwoTone'

/** Bento spans for the four service tiles: one large, two medium, one wide. */
const spans = [
  'md:col-span-6 lg:col-span-7 lg:row-span-2 min-h-[380px] lg:min-h-0',
  'md:col-span-3 lg:col-span-5 min-h-[300px]',
  'md:col-span-3 lg:col-span-5 min-h-[300px]',
  'md:col-span-6 lg:col-span-12 min-h-[300px] lg:min-h-[320px]',
]
const sizes = ['(min-width: 1024px) 58vw, 100vw', '(min-width: 1024px) 42vw, (min-width: 768px) 50vw, 100vw', '(min-width: 1024px) 42vw, (min-width: 768px) 50vw, 100vw', '100vw']

/** Dark bento of the four service lines: photo tiles with the name, summary and a link. */
export function ServicesList({ showHeading = true }: { showHeading?: boolean }) {
  return (
    <section className="bg-ink py-20 text-white sm:py-36">
      <div className="container-x">
        {showHeading && (
          <div className="mb-12 flex flex-col justify-between gap-8 sm:mb-16 lg:flex-row lg:items-end">
            <Reveal>
              <TwoTone strong="What We" soft="Offer." invert className="display-lg" />
            </Reveal>
            <Reveal delay={100} className="max-w-md text-lg text-white/60">
              Four in-house service lines, one accountable partner for every stage of property ownership.
            </Reveal>
          </div>
        )}
        <ul className="grid gap-4 md:grid-cols-6 lg:auto-rows-[300px] lg:grid-cols-12">
          {services.map((s, i) => (
            <Reveal as="li" key={s.path} delay={i * 80} className={`relative ${spans[i]}`}>
              <Link
                to={s.path}
                className="group absolute inset-0 flex flex-col justify-between overflow-hidden rounded-[2rem] p-6 sm:p-8"
              >
                <Img
                  asset={s.image}
                  sizes={sizes[i]}
                  decorative
                  className="absolute inset-0 size-full object-cover transition-transform duration-1000 ease-[var(--ease-out-soft)] group-hover:scale-105"
                />
                <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-ink via-ink/60 to-ink/5" />
                <div className="relative flex items-start justify-between">
                  <span className="rounded-full border border-white/40 px-3.5 py-1 text-sm tabular-nums text-white/85 backdrop-blur-sm">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <span className="grid size-11 place-items-center rounded-full bg-white text-ink transition-transform duration-500 group-hover:rotate-45 group-focus-visible:rotate-45">
                    <ArrowUpRight className="size-5" />
                  </span>
                </div>
                <div className="relative max-w-md">
                  <h3 className={`font-medium tracking-tight ${i === 0 ? 'text-3xl sm:text-4xl' : 'text-2xl'}`}>{s.name}</h3>
                  <p className={`mt-3 leading-relaxed text-white/75 ${i === 0 ? "" : "line-clamp-3"}`}>{s.summary}</p>
                </div>
              </Link>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}
