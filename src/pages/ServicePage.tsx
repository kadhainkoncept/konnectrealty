import { Link, useLocation } from 'react-router-dom'
import { FaqSection } from '../components/sections/FaqSection'
import { PageHero } from '../components/sections/PageHero'
import { StepsSection } from '../components/sections/StepsSection'
import { Button } from '../components/ui/Button'
import { ArrowUpRight } from '../components/ui/Icons'
import { Img } from '../components/ui/Img'
import { Reveal } from '../components/ui/Reveal'
import { ScrollWords } from '../components/ui/ScrollWords'
import { Seo } from '../components/ui/Seo'
import { SpotlightCard } from '../components/ui/SpotlightCard'
import { getServiceByPath, services } from '../data/services'
import NotFoundPage from './NotFoundPage'

/** One template for all four service pages, driven by data/services.ts. */
export default function ServicePage() {
  const { pathname } = useLocation()
  const service = getServiceByPath(pathname)
  if (!service) return <NotFoundPage />
  const others = services.filter((s) => s.path !== service.path)

  return (
    <>
      <Seo title={service.seoTitle} description={service.summary} />
      <PageHero
        variant="split"
        label={service.shortName}
        strong={service.name.replace(' Services', '')}
        soft="Services."
        lead={service.heroLead}
        image={service.image}
        render={service.render}
      >
        <Button to="/contact/" variant="blue">Let’s Konnect</Button>
      </PageHero>

      {/* Overview: centred statement that lights up as it scrolls */}
      <section className="bg-white py-20 sm:py-28 text-center sm:py-36">
        <div className="container-x">
          <Reveal className="label text-blue">Overview</Reveal>
          <ScrollWords segments={[{ text: service.intro[0] }]} className="display-md mx-auto mt-8 max-w-5xl" />
          {service.intro.slice(1).map((p, i) => (
            <Reveal key={i} as="p" delay={80} className="mx-auto mt-10 max-w-2xl text-xl leading-relaxed text-ink/60">
              {p}
            </Reveal>
          ))}
        </div>
      </section>

      {/* What we offer: spotlight cards */}
      <section className="bg-ink py-20 sm:py-28 text-white sm:py-36">
        <div className="container-x">
          <div className="mx-auto max-w-3xl text-center">
            <Reveal>
              <h2 className="display-lg">What We <span className="text-white/45">Offer.</span></h2>
            </Reveal>
            <Reveal delay={100} as="p" className="mt-6 text-xl leading-relaxed text-white/60">
              {service.offerLead}
            </Reveal>
          </div>
          <div className="mt-16 grid gap-4 md:grid-cols-2 lg:grid-cols-12">
            {service.offerings.map((o, i) => (
              <Reveal key={o.title} delay={(i % 2) * 100} className={i === 0 || i === 3 ? 'lg:col-span-7' : 'lg:col-span-5'}>
                <SpotlightCard className="h-full p-8 sm:p-10">
                  <div className="flex items-start justify-between gap-6">
                    <h3 className="text-[clamp(1.4rem,2vw,1.85rem)] leading-tight font-medium tracking-[-0.02em]">{o.title}</h3>
                    <span className="grid size-11 shrink-0 place-items-center rounded-full border border-white/20 text-sm tabular-nums text-white/60">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                  </div>
                  <p className="mt-10 max-w-md text-lg leading-relaxed text-white/60">{o.text}</p>
                </SpotlightCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <StepsSection variant="timeline" strong="How It" soft="Works." steps={service.steps} label="Steps" />

      {/* Service-specific prompt: a blue banner, like a short summary of the outcome */}
      <section className="bg-white pb-20 sm:pb-28">
        <div className="container-x">
          <Reveal className="relative overflow-hidden rounded-[2rem] bg-blue p-8 text-white sm:p-12 lg:p-14">
            <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
              <div className="lg:col-span-8">
                <p className="text-sm text-white/70">The result?</p>
                <h2 className="mt-3 text-[clamp(1.6rem,2.8vw,2.5rem)] leading-tight tracking-[-0.03em]">{service.cta.title}</h2>
                <p className="mt-4 max-w-2xl text-lg leading-relaxed text-white/80">{service.cta.text}</p>
              </div>
              <div className="lg:col-span-4 lg:flex lg:justify-end">
                <Button to="/contact/" variant="light">Get My Free Evaluation</Button>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <FaqSection variant="columns" faqs={service.faqs} showAllLink={false} />

      {/* Closing SEO block + other services */}
      <section className="bg-mist py-16 sm:py-32">
        <div className="container-x">
          <Reveal className="mx-auto max-w-3xl text-center">
            <h2 className="display-md">{service.closing.title}</h2>
            <p className="mt-6 text-lg leading-relaxed text-ink/65">{service.closing.text}</p>
          </Reveal>
          <Reveal className="label mt-14 sm:mt-24 text-center">Explore other services</Reveal>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {others.map((s, i) => (
              <Reveal key={s.path} delay={i * 90}>
                <Link to={s.path} className="group flex h-full flex-col rounded-[1.75rem] bg-white p-6 transition-shadow duration-500 hover:shadow-[0_24px_50px_rgba(11,11,12,0.08)]">
                  <div className="grid aspect-[4/3] place-items-center rounded-[1.25rem] bg-mist">
                    <Img
                      asset={s.render}
                      sizes="(min-width: 768px) 22vw, 70vw"
                      decorative
                      className="max-h-[78%] w-[70%] object-contain transition-transform duration-700 ease-[var(--ease-out-soft)] group-hover:-translate-y-2 group-hover:scale-105"
                    />
                  </div>
                  <div className="mt-6 flex items-center justify-between gap-4 px-2 pb-2">
                    <span className="text-2xl font-medium tracking-tight">{s.shortName}</span>
                    <span className="grid size-11 shrink-0 place-items-center rounded-full bg-ink text-white transition-transform duration-500 group-hover:rotate-45">
                      <ArrowUpRight className="size-5" />
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

    </>
  )
}
