import { assets, type AssetKey } from '../../data/assets'
import { Img } from './Img'

type Props = {
  asset: AssetKey
  label?: string
  className?: string
}

/**
 * An illustration on a flat light tile; it lifts slightly on hover.
 * Images without transparency blend in through a soft radial mask.
 */
export function RenderCard({ asset, label, className = '' }: Props) {
  const cutout = 'transparent' in assets[asset] && assets[asset].transparent
  return (
    <div className={`group relative grid aspect-square place-items-center overflow-hidden rounded-[2rem] bg-mist ${className}`}>
      <Img
        asset={asset}
        sizes="(min-width: 1024px) 30vw, 70vw"
        className={`transition-transform duration-700 ease-[var(--ease-out-soft)] group-hover:-translate-y-1.5 ${
          cutout
            ? 'max-h-[86%] w-[86%] max-w-[460px] object-contain'
            : 'size-full object-cover [mask-image:radial-gradient(closest-side,#000_78%,transparent)]'
        }`}
      />
      {label && <span className="absolute bottom-5 left-5 rounded-full bg-ink px-4 py-2 text-sm font-medium text-white">{label}</span>}
    </div>
  )
}
