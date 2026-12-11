import { assets, type AssetKey } from '../../data/assets'
import { Img } from './Img'

type Props = {
  asset: AssetKey
  label?: string
  className?: string
}

/**
 * A 3D render from the old site on a flat cream tile. The model lifts slightly on hover.
 * Renders without transparency (the villa) blend in through a soft radial mask.
 */
export function RenderCard({ asset, label, className = '' }: Props) {
  const cutout = 'transparent' in assets[asset] && assets[asset].transparent
  return (
    <div className={`group relative grid aspect-square place-items-center overflow-hidden rounded-[2rem] bg-[radial-gradient(circle_at_50%_42%,#fbefe1,#f4e0c8_60%,#e9cdab)] ${className}`}>
      <Img
        asset={asset}
        sizes="(min-width: 1024px) 30vw, 70vw"
        className={`transition-transform duration-700 ease-[var(--ease-out-soft)] group-hover:-translate-y-1.5 ${
          cutout
            ? 'max-h-[78%] w-[78%] max-w-[380px] object-contain drop-shadow-[0_24px_22px_rgba(110,80,40,0.22)]'
            : 'size-full object-cover [mask-image:radial-gradient(closest-side,#000_78%,transparent)]'
        }`}
      />
      {label && <span className="absolute bottom-5 left-5 rounded-full bg-ink px-4 py-2 text-sm font-medium text-white">{label}</span>}
    </div>
  )
}
