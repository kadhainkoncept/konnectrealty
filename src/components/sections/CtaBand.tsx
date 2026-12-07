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
}

/** Full-bleed parallax image with a dark veil and centred two-tone headline. */
export function CtaBand({
  strong,
  soft,
  text,
  image = 'closingBg',
  button = { label: 'Grab Your Free Property Evaluation', to: '/contact/' },
}: Props) {
  return (
    <section className="relative isolate flex min-h-[90svh] items-center overflow-hidden bg-ink text-white">
      <ParallaxImage asset={image} speed={0.2} decorative className="absolute inset-0 -z-10" />
      <div className="absolute inset-0 -z-10 bg-ink/60" />
      <div className="container-x py-28 text-center">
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
