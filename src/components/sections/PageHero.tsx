import type { ReactNode } from 'react'
import type { AssetKey } from '../../data/assets'
import { ParallaxImage } from '../ui/ParallaxImage'
import { PopFrame } from '../ui/PopFrame'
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
   * split: title and lead on the left, a 3D render rising out of a box on the right (needs `render`),
   *        image wiping in below (the "3D hero" pattern on 21st.dev).
   * center: everything centred, image in a rounded inset frame.
   */
  variant?: 'default' | 'split' | 'center'
  render?: AssetKey
  /** center only: a transparent 3D render rising out of a light box under the title (instead of `image`). */
  pop?: AssetKey
  /** The pop render is cropped at its bottom: sit it flush on the box's bottom edge. */
  popFlush?: boolean
}

const titleCls = 'text-[clamp(2.6rem,6.5vw,6rem)] leading-[1] font-normal tracking-[-0.04em]'

export function PageHero({ label, strong, soft, lead, image, children, variant = 'default', render, pop, popFlush }: Props) {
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
            <Reveal className="label text-blue">{label}</Reveal>
            <Reveal delay={80} as="h1" className={`mt-6 ${titleCls}`}>{title}</Reveal>
            {lead && <Reveal delay={160} as="p" className="mt-8 max-w-xl text-xl leading-relaxed text-ink/70">{lead}</Reveal>}
            {children && <Reveal delay={220} className="mt-10">{children}</Reveal>}
          </div>
          {render && (
            <Reveal delay={200} className="mx-auto w-full max-w-[380px] md:col-span-5 md:max-w-[500px]">
              <PopFrame asset={render} priority sizes="(min-width: 768px) 40vw, 80vw" start={40} imgClassName="mx-auto w-[86%] pb-6 sm:pb-8" />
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
          <Reveal className="mx-auto inline-flex rounded-full border border-ink/15 px-4 py-1.5 text-sm font-medium text-blue">
            {label}
          </Reveal>
          <Reveal delay={80} as="h1" className={`mx-auto mt-8 max-w-5xl ${titleCls}`}>{title}</Reveal>
          {lead && <Reveal delay={160} as="p" className="mx-auto mt-8 max-w-2xl text-xl leading-relaxed text-ink/70">{lead}</Reveal>}
          {children && <Reveal delay={220} className="mt-10 flex justify-center">{children}</Reveal>}
        </div>
        {pop && (
          <Reveal delay={240} className="container-x mx-auto mt-12 max-w-[960px] sm:mt-16">
            <PopFrame
              asset={pop}
              priority
              start={popFlush ? 42 : 36}
              shadow={!popFlush}
              depth={popFlush ? 0 : 0.06}
              sizes="(min-width: 768px) 560px, 90vw"
              imgClassName={popFlush ? 'mx-auto w-[72%] max-w-[500px]' : 'mx-auto w-[86%] max-w-[560px] pb-6 sm:pb-10'}
            />
          </Reveal>
        )}
        {image && !pop && (
          <Reveal variant="clip" className="container-x mt-16">
            <ParallaxImage asset={image} priority speed={0.16} className="aspect-[16/10] w-full rounded-[2rem] sm:aspect-[21/8]" />
          </Reveal>
        )}
      </section>
    )

  return (
    <section className="bg-white pt-40 sm:pt-48">
      <div className="container-x">
        <Reveal className="label text-blue">{label}</Reveal>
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
