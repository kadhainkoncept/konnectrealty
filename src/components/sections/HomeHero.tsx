import { Link } from 'react-router-dom'
import { services } from '../../data/services'
import { site } from '../../data/site'
import { Button } from '../ui/Button'
import { ArrowUpRight } from '../ui/Icons'
import { Img } from '../ui/Img'
import { Reveal } from '../ui/Reveal'

/**
 * Bento hero: the headline on a large tile, a photo tile that settles into place,
 * and a dark tile linking to the four service lines. Fits one screen on desktop.
 */
export function HomeHero() {
  return (
    <section aria-label="Konnect Realty" className="bg-white pt-24 pb-4 sm:pt-28">
      <div className="container-x grid grid-cols-1 gap-4 lg:h-[clamp(640px,calc(100svh-8rem),860px)] lg:grid-cols-12 lg:grid-rows-[3fr_2fr]">
        {/* Headline */}
        <Reveal className="flex flex-col justify-between gap-12 rounded-[2rem] bg-mist p-7 sm:p-12 lg:col-span-7 lg:row-span-2">
          <span className="inline-flex w-fit items-center gap-2.5 rounded-full bg-white px-4 py-1.5 text-sm font-medium text-ink/70">
            <span className="size-2 rounded-full bg-sand-dark" /> 15+ years of property management in Chennai
          </span>
          <div>
            <h1 className="text-[clamp(2.6rem,5.6vw,5.4rem)] leading-[1] font-medium tracking-[-0.045em] text-ink">
              Reliable Management <span className="text-ink/40">for Valuable Properties.</span>
            </h1>
            <p className="mt-6 max-w-xl text-[clamp(1.05rem,1.4vw,1.3rem)] leading-relaxed text-ink/65">{site.subTagline}.</p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Button to="/contact/">Manage My Property</Button>
              <Button to="/konnect-services/" variant="outline" arrow={false}>
                Explore Services
              </Button>
            </div>
          </div>
          <p className="text-sm text-ink/50">{site.membership}</p>
        </Reveal>

        {/* Photo */}
        <Reveal variant="clip" delay={120} className="relative min-h-[300px] overflow-hidden rounded-[2rem] sm:min-h-[380px] lg:col-span-5 lg:min-h-0">
          <Img
            asset="svcPropertyManagement"
            priority
            sizes="(min-width: 1024px) 42vw, 100vw"
            className="animate-settle absolute inset-0 size-full object-cover"
          />
          <span className="absolute bottom-5 left-5 rounded-full bg-white/90 px-4 py-2 text-sm font-medium text-ink backdrop-blur">
            Homes, rentals &amp; land across Chennai
          </span>
        </Reveal>

        {/* Services */}
        <Reveal delay={220} className="flex flex-col rounded-[2rem] bg-ink p-6 text-white sm:p-8 lg:col-span-5">
          <p className="text-sm text-white/50">What we do</p>
          <ul className="mt-3 grid flex-1 content-end">
            {services.map((s) => (
              <li key={s.path} className="border-t border-white/10 first:border-t-0">
                <Link to={s.path} className="group flex items-center justify-between gap-4 py-3 text-[15px] font-medium sm:text-base">
                  {s.shortName}
                  <ArrowUpRight className="size-4 text-white/50 transition-[color,translate] duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white" />
                </Link>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  )
}
