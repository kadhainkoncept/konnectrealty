import type { AssetKey } from '../../data/assets'
import { useParallax } from '../../hooks/useParallax'
import { Img } from './Img'

type Props = {
  asset: AssetKey
  className?: string
  /** 0.1–0.25 feels natural. */
  speed?: number
  priority?: boolean
  decorative?: boolean
  /** CSS sizes hint for the image (default 100vw). */
  sizes?: string
}

/** Image inside a clipping frame that drifts as you scroll. */
export function ParallaxImage({ asset, className = '', speed = 0.12, priority, decorative, sizes }: Props) {
  const ref = useParallax<HTMLDivElement>(speed, 1 + speed * 1.6)
  return (
    <div className={`overflow-hidden ${/\b(absolute|fixed)\b/.test(className) ? '' : 'relative'} ${className}`}>
      <div ref={ref} className="absolute inset-0 will-change-transform">
        <Img asset={asset} sizes={sizes} priority={priority} decorative={decorative} quiet={decorative} className="size-full object-cover" />
      </div>
    </div>
  )
}
