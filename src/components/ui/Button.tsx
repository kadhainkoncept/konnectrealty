import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight } from './Icons'

type Variant = 'dark' | 'light' | 'outline' | 'outline-light'

const styles: Record<Variant, string> = {
  dark: 'bg-ink text-white hover:bg-ink-soft',
  light: 'bg-white text-ink hover:bg-cream',
  outline: 'border border-ink/80 text-ink hover:bg-ink hover:text-white',
  'outline-light': 'border border-white/70 text-white hover:bg-white hover:text-ink',
}

type Props = {
  to?: string
  href?: string
  variant?: Variant
  children: ReactNode
  className?: string
  type?: 'button' | 'submit'
  arrow?: boolean
}

/** Pill button with arrow. Internal `to`, external `href`, or a <button>. */
export function Button({ to, href, variant = 'dark', children, className = '', type = 'button', arrow = true }: Props) {
  const cls = `group inline-flex items-center gap-2.5 whitespace-nowrap rounded-full px-5 py-3.5 sm:gap-3 sm:px-7 text-base font-medium transition-colors duration-300 ${styles[variant]} ${className}`
  const content = (
    <>
      <span>{children}</span>
      {arrow && <ArrowRight className="size-5 transition-transform duration-300 group-hover:translate-x-1" />}
    </>
  )
  if (to?.startsWith('#')) href = to
  else if (to) return <Link to={to} className={cls}>{content}</Link>
  if (href)
    return (
      <a href={href} className={cls} target={href.startsWith('http') ? '_blank' : undefined} rel="noreferrer">
        {content}
      </a>
    )
  return <button type={type} className={cls}>{content}</button>
}
