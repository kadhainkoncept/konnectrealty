import { Link } from 'react-router-dom'
import { services } from '../../data/services'
import { ArrowRight } from '../ui/Icons'
import { Img } from '../ui/Img'
import { Reveal } from '../ui/Reveal'

/** Centred heading over four equal service cards; each 3D render rises out of its card. */
export function ServicesList() {
  return (
    <section className="bg-white py-20 sm:py-32">
      <div className="container-x">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="label text-blue">What we do</p>
          <h2 className="display-lg mt-4">
            Everything your property needs, <span className="text-muted">under one roof.</span>
          </h2>
        </Reveal>
        <ul className="mt-24 grid gap-x-4 gap-y-24 sm:mt-28 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((s, i) => (
            <Reveal as="li" key={s.path} delay={i * 80}>
              <Link
                to={s.path}
                className="group flex h-full flex-col rounded-[1.75rem] bg-mist px-6 pb-6 transition-colors duration-500 hover:bg-sky sm:px-7 sm:pb-7"
              >
                {/* The render rises out of the card's top edge */}
                <div className="relative mx-auto -mt-16 aspect-square w-[74%] max-w-[260px]">
                  <span aria-hidden className="absolute inset-x-[16%] bottom-[6%] h-[8%] rounded-[50%] bg-ink/20 blur-xl transition-opacity duration-700 group-hover:opacity-60" />
                  <Img
                    asset={s.render}
                    decorative
                    sizes="(min-width: 1024px) 18vw, (min-width: 640px) 35vw, 70vw"
                    className="relative size-full object-contain transition-transform duration-700 ease-[var(--ease-out-soft)] group-hover:-translate-y-3"
                  />
                </div>
                <h3 className="mt-2 text-xl font-medium tracking-tight">{s.shortName}</h3>
                <p className="mt-2 line-clamp-3 text-[15px] leading-relaxed text-ink/60">{s.summary}</p>
                <span className="mt-auto inline-flex items-center gap-2 pt-6 text-sm font-medium">
                  Learn more
                  <ArrowRight className="size-4 text-blue transition-transform duration-300 group-hover:translate-x-1" />
                </span>
              </Link>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}
