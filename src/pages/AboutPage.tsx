import { PageHero } from '../components/sections/PageHero'
import { StatsBand } from '../components/sections/StatsBand'
import { Testimonials } from '../components/sections/Testimonials'
import { PopFrame } from '../components/ui/PopFrame'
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

      {/* Who we are: the story beside the Konnect team rising out of a light box */}
      <section className="bg-white py-20 sm:py-32">
        <div className="container-x grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-6">
            <Reveal className="label text-blue">Who We Are</Reveal>
            <ScrollWords
              segments={[{ text: aboutWhoWeAre[0] }]}
              className="mt-5 text-[clamp(1.2rem,1.7vw,1.55rem)] leading-snug tracking-[-0.015em]"
            />
            {aboutWhoWeAre.slice(1).map((p, i) => (
              <Reveal key={i} delay={i * 80} as="p" className="mt-6 text-lg leading-relaxed text-ink/60">{p}</Reveal>
            ))}
          </div>
          <Reveal delay={120} className="mx-auto w-full max-w-[520px] lg:col-span-6 lg:max-w-none">
            <PopFrame asset="popTeam" panel="bg-sky" start={30} sizes="(min-width: 1024px) 40vw, 90vw" imgClassName="mx-auto w-[78%] max-w-[460px] pb-6 sm:pb-8" />
          </Reveal>
        </div>
      </section>

      <ValuesPanels />
      <StatsBand variant="bento" tone="cream" />
      <ApartBento />
      <WhyChooseScroll />
      <ApproachEditorial />

      <Testimonials />
    </>
  )
}
