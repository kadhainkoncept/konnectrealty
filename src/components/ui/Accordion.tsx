import { useId, useState } from 'react'
import type { Faq } from '../../data/faqs'
import { Plus } from './Icons'

/** Accessible FAQ accordion; one item open at a time. */
export function Accordion({ items, invert, start = 0 }: { items: Faq[]; invert?: boolean; /** Numbering offset, and closed by default when > 0. */ start?: number }) {
  const [open, setOpen] = useState<number | null>(start ? null : 0)
  const id = useId()
  const line = invert ? 'border-white/15' : 'border-ink/15'

  return (
    <div className={`border-t ${line}`}>
      {items.map((item, i) => {
        const isOpen = open === i
        return (
          <div key={item.q} className={`border-b ${line}`}>
            <h3>
              <button
                type="button"
                id={`${id}-q${i}`}
                aria-expanded={isOpen}
                aria-controls={`${id}-a${i}`}
                onClick={() => setOpen(isOpen ? null : i)}
                className="flex w-full items-start gap-6 py-6 text-left text-lg font-medium tracking-[-0.01em] sm:text-xl"
              >
                <span className={`w-8 shrink-0 pt-1 text-sm ${invert ? 'text-white/40' : 'text-muted'}`}>
                  {String(start + i + 1).padStart(2, '0')}
                </span>
                <span className="flex-1">{item.q}</span>
                <Plus className={`mt-1 size-6 shrink-0 transition-transform duration-500 ${isOpen ? 'rotate-45' : ''}`} />
              </button>
            </h3>
            <div
              id={`${id}-a${i}`}
              role="region"
              aria-labelledby={`${id}-q${i}`}
              className={`grid transition-[grid-template-rows] duration-500 ease-[var(--ease-out-soft)] ${isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}
            >
              <div className="overflow-hidden">
                <p className={`pb-7 pl-14 pr-10 text-base leading-relaxed ${invert ? 'text-white/70' : 'text-ink/70'}`}>{item.a}</p>
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}
