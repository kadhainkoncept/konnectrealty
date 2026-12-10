import { useState, type CSSProperties } from 'react'
import { assets, type AssetKey } from '../../data/assets'
import { srcSet } from './imageUrl'

type Props = {
  asset: AssetKey
  className?: string
  style?: CSSProperties
  /** Eager-load above-the-fold images. */
  priority?: boolean
  /** Use when the image is decorative (overrides manifest alt). */
  decorative?: boolean
  /** How wide the image shows (CSS sizes), so the browser picks a small enough copy. Default 100vw. */
  sizes?: string
  /** Placeholder shows only a small corner tag over a transparent box (for layered scenes). */
  quiet?: boolean
}

/**
 * Renders an image from the asset manifest. If the file isn't in /public yet
 * (or fails to load), shows a soft placeholder (labelled with the expected filename in dev only)
 * and size, so it's obvious which ChatGPT image goes where.
 */
export function Img({ asset, className = '', style, priority, decorative, sizes, quiet }: Props) {
  const a = assets[asset]
  const [failed, setFailed] = useState(false)
  // Placeholders need a positioning context, unless the caller already positions them.
  const pos = /\b(absolute|fixed|sticky)\b/.test(className) ? '' : 'relative'

  if (failed && quiet) {
    return (
      <div aria-hidden style={style} className={`${className} ${pos}`}>
        {import.meta.env.DEV && <span className="absolute bottom-3 left-3 rounded bg-ink/60 px-2 py-1 font-mono text-[10px] text-white/80">
          {a.src.replace('/images/', '')} · {a.width}×{a.height}
        </span>}
      </div>
    )
  }

  if (failed) {
    const transparent = 'transparent' in a && a.transparent
    return (
      <div
        role={decorative ? undefined : 'img'}
        aria-label={decorative ? undefined : a.alt}
        aria-hidden={decorative || undefined}
        style={style}
        className={`${className} ${pos} flex items-center justify-center overflow-hidden ${
          transparent
            ? 'border-2 border-dashed border-ink/20 bg-white/30'
            : 'bg-[linear-gradient(135deg,#e9e1d5,#d8cab7_55%,#c4b29a)]'
        }`}
      >
        {import.meta.env.DEV && <span className="pointer-events-none m-3 max-w-[90%] rounded-md bg-ink/75 px-3 py-2 text-center font-mono text-[11px] leading-snug text-white/90 backdrop-blur-sm">
          {a.src.replace('/images/', '')}
          <br />
          <span className="text-white/60">
            {a.width}×{a.height}
            {transparent ? ' · transparent PNG' : ''}
          </span>
        </span>}
      </div>
    )
  }

  return (
    <img
      src={a.src}
      srcSet={srcSet(asset)}
      sizes={sizes ?? '100vw'}
      width={a.width}
      height={a.height}
      alt={decorative ? '' : a.alt}
      loading={priority ? 'eager' : 'lazy'}
      decoding="async"
      fetchPriority={priority ? 'high' : undefined}
      onError={() => setFailed(true)}
      className={className}
      style={style}
    />
  )
}
