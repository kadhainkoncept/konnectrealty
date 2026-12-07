import { useLocation } from 'react-router-dom'
import { assets } from '../../data/assets'
import { site } from '../../data/site'

/** React 19 hoists <title>/<meta>/<link> into <head> automatically. */
export function Seo({ title, description }: { title: string; description: string }) {
  const { pathname } = useLocation()
  const url = `${site.url}${pathname}`
  return (
    <>
      <title>{title}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={url} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={url} />
      <meta property="og:type" content="website" />
      <meta property="og:image" content={`${site.url}${assets.ogImage.src}`} />
      <meta name="twitter:card" content="summary_large_image" />
    </>
  )
}
