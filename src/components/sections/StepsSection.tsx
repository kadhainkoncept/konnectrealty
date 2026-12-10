import { useViewportProgress } from '../../hooks/useViewportProgress'
import { Button } from '../ui/Button'
import { Reveal } from '../ui/Reveal'
import { TwoTone } from '../ui/TwoTone'

type Props = {
  strong: string
  soft?: string
  steps: { title: string; text: string }[]
  cta?: { label: string; to: string }
  label?: string
  /** rail: sticky heading + vertical list (home). timeline: centred heading + horizontal track of numbered nodes. */
  variant?: 'rail' | 'timeline'
}

/** Sticky heading on the left, numbered steps with two-tone text on the right. */
export function StepsSection(props: Props) {
  return props.variant === 'timeline' ? <StepsTimeline {...props} /> : <StepsRail {...props} />
}

function StepsRail({ strong, soft, steps, cta, label = 'How it works:' }: Props) {
  // A line fills down the list as you scroll, and each step number lights up as it's reached.
  const list = useViewportProgress<HTMLOListElement>(
    (p, el) => {
      el.querySelector<HTMLElement>('[data-fill]')!.style.transform = `scaleY(${p})`
      el.querySelectorAll<HTMLElement>('[data-step]').forEach((s, i) => {
        s.toggleAttribute('data-on', p >= (i + 0.35) / steps.length)
      })
    },
    { start: 0.7, end: 0.55, full: true },
  )
  return (
    <section className="bg-white py-20 sm:py-36">
      <div className="container-x grid gap-14 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-32">
            <Reveal>
              <TwoTone strong={strong} soft={soft} className="display-lg max-w-md" />
            </Reveal>
            {cta && (
              <Reveal delay={120} className="mt-10">
                <Button to={cta.to}>{cta.label}</Button>
              </Reveal>
            )}
          </div>
        </div>
        <div className="lg:col-span-7">
          <Reveal className="label border-b border-ink/15 pb-6 text-xl">{label}</Reveal>
          <ol ref={list} className="relative">
            <span aria-hidden className="absolute top-0 bottom-0 left-0 w-px bg-ink/10">
              <span data-fill className="block size-full origin-top bg-ink" style={{ transform: 'scaleY(0)' }} />
            </span>
            {steps.map((s, i) => (
              <Reveal as="li" key={s.title} delay={i * 70} className="flex gap-8 border-b border-ink/15 py-8 pl-6 sm:gap-12 sm:py-10 sm:pl-8">
                <span
                  data-step
                  className="pt-3 text-sm text-muted tabular-nums transition-colors duration-500 data-[on]:font-semibold data-[on]:text-ink"
                >
                  {String(i + 1).padStart(2, '0')}
                </span>
                <p className="text-[clamp(1.4rem,2.6vw,2.4rem)] leading-[1.15] font-medium tracking-[-0.03em]">
                  {s.title}. <span className="text-muted">{s.text}</span>
                </p>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}

/**
 * Horizontal "how it works" track (21st.dev how-it-works pattern): a line runs through the
 * numbered nodes and fills as the section scrolls past; each node turns dark when reached.
 * Below lg the track turns vertical.
 */
function StepsTimeline({ strong, soft, steps, cta, label = 'How it works' }: Props) {
  const list = useViewportProgress<HTMLOListElement>(
    (p, el) => {
      el.querySelector<HTMLElement>('[data-fill-x]')!.style.transform = `scaleX(${p})`
      el.querySelector<HTMLElement>('[data-fill-y]')!.style.transform = `scaleY(${p})`
      el.querySelectorAll<HTMLElement>('[data-step]').forEach((s, i) => {
        s.toggleAttribute('data-on', p >= i / Math.max(1, steps.length - 1) - 0.02)
      })
    },
    { start: 0.8, end: 0.35 },
  )
  return (
    <section className="bg-mist py-20 sm:py-36">
      <div className="container-x">
        <div className="mx-auto max-w-3xl text-center">
          <Reveal className="mx-auto inline-flex rounded-full bg-white px-4 py-1.5 text-sm font-medium text-sand-dark">{label}</Reveal>
          <Reveal delay={80} className="mt-6">
            <TwoTone strong={strong} soft={soft} className="display-lg" />
          </Reveal>
        </div>
        <ol ref={list} className="relative mt-12 sm:mt-20 grid gap-12 lg:grid-cols-4 lg:gap-8">
          {/* Track: horizontal through the node centres on lg, vertical on small screens */}
          <span aria-hidden className="absolute top-7 right-[12.5%] left-[12.5%] hidden h-px bg-ink/15 lg:block">
            <span data-fill-x className="block size-full origin-left bg-ink" style={{ transform: 'scaleX(0)' }} />
          </span>
          <span aria-hidden className="absolute top-7 bottom-7 left-7 w-px bg-ink/15 lg:hidden">
            <span data-fill-y className="block size-full origin-top bg-ink" style={{ transform: 'scaleY(0)' }} />
          </span>
          {steps.map((s, i) => (
            <Reveal as="li" key={s.title} delay={i * 90} className="relative flex gap-6 lg:flex-col lg:items-center lg:text-center">
              <span
                data-step
                className="relative grid size-14 shrink-0 place-items-center rounded-full border border-ink/15 bg-white text-lg font-medium tabular-nums transition-colors duration-500 data-[on]:border-ink data-[on]:bg-ink data-[on]:text-white"
              >
                {String(i + 1).padStart(2, '0')}
              </span>
              <div className="rounded-[1.5rem] bg-white p-7 lg:mt-8 lg:w-full">
                <h3 className="text-xl font-medium tracking-tight">{s.title}</h3>
                <p className="mt-3 leading-relaxed text-ink/60">{s.text}</p>
              </div>
            </Reveal>
          ))}
        </ol>
        {cta && (
          <Reveal className="mt-14 flex justify-center">
            <Button to={cta.to}>{cta.label}</Button>
          </Reveal>
        )}
      </div>
    </section>
  )
}
