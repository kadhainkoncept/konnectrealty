import type { CSSProperties, ElementType, ReactNode } from 'react'
import { useInView } from '../../hooks/useInView'

type Props = {
  children: ReactNode
  as?: ElementType
  delay?: number
  className?: string
}

/** Fades + slides children up when they scroll into view. */
export function Reveal({ children, as: Tag = 'div', delay = 0, className = '' }: Props) {
  const [ref, inView] = useInView<HTMLElement>()
  return (
    <Tag
      ref={ref}
      className={`reveal ${inView ? 'is-visible' : ''} ${className}`}
      style={{ '--reveal-delay': `${delay}ms` } as CSSProperties}
    >
      {children}
    </Tag>
  )
}
