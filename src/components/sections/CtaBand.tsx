import type { AssetKey } from '../../data/assets'
import { Button } from '../ui/Button'
import { ParallaxImage } from '../ui/ParallaxImage'
import { Reveal } from '../ui/Reveal'

type Props = {
  strong: string
  soft?: string
  text?: string
  image?: AssetKey
  button?: { label: string; to: string }
  /** full: full-bleed image, centred (home). inset: rounded card, text bottom-left, a giant word band scrolling across. */
  variant?: 'full' | 'inset'
  /** Words for the scrolling band in the inset variant. */
  marquee?: string[]
}

/** Full-bleed parallax image with a dark veil and centred two-tone headline. */
export function CtaBand({
  strong,
  soft,
  text,
  image = 'closingBg',
  button = { label: 'Grab Your Free Property Evaluation', to: '/contact/' },
  variant = 'full',
  marquee = ['Your Property', 'Our Responsibility'],
}: Props) {
  if (variant === 'inset') {
    // The band is decorative (aria-hidden); the second copy makes the loop seamless.
    const band = marquee.flatMap((w) => [w, '✦'])
    return (
      <section className="bg-white py-20 sm:py-28">
        <div className="container-x">
          <div className="relative isolate flex min-h-[78svh] flex-col justify-between overflow-hidden rounded-[2rem] bg-ink text-white">
            <ParallaxImage asset={image} speed={0.18} decorative className="absolute inset-0 -z-10" />
            <div className="absolute inset-0 -z-10 bg-gradient-to-t from-ink via-ink/70 to-ink/35" />
            {/* 21st.dev "CTA with text marquee" pattern */}
            <div aria-hidden className="overflow-hidden pt-10 select-none sm:pt-14">
              <div className="flex w-max animate-marquee" style={{ animationDuration: '38s' }}>
                {[0, 1].map((k) => (
                  <div key={k} className="flex shrink-0 items-center gap-10 pr-10">
                    {band.map((w, i) => (
                      <span key={i} className={`text-[clamp(3.5rem,10vw,9rem)] leading-none font-semibold tracking-[-0.04em] whitespace-nowrap ${w === '✦' ? 'text-sand/60 text-[clamp(1.5rem,3vw,3rem)]' : 'text-white/15'}`}>
                        {w}
                      </span>
                    ))}
                  </div>
                ))}
              </div>
            </div>
            <div className="grid gap-8 p-8 sm:p-12 lg:grid-cols-12 lg:items-end lg:p-16">
              <div className="lg:col-span-8">
                <Reveal>
                  <h2 className="display-lg max-w-3xl">
                    {strong} {soft && <span className="text-white/55">{soft}</span>}
                  </h2>
                </Reveal>
                {text && (
                  <Reveal delay={100}>
                    <p className="mt-6 max-w-xl text-lg text-white/75">{text}</p>
                  </Reveal>
                )}
              </div>
              <Reveal delay={180} className="lg:col-span-4 lg:flex lg:justify-end">
                <Button to={button.to} variant="light">{button.label}</Button>
              </Reveal>
            </div>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section className="relative isolate flex min-h-[90svh] items-center overflow-hidden bg-ink text-white">
      <ParallaxImage asset={image} speed={0.2} decorative className="absolute inset-0 -z-10" />
      <div className="absolute inset-0 -z-10 bg-ink/60" />
      <div className="container-x py-20 sm:py-28 text-center">
        <Reveal>
          <h2 className="display-lg mx-auto max-w-5xl">
            {strong} {soft && <span className="text-white/60">{soft}</span>}
          </h2>
        </Reveal>
        {text && (
          <Reveal delay={100}>
            <p className="mx-auto mt-6 max-w-2xl text-lg text-white/75">{text}</p>
          </Reveal>
        )}
        <Reveal delay={180} className="mt-10">
          <Button to={button.to} variant="light">{button.label}</Button>
        </Reveal>
      </div>
    </section>
  )
}
