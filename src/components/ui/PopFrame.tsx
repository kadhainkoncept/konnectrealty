import type { ReactNode } from 'react'
import type { AssetKey } from '../../data/assets'
import { useParallax } from '../../hooks/useParallax'
import { Img } from './Img'

type Props = {
  asset: AssetKey
  sizes: string
  /** Panel colour classes. */
  panel?: string
  /** Where the panel starts, as a percentage of the frame height. The image rises out above it. */
  start?: number
  /** Scroll depth: how much faster than the panel the object drifts up. 0 turns it off. */
  depth?: number
  priority?: boolean
  className?: string
  /** Extra classes for the image wrapper (width, padding). */
  imgClassName?: string
  /** Contact shadow under the object. Turn off for renders cropped flush with the panel's bottom edge. */
  shadow?: boolean
  /** Optional content laid over the panel (badges, captions). */
  children?: ReactNode
}

/**
 * The "pop-out" box from the home hero: a rounded panel with a transparent 3D render
 * standing in it and rising out of its top edge. A soft contact shadow grounds the object,
 * and on scroll the object drifts slightly against the panel for depth.
 */
export function PopFrame({
  asset,
  sizes,
  panel = 'bg-mist',
  start = 32,
  depth = 0.06,
  priority,
  className = '',
  imgClassName = 'px-2 pb-6 sm:pb-10',
  shadow = true,
  children,
}: Props) {
  const ref = useParallax<HTMLDivElement>(-depth)
  return (
    <div className={`relative ${className}`}>
      <div aria-hidden className={`absolute inset-x-0 bottom-0 rounded-[2rem] sm:rounded-[2.5rem] ${panel}`} style={{ top: `${start}%` }} />
      <div className="relative">
        <div ref={ref} className={`relative will-change-transform ${imgClassName}`}>
          {shadow && (
            <span
              aria-hidden
              className="absolute inset-x-[14%] bottom-[5%] h-[7%] rounded-[50%] bg-ink/25 blur-2xl sm:bottom-[8%]"
            />
          )}
          <Img asset={asset} priority={priority} sizes={sizes} className="relative block w-full" />
        </div>
      </div>
      {children}
    </div>
  )
}
