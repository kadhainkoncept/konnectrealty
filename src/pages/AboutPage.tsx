import { ContactSection } from '../components/sections/ContactSection'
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

      {/* Who we are: bento of the story tile and two photos */}
      <section className="bg-white py-20 sm:py-36">
        <div className="container-x grid gap-4 md:grid-cols-2 lg:grid-cols-12">
          <Reveal className="flex flex-col justify-between gap-10 rounded-[2rem] bg-mist p-7 sm:p-12 md:col-span-2 lg:col-span-6">
            <span className="w-fit rounded-full border border-ink/15 bg-white px-4 py-1.5 text-sm font-medium text-sand-dark">Who We Are</span>
            <div>
              <ScrollWords segments={[{ text: aboutWhoWeAre[0] }]} className="text-[clamp(1.35rem,2.1vw,1.9rem)] leading-snug font-medium tracking-[-0.02em]" />
              {aboutWhoWeAre.slice(1).map((p, i) => (
                <Reveal key={i} delay={i * 80} as="p" className="mt-6 text-lg leading-relaxed text-ink/60">{p}</Reveal>
              ))}
            </div>
          </Reveal>
          <Reveal variant="clip" delay={100} className="min-h-[360px] overflow-hidden rounded-[2rem] lg:col-span-3">
            <ParallaxImage asset="aboutTeam" sizes="(min-width: 1024px) 25vw, (min-width: 768px) 50vw, 100vw" speed={0.06} className="size-full" />
          </Reveal>
          <Reveal variant="clip" delay={180} className="min-h-[360px] overflow-hidden rounded-[2rem] lg:col-span-3">
            <ParallaxImage asset="aboutDetail" sizes="(min-width: 1024px) 25vw, (min-width: 768px) 50vw, 100vw" speed={0.06} className="size-full" />
          </Reveal>
        </div>
      </section>

      <StatsBand variant="bento" tone="cream" />
      <ValuesPanels />
      <ApartBento />
      <WhyChooseScroll />
      <ApproachEditorial />

      <Testimonials />
      <ContactSection />
    </>
  )
}
