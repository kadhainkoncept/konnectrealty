import { assets, type AssetKey } from '../../data/assets'

/** Widths made by scripts/optimize_images.py (`<name>-<w>.<ext>`), offered to the browser via srcset. */
const WIDTHS = [480, 800, 1200]

/** URL of the resized copy closest to (and at least) `w` px wide, or the original. */
export function imageAt(key: AssetKey, w: number) {
  const a = assets[key]
  if (a.src.startsWith('/images/brand/')) return a.src
  const fit = WIDTHS.find((x) => x >= w && x < a.width * 0.9)
  return fit ? a.src.replace(/\.(\w+)$/, `-${fit}.$1`) : a.src
}

export function srcSet(key: AssetKey) {
  const a = assets[key]
  if (a.src.startsWith('/images/brand/')) return undefined
  const list = WIDTHS.filter((w) => w < a.width * 0.9).map((w) => `${a.src.replace(/\.(\w+)$/, `-${w}.$1`)} ${w}w`)
  return list.length ? [...list, `${a.src} ${a.width}w`].join(', ') : undefined
}
