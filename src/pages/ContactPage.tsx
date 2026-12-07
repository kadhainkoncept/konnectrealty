import { ContactSection } from '../components/sections/ContactSection'
import { PageHero } from '../components/sections/PageHero'
import { Seo } from '../components/ui/Seo'

export default function ContactPage() {
  return (
    <>
      <Seo
        title="Contact Konnect Realty | Chennai Property Management Experts"
        description="Talk to Konnect Realty in Adyar, Chennai for a free property evaluation. Call +91 98840 68317 or email konnect@konnectrealty.com."
      />
      <PageHero variant="center" label="Contact" strong="Let’s Talk." soft="Konnect with an expert." image="contactOffice" />
      <ContactSection heading={false} />
      {/* TODO: optional Google Maps embed of the Adyar office */}
    </>
  )
}
