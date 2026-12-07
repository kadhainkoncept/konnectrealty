import { ContactSection } from '../components/sections/ContactSection'
import { CtaBand } from '../components/sections/CtaBand'
import { PageHero } from '../components/sections/PageHero'
import { StatsBand } from '../components/sections/StatsBand'
import { Testimonials } from '../components/sections/Testimonials'
import { ParallaxImage } from '../components/ui/ParallaxImage'
import { ApartBento, ApproachEditorial, ValuesPanels, WhyChooseScroll } from '../components/sections/AboutSections'
import { Reveal } from '../components/ui/Reveal'
import { ScrollWords } from '../components/ui/ScrollWords'
import { Seo } from '../components/ui/Seo'
import { aboutWhoWeAre } from '../data/content'

export default function AboutPage() {
  return (
    <>
      <Seo
        title="About Konnect Realty | 15+ Years of Property Management in Chennai"
        description="Konnect Realty is a Chennai based property management and real estate company helping homeowners, landlords, NRIs and investors manage, maintain and grow their property assets."
      />
      <PageHero label="About Us" strong="Reliable Management" soft="for Valuable Properties." image="aboutHero" />

      {/* Who we are: text centred, photos scattered either side */}
      <section className="overflow-x-clip bg-white py-28 sm:py-36">
        <div className="container-x grid items-center gap-12 lg:grid-cols-12">
          <Reveal className="hidden self-start lg:col-span-3 lg:block lg:-rotate-6">
            <ParallaxImage asset="aboutTeam" speed={0.08} className="aspect-[4/5] rounded-[1.5rem] shadow-[0_30px_60px_rgba(28,25,21,0.15)]" />
          </Reveal>
          <div className="text-center lg:col-span-6">
            <Reveal className="inline-flex rounded-full border border-ink/15 px-4 py-1.5 text-sm font-medium text-sand-dark">Who We Are</Reveal>
            <ScrollWords segments={[{ text: aboutWhoWeAre[0] }]} className="display-md mt-8" />
            {aboutWhoWeAre.slice(1).map((p, i) => (
              <Reveal key={i} delay={i * 80} as="p" className="mt-8 text-lg leading-relaxed text-ink/60">{p}</Reveal>
            ))}
          </div>
          <Reveal delay={150} className="hidden self-end lg:col-span-3 lg:block lg:rotate-6">
            <ParallaxImage asset="aboutDetail" speed={0.1} className="aspect-[4/5] rounded-[1.5rem] shadow-[0_30px_60px_rgba(28,25,21,0.15)]" />
          </Reveal>
          <div className="grid grid-cols-2 gap-4 lg:hidden">
            <ParallaxImage asset="aboutTeam" speed={0.06} className="aspect-[4/5] -rotate-3 rounded-[1.25rem]" />
            <ParallaxImage asset="aboutDetail" speed={0.06} className="mt-10 aspect-[4/5] rotate-3 rounded-[1.25rem]" />
          </div>
        </div>
      </section>

      <StatsBand variant="bento" tone="cream" />
      <ValuesPanels />
      <ApartBento />
      <WhyChooseScroll />
      <ApproachEditorial />

      <Testimonials variant="wall" />
      <CtaBand variant="inset" strong="Let’s talk about" soft="your property." marquee={['Reliable Management', 'Valuable Properties']} />
      <ContactSection />
    </>
  )
}
