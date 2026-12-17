import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight } from './Icons'

type Variant = 'dark' | 'blue' | 'light' | 'outline' | 'outline-light'

const styles: Record<Variant, string> = {
  dark: 'bg-ink text-white hover:bg-ink-soft',
  blue: 'bg-blue text-white hover:bg-blue-dark',
  light: 'bg-white text-ink hover:bg-mist',
  outline: 'border border-ink/20 text-ink hover:border-ink',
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
  const cls = `group inline-flex items-center gap-3 whitespace-nowrap rounded-full py-2 pl-5 text-[15px] font-medium transition-colors duration-300 sm:pl-6 ${arrow ? 'pr-2' : 'pr-5 py-3 sm:pr-6'} ${styles[variant]} ${className}`
  const content = (
    <>
      <span>{children}</span>
      {arrow && (
        <span
          className={`grid size-9 place-items-center overflow-hidden rounded-full ${
            variant === 'blue' || variant === 'outline-light' || variant === 'light' ? 'bg-white text-ink' : 'bg-blue text-white'
          }`}
        >
          <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5" />
        </span>
      )}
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
