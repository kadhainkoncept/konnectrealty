import { useId, useRef, useState, type KeyboardEvent } from 'react'
import type { Faq } from '../../data/faqs'
import { site } from '../../data/site'
import { Accordion } from '../ui/Accordion'
import { Button } from '../ui/Button'
import { Phone } from '../ui/Icons'
import { Reveal } from '../ui/Reveal'
import { TwoTone } from '../ui/TwoTone'

type Props = {
  faqs: Faq[]
  strong?: string
  soft?: string
  showAllLink?: boolean
  schemaFaqs?: Faq[] | false
  /** split: sticky heading + list (home). columns: centred heading, questions in two card columns + a help card. */
  variant?: 'split' | 'columns'
}

function FaqSchema({ faqs }: { faqs: Faq[] }) {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
  }
  return <script type="application/ld+json">{JSON.stringify(schema)}</script>
}

function HelpCard() {
  return (
    <div className="flex flex-col items-start justify-between gap-6 rounded-[1.75rem] bg-ink p-8 text-white sm:flex-row sm:items-center sm:p-10">
      <div>
        <p className="text-2xl font-medium tracking-tight">Still have questions?</p>
        <a href={site.phones[0].href} className="mt-2 inline-flex items-center gap-2 text-white/65 hover:text-white">
          <Phone className="size-4" /> {site.phones[0].label}
        </a>
      </div>
      <Button to="/contact/" variant="light">Talk to Us</Button>
    </div>
  )
}

/** `schemaFaqs`: which FAQs go into the FAQPage JSON-LD (default: these). Pass false on all but one section per page. */
export function FaqSection({
  faqs,
  strong = 'Do You Have',
  soft = 'Any Questions?',
  showAllLink = true,
  schemaFaqs = faqs,
  variant = 'split',
}: Props) {
  if (variant === 'columns') {
    // 21st.dev "dual column FAQ" pattern
    const half = Math.ceil(faqs.length / 2)
    return (
      <section className="bg-white py-28 sm:py-36">
        {schemaFaqs && <FaqSchema faqs={schemaFaqs} />}
        <div className="container-x">
          <Reveal className="mx-auto max-w-3xl text-center">
            <span className="inline-flex rounded-full border border-ink/15 px-4 py-1.5 text-sm font-medium text-sand-dark">FAQs</span>
            <TwoTone strong={strong} soft={soft} className="display-lg mt-6" />
          </Reveal>
          <div className="mt-16 grid items-start gap-6 lg:grid-cols-2">
            {[faqs.slice(0, half), faqs.slice(half)].map((col, c) => (
              <Reveal key={c} delay={c * 100} className="rounded-[1.75rem] bg-mist px-6 pt-2 pb-4 sm:px-10 [&>div]:border-t-0 [&>div>div:last-child]:border-b-0">
                <Accordion items={col} start={c * half} />
              </Reveal>
            ))}
          </div>
          <Reveal delay={150} className="mt-6">
            <HelpCard />
          </Reveal>
        </div>
      </section>
    )
  }

  return (
    <section className="bg-white py-28 sm:py-36">
      {schemaFaqs && <FaqSchema faqs={schemaFaqs} />}
      <div className="container-x grid gap-14 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <Reveal className="lg:sticky lg:top-32">
            <TwoTone strong={strong} soft={soft} className="display-lg" />
            {showAllLink && (
              <div className="mt-10">
                <Button to="/faqs/" variant="outline">All FAQs</Button>
              </div>
            )}
          </Reveal>
        </div>
        <Reveal delay={100} className="lg:col-span-8">
          <Accordion items={faqs} />
        </Reveal>
      </div>
    </section>
  )
}

/**
 * FAQ groups behind tabs (21st.dev "FAQ tabs" pattern). Every question of every tab
 * goes into one FAQPage JSON-LD, so the hidden tabs still count for search.
 */
export function FaqTabs({ groups }: { groups: { label: string; faqs: Faq[] }[] }) {
  const [tab, setTab] = useState(0)
  const id = useId()
  const tabs = useRef<(HTMLButtonElement | null)[]>([])

  const onKey = (e: KeyboardEvent) => {
    const d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0
    if (!d) return
    const next = (tab + d + groups.length) % groups.length
    setTab(next)
    tabs.current[next]?.focus()
  }

  return (
    <section className="bg-white pt-20 pb-28 sm:pb-36">
      <FaqSchema faqs={groups.flatMap((g) => g.faqs)} />
      <div className="container-x">
        <Reveal className="flex justify-center">
          <div role="tablist" aria-label="FAQ topics" onKeyDown={onKey} className="inline-flex flex-wrap justify-center gap-1 rounded-full bg-mist p-1.5">
            {groups.map((g, i) => (
              <button
                key={g.label}
                ref={(el) => {
                  tabs.current[i] = el
                }}
                type="button"
                role="tab"
                id={`${id}-t${i}`}
                aria-selected={tab === i}
                aria-controls={`${id}-p${i}`}
                tabIndex={tab === i ? 0 : -1}
                onClick={() => setTab(i)}
                className={`rounded-full px-5 py-2.5 text-sm font-medium transition-colors duration-300 sm:px-7 sm:text-base ${
                  tab === i ? 'bg-ink text-white' : 'text-ink/60 hover:text-ink'
                }`}
              >
                {g.label}
              </button>
            ))}
          </div>
        </Reveal>
        {groups.map((g, i) => (
          <div
            key={g.label}
            role="tabpanel"
            id={`${id}-p${i}`}
            aria-labelledby={`${id}-t${i}`}
            hidden={tab !== i}
            className="mx-auto mt-14 max-w-4xl"
          >
            <Accordion items={g.faqs} />
          </div>
        ))}
        <div className="mx-auto mt-14 max-w-4xl">
          <HelpCard />
        </div>
      </div>
    </section>
  )
}
