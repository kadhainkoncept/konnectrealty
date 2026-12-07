import type { ElementType } from 'react'

type Props = {
  strong: string
  soft?: string
  as?: ElementType
  className?: string
  /** For dark backgrounds. */
  invert?: boolean
}

/** Signature two-tone headline: first phrase solid, the rest muted. */
export function TwoTone({ strong, soft, as: Tag = 'h2', className = 'display-lg', invert }: Props) {
  return (
    <Tag className={className}>
      <span className={invert ? 'text-white' : 'text-ink'}>{strong}</span>
      {soft && <span className={invert ? 'text-white/45' : 'text-muted'}> {soft}</span>}
    </Tag>
  )
}
