import { Link } from 'react-router-dom'
import { ContactSection } from '../components/sections/ContactSection'
import { PageHero } from '../components/sections/PageHero'
import { StatsBand } from '../components/sections/StatsBand'
import { ArrowRight } from '../components/ui/Icons'
import { ParallaxImage } from '../components/ui/ParallaxImage'
import { Img } from '../components/ui/Img'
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
        <div className="container-x space-y-4">
          {services.map((s, i) => (
            <article key={s.path} className="grid gap-4 md:grid-cols-2 lg:grid-cols-12">
              <Reveal variant="clip" className={`relative min-h-[300px] overflow-hidden rounded-[2rem] lg:col-span-7 ${i % 2 ? 'md:order-2' : ''}`}>
                <Link to={s.path} aria-label={s.name} className="group absolute inset-0">
                  <ParallaxImage asset={s.image} sizes="(min-width: 1024px) 58vw, (min-width: 768px) 50vw, 100vw" speed={0.08} className="size-full" />
                  <span className="absolute bottom-5 left-5 grid size-24 place-items-center rounded-[1.25rem] bg-[radial-gradient(circle_at_50%_42%,#fbefe1,#f4e0c8_60%,#e9cdab)] p-2 sm:size-28">
                    <Img asset={s.render} sizes="112px" decorative className="max-h-full object-contain" />
                  </span>
                </Link>
              </Reveal>
              <Reveal delay={100} className="flex flex-col rounded-[2rem] bg-mist p-7 sm:p-10 lg:col-span-5">
                <span className="w-fit rounded-full bg-white px-3.5 py-1 text-sm text-muted tabular-nums">{String(i + 1).padStart(2, '0')}</span>
                <h2 className="mt-6 text-[clamp(1.75rem,2.6vw,2.4rem)] leading-tight font-medium tracking-tight">{s.name}</h2>
                <p className="mt-4 leading-relaxed text-ink/65">{s.summary}</p>
                <ul className="mt-6 grid gap-2 text-[15px] text-ink/80">
                  {s.offerings.map((o) => (
                    <li key={o.title} className="flex gap-3"><span className="mt-2 size-1.5 shrink-0 rounded-full bg-sand-dark" />{o.title}</li>
                  ))}
                </ul>
                <Link to={s.path} className="group mt-auto inline-flex items-center gap-3 self-start pt-8 font-medium">
                  <span className="border-b border-ink pb-1">Learn more</span> <ArrowRight className="size-5 transition-transform group-hover:translate-x-1" />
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
