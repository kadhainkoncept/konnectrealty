import type { ReactNode } from 'react'

/**
 * Dark card with a soft sand-coloured light that follows the pointer
 * (the "spotlight card" pattern on 21st.dev). The light is decoration only:
 * touch and keyboard users get the same card without it.
 */
export function SpotlightCard({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <div
      onPointerMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect()
        e.currentTarget.style.setProperty('--x', `${e.clientX - r.left}px`)
        e.currentTarget.style.setProperty('--y', `${e.clientY - r.top}px`)
      }}
      className={`group relative overflow-hidden rounded-[1.75rem] border border-white/10 bg-white/[0.03] ${className}`}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100 bg-[radial-gradient(420px_circle_at_var(--x,50%)_var(--y,50%),rgba(204,182,157,0.16),transparent_65%)]"
      />
      <div className="relative">{children}</div>
    </div>
  )
}
