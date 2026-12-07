import { CtaBand } from '../components/sections/CtaBand'
import { PageHero } from '../components/sections/PageHero'
import { ParallaxImage } from '../components/ui/ParallaxImage'
import { Reveal } from '../components/ui/Reveal'
import { Seo } from '../components/ui/Seo'
import { projects } from '../data/content'

export default function ProjectsPage() {
  return (
    <>
      <Seo
        title="Konnect Projects - Property Management companies in Chennai"
        description="Commercial repositioning, tenant placement and interiors projects delivered by Konnect Realty across Chennai."
      />
      <PageHero
        label="Konnect Projects"
        strong="Spaces we’ve transformed."
        soft="Value we’ve created."
        lead="From repositioning commercial buildings to placing global brands in the right address, here is some of our recent work across Chennai."
      />
      <section className="bg-white py-24 sm:py-32">
        <div className="container-x space-y-32">
          {projects.map((p, i) => (
            <article key={p.title} className="grid gap-10 lg:grid-cols-12 lg:gap-16">
              <Reveal className={`lg:col-span-7 ${i % 2 ? 'lg:order-2' : ''}`}>
                <ParallaxImage asset={p.image} speed={0.1} className="aspect-[4/3]" />
              </Reveal>
              <div className="lg:col-span-5 lg:pt-8">
                <Reveal className="flex gap-3 text-sm">
                  <span className="rounded-full border border-ink/20 px-4 py-1.5">{p.location}</span>
                  <span className="rounded-full bg-cream px-4 py-1.5 text-sand-dark">{p.category}</span>
                </Reveal>
                <Reveal delay={80} as="h2" className="mt-8 display-md">{p.title}</Reveal>
                {p.summary && <Reveal delay={140} as="p" className="mt-6 text-xl leading-relaxed text-ink/80">{p.summary}</Reveal>}
                {p.story.map((s, j) => (
                  <Reveal key={j} delay={180} as="p" className="mt-5 leading-relaxed text-ink/60">{s}</Reveal>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>
      <CtaBand strong="Have a property with untapped potential?" soft="Let’s talk." button={{ label: 'Call Us Today', to: '/contact/' }} />
    </>
  )
}
