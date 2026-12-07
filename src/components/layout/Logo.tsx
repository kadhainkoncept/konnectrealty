import { useState } from 'react'
import { Link } from 'react-router-dom'
import { assets } from '../../data/assets'

/**
 * Shows the logo image from /public/images/brand (dark version on light
 * backgrounds, white version when `invert`). Until those files exist, it falls
 * back to a text wordmark matching the current "KONNECT" logo.
 */
export function Logo({ invert = false, className = '' }: { invert?: boolean; className?: string }) {
  const [failed, setFailed] = useState(false)
  const logo = invert ? assets.logoLight : assets.logoDark

  return (
    <Link to="/" aria-label="Konnect Realty, home" className={`inline-flex flex-col leading-none ${className}`}>
      {failed ? (
        <>
          <span className={`text-[26px] font-bold tracking-[0.14em] ${invert ? 'text-white' : 'text-ink'}`}>KONNECT</span>
          <span className={`mt-1 text-[9px] font-semibold tracking-[0.62em] ${invert ? 'text-white/60' : 'text-sand-dark'}`}>
            REALTY
          </span>
        </>
      ) : (
        <img src={logo.src} alt="" width={logo.width} height={logo.height} onError={() => setFailed(true)} className="h-10 w-auto" />
      )}
    </Link>
  )
}
