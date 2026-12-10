import { Link } from 'react-router-dom'
import { ContactSection } from '../components/sections/ContactSection'
import { PageHero } from '../components/sections/PageHero'
import { StatsBand } from '../components/sections/StatsBand'
import { ArrowRight } from '../components/ui/Icons'
import { ParallaxImage } from '../components/ui/ParallaxImage'
import { RenderCard } from '../components/ui/RenderCard'
import { Reveal } from '../components/ui/Reveal'
import { Seo } from '../components/ui/Seo'
import { services } from '../data/services'

export default function ServicesPage() {
  return (
    <>
      <Seo
        title="Konnect Services | Property Management, Real Estate, Interiors & Plot Maintenance in Chennai"
        description="Property management, real estate, interiors & renovation, and plot & farm maintenance services in Chennai from Konnect Realty."
      />
      <PageHero
        label="Konnect Services"
        strong="Everything your property needs."
        soft="Under one roof."
        lead="From tenants and rent to interiors, transactions and land care, our in-house teams support you at every stage of property ownership."
      />
      <section className="bg-white pt-24 pb-20 sm:pb-32">
        <div className="container-x space-y-20 sm:space-y-28">
          {services.map((s, i) => (
            <article key={s.path} className="grid items-center gap-10 md:grid-cols-2 md:gap-12 lg:grid-cols-12 lg:gap-16">
              <div className={`relative lg:col-span-7 ${i % 2 ? 'md:order-2' : ''}`}>
                <Reveal variant="clip">
                  <Link to={s.path} aria-label={s.name}>
                    <ParallaxImage asset={s.image} sizes="(min-width: 768px) 55vw, 100vw" speed={0.1} className="aspect-[3/2]" />
                  </Link>
                </Reveal>
                <Reveal delay={250} className={`absolute -bottom-10 w-32 sm:w-44 md:w-32 lg:w-52 ${i % 2 ? '-left-2 lg:-left-10' : '-right-2 lg:-right-10'}`}>
                  <RenderCard asset={s.render} />
                </Reveal>
              </div>
              <Reveal delay={100} className="lg:col-span-5">
                <span className="text-sm text-muted tabular-nums">{String(i + 1).padStart(2, '0')}</span>
                <h2 className="mt-4 display-md">{s.name}</h2>
                <p className="mt-5 text-lg leading-relaxed text-ink/65">{s.summary}</p>
                <ul className="mt-6 space-y-2 text-ink/80">
                  {s.offerings.map((o) => (
                    <li key={o.title} className="flex gap-3"><span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-sand-dark" />{o.title}</li>
                  ))}
                </ul>
                <Link to={s.path} className="group mt-8 inline-flex items-center gap-3 border-b border-ink pb-1 font-medium">
                  Learn more <ArrowRight className="size-5 transition-transform group-hover:translate-x-1" />
                </Link>
              </Reveal>
            </article>
          ))}
        </div>
      </section>
      <StatsBand variant="bento" />
      <ContactSection />
    </>
  )
}
