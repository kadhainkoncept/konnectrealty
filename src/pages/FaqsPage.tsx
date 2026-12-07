import { ContactSection } from '../components/sections/ContactSection'
import { FaqTabs } from '../components/sections/FaqSection'
import { PageHero } from '../components/sections/PageHero'
import { Seo } from '../components/ui/Seo'
import { generalFaqs, homeFaqs } from '../data/faqs'

export default function FaqsPage() {
  return (
    <>
      <Seo
        title="Property Management FAQs Chennai | NRI Landlord Help | Konnect Realty"
        description="Answers to common questions about property management, tenant screening, fees, NRI support and real estate services in Chennai."
      />
      <PageHero variant="center" label="FAQs" strong="Questions," soft="answered." lead="Everything owners, landlords and NRIs usually ask us before handing over their property." />
      <FaqTabs
        groups={[
          { label: 'About Konnect Realty', faqs: generalFaqs },
          { label: 'Property Management in Chennai', faqs: homeFaqs },
        ]}
      />
      <ContactSection />
    </>
  )
}
