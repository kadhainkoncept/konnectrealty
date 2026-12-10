import { CtaBand } from '../components/sections/CtaBand'
import { PageHero } from '../components/sections/PageHero'
import { ProjectCard } from '../components/sections/ProjectCard'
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
      {/* Stacking cards: each project pins under the header and the next one slides over it. */}
      <section className="bg-white py-16 sm:py-32">
        <div className="container-x space-y-8">
          {projects.map((p, i) => (
            <ProjectCard key={p.title} project={p} index={i} />
          ))}
        </div>
      </section>
      <CtaBand variant="inset" marquee={['Adyar', 'Indira Nagar', 'Gandhi Nagar', 'Anna Nagar']} strong="Have a property with untapped potential?" soft="Let’s talk." button={{ label: 'Call Us Today', to: '/contact/' }} />
    </>
  )
}
