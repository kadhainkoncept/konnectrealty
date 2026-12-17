import { useEffect, useState } from 'react'
import type { AssetKey } from '../../data/assets'
import { useInView } from '../../hooks/useInView'
import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion'
import { useViewportProgress } from '../../hooks/useViewportProgress'
import { Img } from '../ui/Img'
import { Button } from '../ui/Button'
import { Reveal } from '../ui/Reveal'
import { TwoTone } from '../ui/TwoTone'

type Props = {
  strong: string
  soft?: string
  steps: { title: string; text: string }[]
  cta?: { label: string; to: string }
  label?: string
  /** rail: accordion + crossfading photo (home). timeline: centred heading + horizontal track of numbered nodes. */
  variant?: 'rail' | 'timeline'
}

/** Steps in one of two layouts; see each function. */
export function StepsSection(props: Props) {
  return props.variant === 'timeline' ? <StepsTimeline {...props} /> : <StepsRail {...props} />
}

/** Photos shown beside each step on the home page, in step order. */
const stepPhotos: AssetKey[] = ['introInspection', 'introOwners', 'aboutDetail', 'aboutTeam']
const STEP_MS = 6000

/**
 * "From start to finish": steps as an accordion on the left, each with a blue bar that
 * fills while it is open and then moves to the next; the photo on the right crossfades
 * with it. Clicking a step opens it; hovering the list pauses the cycle.
 */
function StepsRail({ strong, soft, steps, cta }: Props) {
  const [active, setActive] = useState(0)
  const [paused, setPaused] = useState(false)
  const [ref, inView] = useInView<HTMLDivElement>('0px 0px -20% 0px')
  const reduced = usePrefersReducedMotion()
  const running = inView && !paused && !reduced

  useEffect(() => {
    if (!running) return
    const id = window.setTimeout(() => setActive((a) => (a + 1) % steps.length), STEP_MS)
    return () => window.clearTimeout(id)
  }, [active, running, steps.length])

  return (
    <section className="bg-white py-20 sm:py-32">
      <div ref={ref} className="container-x">
        <Reveal className="mx-auto max-w-2xl text-center">
          <TwoTone strong={strong} soft={soft} className="display-lg" />
          <p className="mt-5 text-lg text-ink/60">We spend our time looking after your property, not selling to you.</p>
        </Reveal>
        <div className="mt-14 grid items-stretch gap-6 sm:mt-16 lg:grid-cols-12 lg:gap-10">
          <ol className="flex flex-col gap-3 lg:col-span-5" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
            {steps.map((s, i) => {
              const on = i === active
              return (
                <Reveal as="li" key={s.title} delay={i * 70}>
                  <button
                    type="button"
                    onClick={() => setActive(i)}
                    aria-expanded={on}
                    className={`w-full rounded-[1.25rem] px-6 py-5 text-left transition-colors duration-500 ${on ? 'bg-mist' : 'bg-white hover:bg-mist/70'}`}
                  >
                    <span className="flex items-baseline gap-3 text-lg font-medium tracking-tight">
                      <span className={`text-sm tabular-nums ${on ? 'text-blue' : 'text-muted'}`}>{String(i + 1).padStart(2, '0')}.</span>
                      {s.title}
                    </span>
                    <span className={`grid transition-[grid-template-rows] duration-500 ease-[var(--ease-out-soft)] ${on ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}>
                      <span className="overflow-hidden">
                        <span className="block pt-3 pl-8 leading-relaxed text-ink/60">{s.text}</span>
                        <span aria-hidden className="mt-4 ml-8 block h-0.5 overflow-hidden rounded-full bg-ink/10">
                          {on && (
                            <span
                              key={`${active}-${running}`}
                              className="block h-full origin-left bg-blue"
                              style={{
                                animation: running ? `grow ${STEP_MS}ms linear forwards` : undefined,
                                transform: running ? undefined : 'scaleX(1)',
                              }}
                            />
                          )}
                        </span>
                      </span>
                    </span>
                  </button>
                </Reveal>
              )
            })}
            {cta && (
              <Reveal className="mt-4">
                <Button to={cta.to} variant="blue">{cta.label}</Button>
              </Reveal>
            )}
          </ol>
          <Reveal variant="clip" delay={120} className="relative min-h-[360px] overflow-hidden rounded-[2rem] bg-mist lg:col-span-7">
            {steps.map((s, i) => (
              <Img
                key={s.title}
                asset={stepPhotos[i % stepPhotos.length]}
                decorative
                sizes="(min-width: 1024px) 55vw, 100vw"
                className={`absolute inset-0 size-full object-cover transition-[opacity,scale] duration-1000 ease-[var(--ease-out-soft)] ${
                  i === active ? 'scale-100 opacity-100' : 'scale-105 opacity-0'
                }`}
              />
            ))}
          </Reveal>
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
          <Reveal className="mx-auto inline-flex rounded-full bg-white px-4 py-1.5 text-sm font-medium text-blue">{label}</Reveal>
          <Reveal delay={80} className="mt-6">
            <TwoTone strong={strong} soft={soft} className="display-lg" />
          </Reveal>
        </div>
        <ol ref={list} className="relative mt-12 sm:mt-20 grid gap-12 lg:grid-cols-4 lg:gap-8">
          {/* Track: horizontal through the node centres on lg, vertical on small screens */}
          <span aria-hidden className="absolute top-7 right-[12.5%] left-[12.5%] hidden h-px bg-ink/15 lg:block">
            <span data-fill-x className="block size-full origin-left bg-blue" style={{ transform: 'scaleX(0)' }} />
          </span>
          <span aria-hidden className="absolute top-7 bottom-7 left-7 w-px bg-ink/15 lg:hidden">
            <span data-fill-y className="block size-full origin-top bg-blue" style={{ transform: 'scaleY(0)' }} />
          </span>
          {steps.map((s, i) => (
            <Reveal as="li" key={s.title} delay={i * 90} className="relative flex gap-6 lg:flex-col lg:items-center lg:text-center">
              <span
                data-step
                className="relative grid size-14 shrink-0 place-items-center rounded-full border border-ink/15 bg-white text-lg font-medium tabular-nums transition-colors duration-500 data-[on]:border-blue data-[on]:bg-blue data-[on]:text-white"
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
