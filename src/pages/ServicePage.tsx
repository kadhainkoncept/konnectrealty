import { Link, useLocation } from 'react-router-dom'
import { ContactSection } from '../components/sections/ContactSection'
import { CtaBand } from '../components/sections/CtaBand'
import { FaqSection } from '../components/sections/FaqSection'
import { PageHero } from '../components/sections/PageHero'
import { StepsSection } from '../components/sections/StepsSection'
import { Button } from '../components/ui/Button'
import { ArrowUpRight } from '../components/ui/Icons'
import { Reveal } from '../components/ui/Reveal'
import { Seo } from '../components/ui/Seo'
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
      <PageHero label={service.shortName} strong={service.name.replace(' Services', '')} soft="Services." lead={service.heroLead} image={service.image}>
        <Button href="#evaluation">Let’s Konnect</Button>
      </PageHero>

      {/* Intro */}
      <section className="bg-white py-28 sm:py-32">
        <div className="container-x grid gap-10 lg:grid-cols-12">
          <Reveal className="label lg:col-span-5">Overview</Reveal>
          <div className="space-y-8 lg:col-span-7">
            {service.intro.map((p, i) => (
              <Reveal key={i} delay={i * 80} as="p" className={i === 0 ? 'display-md' : 'text-xl leading-relaxed text-ink/65'}>
                {p}
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* What we offer */}
      <section className="bg-ink py-28 text-white sm:py-36">
        <div className="container-x">
          <div className="grid gap-8 lg:grid-cols-12">
            <Reveal className="lg:col-span-5">
              <h2 className="display-lg">What We <span className="text-white/45">Offer.</span></h2>
            </Reveal>
            <Reveal delay={100} as="p" className="text-xl leading-relaxed text-white/65 lg:col-span-6 lg:col-start-7">
              {service.offerLead}
            </Reveal>
          </div>
          <div className="mt-20 grid border-t border-white/15 sm:grid-cols-2">
            {service.offerings.map((o, i) => (
              <Reveal
                key={o.title}
                delay={(i % 2) * 100}
                className={`border-b border-white/15 py-12 sm:pr-12 ${i % 2 ? 'sm:border-l sm:pl-12' : ''}`}
              >
                <span className="text-sm text-white/40 tabular-nums">{String(i + 1).padStart(2, '0')}</span>
                <h3 className="mt-6 text-[clamp(1.5rem,2.2vw,2rem)] font-medium tracking-[-0.02em]">{o.title}</h3>
                <p className="mt-4 max-w-md text-lg leading-relaxed text-white/60">{o.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <StepsSection strong="How It" soft="Works." steps={service.steps} label="Steps:" />

      <CtaBand strong={service.cta.title} text={service.cta.text} image={service.image} button={{ label: 'Grab Your Free Property Evaluation', to: '#evaluation' }} />

      <FaqSection faqs={service.faqs} showAllLink={false} />

      {/* Closing SEO block */}
      <section className="bg-mist py-24">
        <div className="container-x grid gap-10 lg:grid-cols-12">
          <Reveal as="h2" className="display-md lg:col-span-5">{service.closing.title}</Reveal>
          <Reveal delay={100} as="p" className="text-lg leading-relaxed text-ink/70 lg:col-span-6 lg:col-start-7">
            {service.closing.text}
          </Reveal>
        </div>
      </section>

      {/* Other services */}
      <section className="bg-white py-24">
        <div className="container-x">
          <Reveal className="label">Explore other services</Reveal>
          <div className="mt-8 grid border-t border-ink/15 md:grid-cols-3">
            {others.map((s, i) => (
              <Link
                key={s.path}
                to={s.path}
                className={`group flex items-center justify-between gap-6 border-b border-ink/15 py-8 md:pr-8 ${i ? 'md:border-l md:pl-8' : ''}`}
              >
                <span className="text-2xl font-medium tracking-tight">{s.shortName}</span>
                <ArrowUpRight className="size-6 shrink-0 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <ContactSection />
    </>
  )
}
