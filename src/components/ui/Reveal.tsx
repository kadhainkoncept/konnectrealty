import type { CSSProperties, ElementType, ReactNode } from 'react'
import { useInView } from '../../hooks/useInView'

type Props = {
  children: ReactNode
  as?: ElementType
  delay?: number
  className?: string
  /** 'up' fades and slides up (default); 'clip' wipes the content in from the bottom (good for images). */
  variant?: 'up' | 'clip'
}

/** Reveals children when they scroll into view. */
export function Reveal({ children, as: Tag = 'div', delay = 0, className = '', variant = 'up' }: Props) {
  const [ref, inView] = useInView<HTMLElement>()
  return (
    <Tag
      ref={ref}
      className={`${variant === 'clip' ? 'reveal-clip' : 'reveal'} ${inView ? 'is-visible' : ''} ${className}`}
      style={{ '--reveal-delay': `${delay}ms` } as CSSProperties}
    >
      {children}
    </Tag>
  )
}
