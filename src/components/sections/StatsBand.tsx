import { stats } from '../../data/site'
import { Counter } from '../ui/Counter'
import { Reveal } from '../ui/Reveal'

export function StatsBand({ tone = 'light' }: { tone?: 'light' | 'cream' }) {
  return (
    <section className={tone === 'cream' ? 'bg-cream' : 'bg-white'}>
      <div className="container-x">
      <div className="grid grid-cols-2 border-t border-ink/15 lg:grid-cols-4">
        {stats.map((s, i) => (
          <Reveal
            key={s.label}
            delay={i * 80}
            className={`py-12 pr-6 ${i > 0 ? 'lg:border-l lg:border-ink/15 lg:pl-8' : ''} ${i % 2 ? 'border-l border-ink/15 pl-6 lg:pl-8' : ''}`}
          >
            <p className="text-[clamp(2.4rem,4.4vw,4.25rem)] leading-none font-medium tracking-[-0.04em] whitespace-nowrap">
              <Counter value={s.value} prefix={'prefix' in s ? s.prefix : ''} suffix={s.suffix} />
            </p>
            <p className="mt-4 max-w-[14rem] text-ink/60">{s.label}</p>
          </Reveal>
        ))}
      </div>
      </div>
    </section>
  )
}
