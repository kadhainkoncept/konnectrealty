import { stats } from '../../data/site'
import { Counter } from '../ui/Counter'
import { Img } from '../ui/Img'
import { Reveal } from '../ui/Reveal'
import { ScrollWords } from '../ui/ScrollWords'
import { TwoTone } from '../ui/TwoTone'

type Props = {
  tone?: 'light' | 'cream'
  /** band: scroll-lit statement over a ruled grid of figures (home). bento: mixed-size cards. */
  variant?: 'band' | 'bento'
}

const num = (s: (typeof stats)[number]) => <Counter value={s.value} prefix={'prefix' in s ? s.prefix : ''} suffix={s.suffix} />

export function StatsBand({ tone = 'light', variant = 'band' }: Props) {
  const bg = tone === 'cream' ? 'bg-mist' : 'bg-white'

  if (variant === 'bento') {
    const [years, aum, families, relations] = stats
    return (
      <section className={`${bg} py-16 sm:py-32`}>
        <div className="container-x">
          <Reveal className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <TwoTone strong="Konnect" soft="in numbers." className="display-lg" />
            <p className="max-w-sm text-lg text-ink/60">Fifteen years of looking after homes, rentals and land across Chennai.</p>
          </Reveal>
          <div className="grid gap-4 md:grid-cols-4 md:grid-rows-2">
            {/* Large dark card */}
            <Reveal className="relative flex min-h-[340px] flex-col justify-between overflow-hidden rounded-[2rem] bg-ink p-8 text-white sm:p-10 md:col-span-2 md:row-span-2">
              <span className="w-fit rounded-full border border-white/20 px-4 py-1.5 text-sm text-white/70">{aum.label}</span>
              <Img
                asset="isoHouse"
                sizes="360px"
                decorative
                className="pointer-events-none absolute -right-6 bottom-24 w-[58%] max-w-[360px] drop-shadow-[0_30px_30px_rgba(0,0,0,0.5)] sm:bottom-16"
              />
              <p className="relative text-[clamp(3.5rem,8vw,7rem)] leading-none font-normal tracking-[-0.05em] whitespace-nowrap">{num(aum)}</p>
            </Reveal>
            <Reveal delay={80} className="flex flex-col justify-between gap-10 rounded-[2rem] bg-sky p-8 sm:p-10 md:col-span-2">
              <span className="w-fit rounded-full bg-white/70 px-4 py-1.5 text-sm text-blue">Experience</span>
              <div className="flex flex-wrap items-end justify-between gap-4">
                <p className="text-[clamp(3rem,6vw,5rem)] leading-none font-normal tracking-[-0.05em]">{num(years)}</p>
                <p className="max-w-[14rem] text-ink/65">{years.label}</p>
              </div>
            </Reveal>
            <Reveal delay={140} className="flex flex-col justify-between gap-8 rounded-[2rem] bg-mist p-8">
              <p className="text-[clamp(2.4rem,3.6vw,3.25rem)] leading-none font-normal tracking-[-0.05em]">{num(families)}</p>
              <p className="text-ink/60">{families.label}</p>
            </Reveal>
            <Reveal delay={200} className="flex flex-col justify-between gap-8 rounded-[2rem] border border-ink/15 p-8">
              <p className="text-[clamp(2.4rem,3.6vw,3.25rem)] leading-none font-normal tracking-[-0.05em]">{num(relations)}</p>
              <p className="text-ink/60">{relations.label}</p>
            </Reveal>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section className="bg-mist py-20 sm:py-32">
      <div className="container-x">
        <ScrollWords
          className="mx-auto max-w-4xl text-center text-[clamp(1.6rem,3vw,2.75rem)] leading-[1.2] tracking-[-0.03em]"
          segments={[
            { text: 'Owning property should be rewarding, not time-consuming.' },
            { text: 'For 15 years we’ve managed Chennai homes for owners who live across town and across the globe.', muted: true },
          ]}
        />
        <div className="mt-14 grid grid-cols-2 gap-px overflow-hidden rounded-[1.75rem] bg-ink/10 sm:mt-20 lg:grid-cols-4">
          {stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 80} className="bg-mist px-5 py-8 sm:px-8 sm:py-10">
              <p className="text-[clamp(2.2rem,4vw,3.6rem)] leading-none tracking-[-0.04em] whitespace-nowrap">{num(s)}</p>
              <p className="mt-3 max-w-[14rem] text-[15px] text-ink/60">{s.label}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
