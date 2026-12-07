import { BlogSection } from '../components/sections/BlogSection'
import { CtaBand } from '../components/sections/CtaBand'
import { FaqSection } from '../components/sections/FaqSection'
import { HomeHero } from '../components/sections/HomeHero'
import { IntroSection } from '../components/sections/IntroSection'
import { NriSection } from '../components/sections/NriSection'
import { ServicesList } from '../components/sections/ServicesList'
import { StatsBand } from '../components/sections/StatsBand'
import { StepsSection } from '../components/sections/StepsSection'
import { Testimonials } from '../components/sections/Testimonials'
import { Seo } from '../components/ui/Seo'
import { homeFaqs } from '../data/faqs'
import { services } from '../data/services'

export default function HomePage() {
  return (
    <>
      <Seo
        title="Property Management in Chennai for NRIs & Owners | Konnect Realty"
        description="Konnect Realty is a trusted property management company in Chennai for NRIs, landlords and homeowners: tenant placement, rent collection, maintenance, interiors, resale and plot management for 15+ years."
      />
      <HomeHero />
      <IntroSection />
      <StatsBand />
      <StepsSection
        strong="Property Ownership,"
        soft="Simplified."
        steps={services[0].steps}
        cta={{ label: 'Manage My Property', to: '/contact/' }}
      />
      <NriSection />
      <Testimonials />
      <ServicesList />
      <FaqSection faqs={homeFaqs} />
      <BlogSection />
      <CtaBand strong="Your Property." soft="Our Responsibility." text="Reliable Management for Valuable Properties." />
    </>
  )
}
