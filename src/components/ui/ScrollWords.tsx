import type { ElementType } from 'react'
import { useViewportProgress } from '../../hooks/useViewportProgress'

type Segment = { text: string; muted?: boolean }

type Props = {
  segments: Segment[]
  as?: ElementType
  className?: string
}

/**
 * Text that lights up word by word as it scrolls up the screen
 * (the "text reveal" pattern on 21st.dev / Magic UI, without framer-motion).
 * The words are real text, so screen readers and search engines read the whole sentence.
 * With reduced motion every word is shown at full strength.
 */
export function ScrollWords({ segments, as: Tag = 'p', className = '' }: Props) {
  const words = segments.flatMap((s) => s.text.split(/\s+/).filter(Boolean).map((w) => ({ w, muted: s.muted })))

  const ref = useViewportProgress<HTMLElement>(
    (p, el) => {
      const spans = el.querySelectorAll<HTMLElement>('[data-w]')
      const n = spans.length
      // Spread the words over the progress range, with a short fade per word.
      spans.forEach((s, i) => {
        const t = Math.min(1, Math.max(0, p * (n + 3) - i) / 3)
        s.style.opacity = String(0.14 + 0.86 * t)
      })
    },
    { start: 0.92, end: 0.3 },
  )

  return (
    <Tag ref={ref} className={className}>
      {words.map(({ w, muted }, i) => (
        <span key={i} data-w className={`transition-opacity duration-150 ${muted ? 'text-muted' : ''}`} style={{ opacity: 0.14 }}>
          {w}
          {i < words.length - 1 ? ' ' : ''}
        </span>
      ))}
    </Tag>
  )
}
