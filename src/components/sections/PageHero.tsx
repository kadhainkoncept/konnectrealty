import type { ReactNode } from 'react'
import type { AssetKey } from '../../data/assets'
import { ParallaxImage } from '../ui/ParallaxImage'
import { RenderCard } from '../ui/RenderCard'
import { Reveal } from '../ui/Reveal'

type Props = {
  label: string
  strong: string
  soft?: string
  lead?: string
  image?: AssetKey
  children?: ReactNode
  /**
   * default: title, lead to the right, wide image below.
   * split: title and lead on the left, a 3D render card on the right (needs `render`),
   *        image wiping in below (the "3D hero" pattern on 21st.dev).
   * center: everything centred, image in a rounded inset frame.
   */
  variant?: 'default' | 'split' | 'center'
  render?: AssetKey
}

const titleCls = 'text-[clamp(2.6rem,6.5vw,6rem)] leading-[0.98] font-semibold tracking-[-0.035em]'

export function PageHero({ label, strong, soft, lead, image, children, variant = 'default', render }: Props) {
  const title = (
    <>
      {strong} {soft && <span className="text-muted">{soft}</span>}
    </>
  )

  if (variant === 'split')
    return (
      <section className="bg-white pt-36 sm:pt-44">
        <div className="container-x grid items-center gap-12 md:grid-cols-12 md:gap-8 lg:gap-12">
          <div className="md:col-span-7">
            <Reveal className="label text-sand-dark">{label}</Reveal>
            <Reveal delay={80} as="h1" className={`mt-6 ${titleCls}`}>{title}</Reveal>
            {lead && <Reveal delay={160} as="p" className="mt-8 max-w-xl text-xl leading-relaxed text-ink/70">{lead}</Reveal>}
            {children && <Reveal delay={220} className="mt-10">{children}</Reveal>}
          </div>
          {render && (
            <Reveal delay={200} className="mx-auto w-full max-w-[340px] md:col-span-5 md:max-w-[460px]">
              <RenderCard asset={render} />
            </Reveal>
          )}
        </div>
        {image && (
          <Reveal variant="clip" className="container-x mt-12 sm:mt-20">
            <ParallaxImage asset={image} priority speed={0.16} className="aspect-[16/10] w-full rounded-[2rem] sm:aspect-[21/9]" />
          </Reveal>
        )}
      </section>
    )

  if (variant === 'center')
    return (
      <section className="bg-white pt-40 text-center sm:pt-48">
        <div className="container-x">
          <Reveal className="mx-auto inline-flex rounded-full border border-ink/15 px-4 py-1.5 text-sm font-medium text-sand-dark">
            {label}
          </Reveal>
          <Reveal delay={80} as="h1" className={`mx-auto mt-8 max-w-5xl ${titleCls}`}>{title}</Reveal>
          {lead && <Reveal delay={160} as="p" className="mx-auto mt-8 max-w-2xl text-xl leading-relaxed text-ink/70">{lead}</Reveal>}
          {children && <Reveal delay={220} className="mt-10 flex justify-center">{children}</Reveal>}
        </div>
        {image && (
          <Reveal variant="clip" className="container-x mt-16">
            <ParallaxImage asset={image} priority speed={0.16} className="aspect-[16/10] w-full rounded-[2rem] sm:aspect-[21/8]" />
          </Reveal>
        )}
      </section>
    )

  return (
    <section className="bg-white pt-40 sm:pt-48">
      <div className="container-x">
        <Reveal className="label text-sand-dark">{label}</Reveal>
        <Reveal delay={80} as="h1" className={`mt-6 max-w-6xl ${titleCls}`}>{title}</Reveal>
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
        <Reveal className="container-x mt-12 sm:mt-20">
          <ParallaxImage asset={image} priority speed={0.16} className="aspect-[16/10] w-full sm:aspect-[21/9]" />
        </Reveal>
      )}
    </section>
  )
}
