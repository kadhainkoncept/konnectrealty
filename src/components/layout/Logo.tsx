import { Link } from 'react-router-dom'

/** "KONNECT / REALTY" wordmark, set in type so it stays sharp at any size (matches the current logo). */
export function Logo({ invert = false, className = '' }: { invert?: boolean; className?: string }) {
  return (
    <Link to="/" aria-label="Konnect Realty, home" className={`inline-flex flex-col leading-none ${className}`}>
      <span className={`text-[26px] font-bold tracking-[0.14em] ${invert ? 'text-white' : 'text-ink'}`}>KONNECT</span>
      <span className={`mt-1 text-[9px] font-semibold tracking-[0.62em] ${invert ? 'text-white/60' : 'text-sand-dark'}`}>REALTY</span>
    </Link>
  )
}
