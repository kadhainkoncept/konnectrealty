import { Button } from '../ui/Button'
import { Reveal } from '../ui/Reveal'
import { TwoTone } from '../ui/TwoTone'

type Props = {
  strong: string
  soft?: string
  steps: { title: string; text: string }[]
  cta?: { label: string; to: string }
  label?: string
}

/** Sticky heading on the left, numbered steps with two-tone text on the right. */
export function StepsSection({ strong, soft, steps, cta, label = 'How it works:' }: Props) {
  return (
    <section className="bg-white py-28 sm:py-36">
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
          <ol>
            {steps.map((s, i) => (
              <Reveal as="li" key={s.title} delay={i * 70} className="flex gap-8 border-b border-ink/15 py-8 sm:gap-12 sm:py-10">
                <span className="pt-3 text-sm text-muted tabular-nums">{String(i + 1).padStart(2, '0')}</span>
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
