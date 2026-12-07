import type { ReactNode } from 'react'
import type { AssetKey } from '../../data/assets'
import { ParallaxImage } from '../ui/ParallaxImage'
import { Reveal } from '../ui/Reveal'

type Props = {
  label: string
  strong: string
  soft?: string
  lead?: string
  image?: AssetKey
  children?: ReactNode
}

/** Inner-page hero: label, huge two-tone title, lead, then a wide parallax image. */
export function PageHero({ label, strong, soft, lead, image, children }: Props) {
  return (
    <section className="bg-white pt-40 sm:pt-48">
      <div className="container-x">
        <Reveal className="label text-sand-dark">{label}</Reveal>
        <Reveal delay={80} as="h1" className="mt-6 max-w-6xl text-[clamp(2.6rem,6.5vw,6rem)] leading-[0.98] font-semibold tracking-[-0.035em]">
          {strong} {soft && <span className="text-muted">{soft}</span>}
        </Reveal>
        {(lead || children) && (
          <div className="mt-10 grid gap-8 lg:grid-cols-12">
            {lead && (
              <Reveal delay={160} as="p" className="text-xl leading-relaxed text-ink/70 lg:col-span-7 lg:col-start-6">
                {lead}
              </Reveal>
            )}
            {children && <Reveal delay={220} className="lg:col-span-7 lg:col-start-6">{children}</Reveal>}
          </div>
        )}
      </div>
      {image && (
        <Reveal className="container-x mt-20">
          <ParallaxImage asset={image} priority speed={0.16} className="aspect-[16/10] w-full sm:aspect-[21/9]" />
        </Reveal>
      )}
    </section>
  )
}
