import { ContactSection } from '../components/sections/ContactSection'
import { CtaBand } from '../components/sections/CtaBand'
import { PageHero } from '../components/sections/PageHero'
import { StatsBand } from '../components/sections/StatsBand'
import { Testimonials } from '../components/sections/Testimonials'
import { ParallaxImage } from '../components/ui/ParallaxImage'
import { Reveal } from '../components/ui/Reveal'
import { Seo } from '../components/ui/Seo'
import { TwoTone } from '../components/ui/TwoTone'
import { aboutWhoWeAre, approach, coreValues, differentiators, whyChoose } from '../data/content'
import { site } from '../data/site'

export default function AboutPage() {
  return (
    <>
      <Seo
        title="About Konnect Realty | 15+ Years of Property Management in Chennai"
        description="Konnect Realty is a Chennai based property management and real estate company helping homeowners, landlords, NRIs and investors manage, maintain and grow their property assets."
      />
      <PageHero label="About Us" strong="Reliable Management" soft="for Valuable Properties." image="aboutHero" />

      {/* Who we are */}
      <section className="bg-white py-28 sm:py-36">
        <div className="container-x grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Reveal className="label">Who We Are</Reveal>
            <Reveal delay={100} className="mt-12 w-4/5">
              <ParallaxImage asset="aboutTeam" speed={-0.06} className="aspect-[4/5]" />
            </Reveal>
          </div>
          <div className="lg:col-span-7">
            <Reveal as="p" className="display-md">{aboutWhoWeAre[0]}</Reveal>
            {aboutWhoWeAre.slice(1).map((p, i) => (
              <Reveal key={i} delay={i * 80} as="p" className="mt-8 text-xl leading-relaxed text-ink/65">{p}</Reveal>
            ))}
            <Reveal delay={150} className="mt-14">
              <ParallaxImage asset="aboutDetail" speed={0.08} className="aspect-[4/3]" />
            </Reveal>
          </div>
        </div>
      </section>

      <StatsBand />

      {/* Core values */}
      <section className="bg-ink py-28 text-white sm:py-36">
        <div className="container-x">
          <Reveal><TwoTone strong="Our Core" soft="Values." invert /></Reveal>
          <div className="mt-16 grid border-t border-white/15 md:grid-cols-2 lg:grid-cols-5">
            {coreValues.map((v, i) => (
              <Reveal key={v.title} delay={i * 80} className={`border-b border-white/15 py-10 md:pr-8 ${i ? 'lg:border-l lg:pl-8' : ''}`}>
                <span className="text-sm text-white/40">{String(i + 1).padStart(2, '0')}</span>
                <h3 className="mt-8 text-2xl font-medium tracking-tight">{v.title}</h3>
                <p className="mt-4 leading-relaxed text-white/60">{v.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* What sets us apart */}
      <section className="bg-white py-28 sm:py-36">
        <div className="container-x grid gap-14 lg:grid-cols-12">
          <Reveal className="lg:col-span-5"><TwoTone strong="What Sets" soft="Us Apart." /></Reveal>
          <ul className="grid gap-x-10 sm:grid-cols-2 lg:col-span-7">
            {differentiators.map((d, i) => (
              <Reveal as="li" key={d.title} delay={(i % 2) * 80} className="border-t border-ink/15 py-8">
                <h3 className="text-xl font-medium tracking-tight">{d.title}</h3>
                <p className="mt-3 text-ink/60">{d.text}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* Why owners choose us */}
      <section className="bg-mist py-28 sm:py-36">
        <div className="container-x">
          <div className="grid gap-10 lg:grid-cols-12">
            <Reveal className="lg:col-span-5"><TwoTone strong="Why Property Owners" soft="Choose Konnect Realty." /></Reveal>
            <Reveal delay={100} as="p" className="text-xl leading-relaxed text-ink/65 lg:col-span-6 lg:col-start-7">{whyChoose.lead}</Reveal>
          </div>
          <div className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {whyChoose.items.map((w, i) => (
              <Reveal key={w.title} delay={i * 80} className="flex flex-col bg-white p-8">
                <span className="grid size-11 place-items-center rounded-full border border-ink text-sm">{i + 1}</span>
                <h3 className="mt-10 text-xl font-medium tracking-tight">{w.title}</h3>
                <p className="mt-4 leading-relaxed text-ink/60">{w.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Approach */}
      <section className="bg-white py-28 sm:py-36">
        <div className="container-x grid gap-14 lg:grid-cols-12">
          <Reveal className="label lg:col-span-5">Our Approach to Property Management and Real Estate</Reveal>
          <div className="space-y-8 lg:col-span-7">
            {approach.map((p, i) => (
              <Reveal key={i} delay={i * 60} as="p" className={i === 0 ? 'display-md' : 'text-lg leading-relaxed text-ink/65'}>{p}</Reveal>
            ))}
            <Reveal className="!mt-14 inline-flex items-center gap-4 rounded-full border border-ink/15 px-6 py-3 text-sm font-medium">
              <span className="size-2 rounded-full bg-sand-dark" /> {site.membership}
            </Reveal>
          </div>
        </div>
      </section>

      <Testimonials />
      <CtaBand strong="Let’s talk about" soft="your property." />
      <ContactSection />
    </>
  )
}
