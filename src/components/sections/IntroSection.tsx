import { homeIntro } from '../../data/content'
import { Button } from '../ui/Button'
import { Img } from '../ui/Img'
import { ScrollWords } from '../ui/ScrollWords'
import { HomeShowcase } from './HomeShowcase'
import { Reveal } from '../ui/Reveal'

const photos = ['introOwners', 'introInspection', 'introInterior', 'introPlot'] as const
/** Bento spans: one large tile, two small, one wide. */
const tiles = ['col-span-2 row-span-2', '', '', 'col-span-2']

/** "Why Konnect": label column + big two-tone statement, showcase bento, photo bento. */
export function IntroSection() {
  return (
    <section className="overflow-x-clip bg-white pt-20 pb-20 sm:pt-36 sm:pb-32">
      <div className="container-x">
        <div className="grid gap-8 lg:grid-cols-12">
          <Reveal className="label lg:col-span-5">Why Konnect</Reveal>
          <ScrollWords
            className="display-lg lg:col-span-7"
            segments={[
              { text: 'Owning property should be rewarding, not time-consuming.' },
              { text: 'For 15 years we’ve managed Chennai homes for owners who live across town and across the globe.', muted: true },
            ]}
          />
        </div>

        <div className="mt-12 sm:mt-20">
          <HomeShowcase />
        </div>

        <div className="mt-14 sm:mt-24 grid gap-10 lg:grid-cols-12">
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

        <div className="mt-16 grid auto-rows-[180px] grid-cols-2 gap-4 sm:mt-28 sm:auto-rows-[240px] lg:grid-cols-4 lg:auto-rows-[260px]">
          {photos.map((key, i) => (
            <Reveal key={key} variant="clip" delay={i * 90} className={`overflow-hidden rounded-[1.5rem] ${tiles[i]}`}>
              <Img
                asset={key}
                sizes={i === 0 ? '(min-width: 1024px) 50vw, 100vw' : '(min-width: 1024px) 25vw, 50vw'}
                className="size-full object-cover transition-transform duration-1000 ease-[var(--ease-out-soft)] hover:scale-105"
              />
            </Reveal>
          ))}
        </div>

        <ScrollWords
          className="mx-auto mt-14 sm:mt-24 max-w-3xl text-center text-[clamp(1.4rem,2.3vw,2rem)] leading-snug font-medium tracking-[-0.02em]"
          segments={[
            { text: 'Tenants. Rent. Repairs. Paperwork.' },
            { text: 'We handle the details, so your property stays secure, well-maintained and profitable.', muted: true },
          ]}
        />
      </div>
    </section>
  )
}
