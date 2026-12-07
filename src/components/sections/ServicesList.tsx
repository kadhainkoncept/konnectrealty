import { Link } from 'react-router-dom'
import { services } from '../../data/services'
import { Button } from '../ui/Button'
import { ArrowRight } from '../ui/Icons'
import { Img } from '../ui/Img'
import { Reveal } from '../ui/Reveal'
import { TwoTone } from '../ui/TwoTone'

/** Dark list of services with a giant word per row; the photo fades in on hover. */
export function ServicesList({ showHeading = true }: { showHeading?: boolean }) {
  return (
    <section className="bg-ink py-28 text-white sm:py-36">
      {showHeading && (
        <div className="container-x mb-16 flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <Reveal>
            <TwoTone strong="What We" soft="Offer." invert className="display-lg" />
          </Reveal>
          <Reveal delay={100} className="max-w-md text-lg text-white/60">
            Four in-house service lines, one accountable partner for every stage of property ownership.
          </Reveal>
        </div>
      )}
      <ul className="border-t border-white/15">
        {services.map((s, i) => (
          <li key={s.path} className="border-b border-white/15">
            <Link to={s.path} className="group relative block overflow-hidden">
              <div className="absolute inset-0 opacity-0 transition-opacity duration-700 group-hover:opacity-100 group-focus-visible:opacity-100">
                <Img asset={s.image} decorative className="size-full scale-105 object-cover transition-transform duration-[1.5s] group-hover:scale-100" />
                <div className="absolute inset-0 bg-ink/55" />
              </div>
              <div className="container-x relative grid items-center gap-6 py-12 lg:grid-cols-12 lg:py-16">
                <span className="grid size-11 place-items-center rounded-full border border-white/60 text-sm lg:col-span-1">{i + 1}</span>
                <div className="lg:col-span-4">
                  <h3 className="text-2xl font-medium tracking-tight">{s.name}</h3>
                  <p className="mt-3 max-w-sm leading-relaxed text-white/65">{s.summary}</p>
                </div>
                <span className="text-[clamp(3.2rem,9vw,8.5rem)] leading-none font-medium tracking-[-0.04em] lg:col-span-6">
                  {s.word}
                </span>
                <ArrowRight className="hidden size-14 -translate-x-6 opacity-0 transition-all duration-500 group-hover:translate-x-0 group-hover:opacity-100 lg:col-span-1 lg:block" />
              </div>
            </Link>
          </li>
        ))}
      </ul>
      <div className="container-x mt-14">
        <Button to="/konnect-services/" variant="light">View All Services</Button>
      </div>
    </section>
  )
}
