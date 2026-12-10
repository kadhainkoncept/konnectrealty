import { assets, type AssetKey } from '../../data/assets'
import { Img } from './Img'
import { TiltCard, TiltLayer } from './TiltCard'

type Props = {
  asset: AssetKey
  label?: string
  className?: string
}

/**
 * A 3D render from the old site on a cream stage, in a tilt card: it leans with the mouse,
 * flattens as it scrolls in, and the model floats above the card. Renders without
 * transparency (the villa) blend in through a soft radial mask.
 */
export function RenderCard({ asset, label, className = '' }: Props) {
  const cutout = 'transparent' in assets[asset] && assets[asset].transparent
  return (
    <TiltCard max={12} scrollTilt={12} className={`aspect-square rounded-[2rem] ${className}`}>
      <div aria-hidden className="absolute inset-0 rounded-[2rem] bg-[radial-gradient(circle_at_50%_42%,#fbefe1,#f4e0c8_58%,#e6c8a4)]" />
      <div aria-hidden className="absolute inset-x-[18%] bottom-[14%] h-[12%] rounded-[50%] bg-[#8a7458]/25 blur-2xl" />
      <TiltLayer depth={50} className="absolute inset-0 grid place-items-center">
        <Img
          asset={asset}
          sizes="(min-width: 1024px) 30vw, 70vw"
          className={
            cutout
              ? 'animate-float max-h-[80%] w-[80%] max-w-[380px] object-contain drop-shadow-[0_28px_26px_rgba(110,80,40,0.28)]'
              : 'animate-float size-full rounded-[2rem] object-cover [mask-image:radial-gradient(closest-side,#000_78%,transparent)]'
          }
        />
      </TiltLayer>
      {label && (
        <TiltLayer depth={80} className="absolute bottom-5 left-5">
          <span className="rounded-full bg-ink px-4 py-2 text-sm font-medium text-white shadow-lg">{label}</span>
        </TiltLayer>
      )}
    </TiltCard>
  )
}
