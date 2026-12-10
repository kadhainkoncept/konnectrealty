import { services } from '../../data/services'
import { Button } from '../ui/Button'
import { Check } from '../ui/Icons'
import { Img } from '../ui/Img'
import { ParallaxImage } from '../ui/ParallaxImage'
import { Reveal } from '../ui/Reveal'
import { TiltCard, TiltLayer } from '../ui/TiltCard'
import { TwoTone } from '../ui/TwoTone'

/** Asymmetric split band with images that move at different speeds. */
export function NriSection() {
  return (
    <section className="overflow-hidden bg-white pb-20 sm:pb-32">
      <div className="container-x grid gap-12 lg:grid-cols-12">
        <div className="flex flex-col justify-between gap-12 lg:col-span-5">
          <Reveal className="label">For NRIs &amp; Remote Owners</Reveal>
          <Reveal variant="clip" delay={100} className="w-2/3 md:w-1/2 lg:w-4/5">
            <ParallaxImage asset="introOwners" sizes="(min-width: 1024px) 30vw, 60vw" speed={-0.08} className="aspect-[4/5]" />
          </Reveal>
        </div>
        <div className="lg:col-span-7">
          <Reveal>
            <TwoTone strong="You live abroad." soft="Your property doesn’t have to feel far away." />
          </Reveal>
          <Reveal delay={100} className="mt-12">
            <NriCard />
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

/** Offering titles, verbatim from the Property Management page. */
const chips = [
  { title: services[0].offerings[1].title, pos: 'left-[5%] top-[7%]', depth: 70 },
  { title: services[0].offerings[3].title, pos: 'right-[5%] top-[40%] sm:top-[34%]', depth: 55 },
  { title: services[0].offerings[0].title, pos: 'left-[7%] bottom-[7%]', depth: 85 },
]

/** The NRI-with-tablet render from the old site in a 3D tilt card, with service chips floating at different depths. */
function NriCard() {
  return (
    <TiltCard scrollTilt={14} max={9} className="aspect-[4/5] rounded-[2rem] sm:aspect-[4/3]">
      <div aria-hidden className="absolute inset-0 rounded-[2rem] bg-[linear-gradient(150deg,#fff3e4_0%,#ffe4c4_45%,#e9cfae_100%)]" />
      <div aria-hidden className="absolute inset-[12%] rounded-full bg-white/50 blur-3xl" />
      <TiltLayer depth={35} className="absolute inset-0 grid place-items-center">
        <Img asset="isoNri" sizes="(min-width: 1024px) 35vw, 80vw" className="animate-float w-[80%] max-w-[440px] drop-shadow-[0_30px_30px_rgba(110,80,40,0.25)]" />
      </TiltLayer>
      {chips.map((c) => (
        <TiltLayer key={c.title} depth={c.depth} className={`absolute ${c.pos}`}>
          <span className="flex max-w-[13rem] items-center gap-2.5 rounded-2xl bg-white/90 px-3.5 py-2.5 text-xs leading-tight font-medium text-ink shadow-[0_14px_30px_rgba(28,25,21,0.14)] backdrop-blur sm:text-sm">
            <span className="grid size-6 shrink-0 place-items-center rounded-full bg-ink text-white">
              <Check className="size-3.5" strokeWidth={2.4} />
            </span>
            {c.title}
          </span>
        </TiltLayer>
      ))}
    </TiltCard>
  )
}
