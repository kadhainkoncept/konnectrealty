import { Link } from 'react-router-dom'
import { services } from '../../data/services'
import { ArrowRight } from '../ui/Icons'
import { Img } from '../ui/Img'
import { Reveal } from '../ui/Reveal'

/** Centred heading over four equal service cards, each with its illustration. */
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
        <ul className="mt-14 grid gap-4 sm:mt-16 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((s, i) => (
            <Reveal as="li" key={s.path} delay={i * 80}>
              <Link
                to={s.path}
                className="group flex h-full flex-col rounded-[1.75rem] bg-mist p-6 transition-colors duration-500 hover:bg-sky sm:p-7"
              >
                <div className="mx-auto aspect-square w-[72%]">
                  <Img
                    asset={s.render}
                    decorative
                    sizes="(min-width: 1024px) 18vw, (min-width: 640px) 35vw, 70vw"
                    className="size-full object-contain transition-transform duration-700 ease-[var(--ease-out-soft)] group-hover:-translate-y-2"
                  />
                </div>
                <h3 className="mt-6 text-xl font-medium tracking-tight">{s.shortName}</h3>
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
