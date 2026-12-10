import { ContactSection } from '../components/sections/ContactSection'
import { PageHero } from '../components/sections/PageHero'
import { Seo } from '../components/ui/Seo'
import { site } from '../data/site'

export default function ContactPage() {
  return (
    <>
      <Seo
        title="Contact Konnect Realty | Chennai Property Management Experts"
        description="Talk to Konnect Realty in Adyar, Chennai for a free property evaluation. Call +91 98840 68317 or email konnect@konnectrealty.com."
      />
      <PageHero variant="center" label="Contact" strong="Let’s Talk." soft="Konnect with an expert." image="contactOffice" />
      <ContactSection heading={false} />
      <section className="bg-white pb-28">
        <div className="container-x">
          <div className="overflow-hidden rounded-[2rem] border border-ink/10">
            <iframe
              title="Map of the Konnect Realty office in Adyar, Chennai"
              src={`https://www.google.com/maps?q=${encodeURIComponent(site.address.lines.join(', '))}&output=embed`}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="block h-[420px] w-full grayscale-[35%]"
            />
          </div>
        </div>
      </section>
    </>
  )
}
