import { Button } from '../ui/Button'
import { ParallaxImage } from '../ui/ParallaxImage'
import { Reveal } from '../ui/Reveal'
import { TwoTone } from '../ui/TwoTone'

/** Asymmetric split band with images that move at different speeds. */
export function NriSection() {
  return (
    <section className="overflow-hidden bg-white pb-32">
      <div className="container-x grid gap-12 lg:grid-cols-12">
        <div className="flex flex-col justify-between gap-12 lg:col-span-5">
          <Reveal className="label">For NRIs &amp; Remote Owners</Reveal>
          <Reveal delay={100} className="w-2/3 lg:w-4/5">
            <ParallaxImage asset="introOwners" speed={-0.08} className="aspect-[4/5]" />
          </Reveal>
        </div>
        <div className="lg:col-span-7">
          <Reveal>
            <TwoTone strong="You live abroad." soft="Your property doesn’t have to feel far away." />
          </Reveal>
          <Reveal delay={100} className="mt-12">
            <ParallaxImage asset="processImage" speed={0.1} className="aspect-[4/3]" />
          </Reveal>
          <Reveal delay={150} className="mt-12 grid gap-8 sm:grid-cols-2">
            <p className="text-lg leading-relaxed text-ink/70">
              Many of our clients include busy professionals, NRI property owners, and real estate investors who rely on our
              team for dependable property management services in Chennai and informed real estate guidance.
            </p>
            <div>
              <p className="text-lg leading-relaxed text-ink/70">
                Owners receive clear updates about their property status, tenant matters, and maintenance work so they always
                remain informed even when they are not physically present.
              </p>
              <Button to="/property-management-services-in-chennai/" className="mt-8">
                NRI Property Management
              </Button>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
