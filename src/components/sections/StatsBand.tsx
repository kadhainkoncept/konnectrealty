import { stats } from '../../data/site'
import { Counter } from '../ui/Counter'
import { Img } from '../ui/Img'
import { Reveal } from '../ui/Reveal'
import { TwoTone } from '../ui/TwoTone'

type Props = {
  tone?: 'light' | 'cream'
  /** band: one ruled row (home). bento: mixed-size cards (21st.dev "stats bento"). */
  variant?: 'band' | 'bento'
}

const num = (s: (typeof stats)[number]) => <Counter value={s.value} prefix={'prefix' in s ? s.prefix : ''} suffix={s.suffix} />

export function StatsBand({ tone = 'light', variant = 'band' }: Props) {
  const bg = tone === 'cream' ? 'bg-cream' : 'bg-white'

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
                className="animate-float pointer-events-none absolute -right-6 bottom-24 w-[58%] max-w-[360px] drop-shadow-[0_30px_30px_rgba(0,0,0,0.5)] sm:bottom-16"
              />
              <p className="relative text-[clamp(3.5rem,8vw,7rem)] leading-none font-semibold tracking-[-0.05em] whitespace-nowrap">{num(aum)}</p>
            </Reveal>
            <Reveal delay={80} className="flex flex-col justify-between gap-10 rounded-[2rem] bg-peach p-8 sm:p-10 md:col-span-2">
              <span className="w-fit rounded-full bg-white/70 px-4 py-1.5 text-sm text-sand-dark">Experience</span>
              <div className="flex flex-wrap items-end justify-between gap-4">
                <p className="text-[clamp(3rem,6vw,5rem)] leading-none font-semibold tracking-[-0.05em]">{num(years)}</p>
                <p className="max-w-[14rem] text-ink/65">{years.label}</p>
              </div>
            </Reveal>
            <Reveal delay={140} className="flex flex-col justify-between gap-8 rounded-[2rem] bg-mist p-8">
              <p className="text-[clamp(2.4rem,3.6vw,3.25rem)] leading-none font-semibold tracking-[-0.05em]">{num(families)}</p>
              <p className="text-ink/60">{families.label}</p>
            </Reveal>
            <Reveal delay={200} className="flex flex-col justify-between gap-8 rounded-[2rem] border border-ink/15 p-8">
              <p className="text-[clamp(2.4rem,3.6vw,3.25rem)] leading-none font-semibold tracking-[-0.05em]">{num(relations)}</p>
              <p className="text-ink/60">{relations.label}</p>
            </Reveal>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section className={bg}>
      <div className="container-x">
        <div className="grid grid-cols-2 border-t border-ink/15 lg:grid-cols-4">
          {stats.map((s, i) => (
            <Reveal
              key={s.label}
              delay={i * 80}
              className={`py-12 pr-6 ${i > 0 ? 'lg:border-l lg:border-ink/15 lg:pl-8' : ''} ${i % 2 ? 'border-l border-ink/15 pl-6 lg:pl-8' : ''}`}
            >
              <p className="text-[clamp(2.4rem,4.4vw,4.25rem)] leading-none font-medium tracking-[-0.04em] whitespace-nowrap">{num(s)}</p>
              <p className="mt-4 max-w-[14rem] text-ink/60">{s.label}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
