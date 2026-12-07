import { homeIntro } from '../../data/content'
import { Button } from '../ui/Button'
import { Img } from '../ui/Img'
import { ParallaxImage } from '../ui/ParallaxImage'
import { Reveal } from '../ui/Reveal'

const photos = ['introOwners', 'introInspection', 'introInterior', 'introPlot'] as const

/** "Why Konnect": label column + big two-tone statement, wide parallax image, photo row. */
export function IntroSection() {
  return (
    <section className="bg-white pt-28 pb-32 sm:pt-36">
      <div className="container-x">
        <div className="grid gap-8 lg:grid-cols-12">
          <Reveal className="label lg:col-span-5">Why Konnect</Reveal>
          <Reveal delay={100} className="lg:col-span-7">
            <p className="display-lg">
              Owning property should be rewarding, not time-consuming.{' '}
              <span className="text-muted">
                For 15 years we’ve managed Chennai homes for owners who live across town and across the globe.
              </span>
            </p>
          </Reveal>
        </div>

        <Reveal className="mt-20">
          <ParallaxImage asset="nriBand" speed={0.14} className="aspect-[16/9] w-full rounded-sm sm:aspect-[21/9]" />
        </Reveal>

        <div className="mt-24 grid gap-10 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <h2 className="display-md max-w-md">{homeIntro.title}</h2>
          </Reveal>
          <div className="space-y-6 text-lg leading-relaxed text-ink/70 lg:col-span-7">
            {homeIntro.paragraphs.map((p, i) => (
              <Reveal key={i} delay={i * 80} as="p">{p}</Reveal>
            ))}
            <Reveal delay={200} className="pt-4">
              <Button to="/about/" variant="outline">Learn More</Button>
            </Reveal>
          </div>
        </div>

        <div className="mt-28 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
          {photos.map((key, i) => (
            <Reveal key={key} delay={i * 90} className={i % 2 ? 'lg:mt-16' : ''}>
              <Img asset={key} className="aspect-[4/5] w-full object-cover" />
            </Reveal>
          ))}
        </div>

        <Reveal className="mx-auto mt-24 max-w-3xl text-center">
          <p className="text-[clamp(1.4rem,2.3vw,2rem)] leading-snug font-medium tracking-[-0.02em]">
            Tenants. Rent. Repairs. Paperwork.{' '}
            <span className="text-muted">We handle the details, so your property stays secure, well-maintained and profitable.</span>
          </p>
        </Reveal>
      </div>
    </section>
  )
}
