import { approach, coreValues, differentiators, whyChoose } from '../../data/content'
import { site } from '../../data/site'
import { Reveal } from '../ui/Reveal'
import { TwoTone } from '../ui/TwoTone'

/** Core values as a bento: the first value large on sand, the rest on quiet tiles. */
export function ValuesPanels() {
  const spans = ['lg:col-span-5 lg:row-span-2', 'lg:col-span-4', 'lg:col-span-3', 'lg:col-span-3', 'lg:col-span-4']
  return (
    <section className="bg-ink py-20 text-white sm:py-36">
      <div className="container-x">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <Reveal>
            <TwoTone strong="Our Core" soft="Values." invert />
          </Reveal>
          <Reveal delay={100} as="p" className="max-w-sm text-white/55">
            Five principles behind every tenant we place and every property we look after.
          </Reveal>
        </div>
        <ul className="mt-14 grid gap-4 sm:mt-16 md:grid-cols-2 lg:grid-cols-12">
          {coreValues.map((v, i) => (
            <Reveal
              as="li"
              key={v.title}
              delay={i * 70}
              className={`flex min-h-[220px] flex-col justify-between gap-8 rounded-[1.75rem] p-7 sm:p-9 ${spans[i]} ${
                i === 0 ? 'bg-sand text-ink md:col-span-2 lg:col-span-5' : 'border border-white/10 bg-white/[0.05] transition-colors duration-500 hover:bg-white/[0.09]'
              }`}
            >
              <span className={`text-sm tabular-nums ${i === 0 ? 'text-ink/60' : 'text-white/45'}`}>{String(i + 1).padStart(2, '0')}</span>
              <div>
                <h3 className={`font-medium tracking-tight ${i === 0 ? 'text-[clamp(1.8rem,3vw,2.75rem)] leading-tight' : 'text-xl'}`}>{v.title}</h3>
                <p className={`mt-4 max-w-md leading-relaxed ${i === 0 ? 'text-lg text-ink/75' : 'text-white/60'}`}>{v.text}</p>
              </div>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}

/** "What sets us apart" as a bento grid of mixed-size cards. */
export function ApartBento() {
  const spans = ['lg:col-span-2', '', '', 'lg:col-span-2', 'lg:col-span-2', '']
  const tones = ['bg-ink text-white', 'bg-mist', 'border border-ink/15', 'bg-peach', 'bg-mist', 'border border-ink/15']
  return (
    <section className="bg-white py-20 sm:py-36">
      <div className="container-x">
        <Reveal className="max-w-2xl">
          <TwoTone strong="What Sets" soft="Us Apart." />
        </Reveal>
        <ul className="mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {differentiators.map((d, i) => (
            <Reveal
              as="li"
              key={d.title}
              delay={(i % 3) * 80}
              className={`flex min-h-[260px] flex-col justify-between gap-10 rounded-[1.75rem] p-8 sm:p-10 ${spans[i]} ${tones[i]}`}
            >
              <span
                className={`grid size-11 place-items-center rounded-full text-sm tabular-nums ${i === 0 ? 'bg-white/10 text-white' : tones[i].includes('border') ? 'bg-mist' : 'bg-white'}`}
              >
                {String(i + 1).padStart(2, '0')}
              </span>
              <div>
                <h3 className={`font-medium tracking-tight ${spans[i] ? 'text-[clamp(1.6rem,2.6vw,2.25rem)] leading-tight' : 'text-xl'}`}>{d.title}</h3>
                <p className={`mt-3 max-w-md ${i === 0 ? 'text-white/60' : 'text-ink/60'}`}>{d.text}</p>
              </div>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}

/** "Why owners choose us": the intro on its own tile beside a 2x2 bento of reasons. */
export function WhyChooseScroll() {
  return (
    <section className="bg-mist py-20 sm:py-36">
      <div className="container-x grid gap-4 md:grid-cols-2 lg:grid-cols-12">
        <Reveal className="flex flex-col justify-between gap-8 pb-4 md:col-span-2 lg:col-span-4 lg:row-span-2 lg:pr-6 lg:pb-0">
          <TwoTone strong="Why Property Owners" soft="Choose Konnect Realty." />
          <p className="text-lg leading-relaxed text-ink/65">{whyChoose.lead}</p>
        </Reveal>
        {whyChoose.items.map((w, i) => (
          <Reveal
            as="article"
            key={w.title}
            delay={i * 80}
            className={`flex min-h-[280px] flex-col rounded-[1.75rem] p-7 sm:p-9 lg:col-span-4 ${i === 0 ? 'bg-ink text-white' : 'bg-white'}`}
          >
            <span className={`text-[3rem] leading-none font-semibold tracking-[-0.05em] tabular-nums sm:text-[4rem] ${i === 0 ? 'text-sand' : 'text-sand/70'}`}>
              {String(i + 1).padStart(2, '0')}
            </span>
            <h3 className="mt-auto pt-8 text-2xl leading-tight font-medium tracking-tight">{w.title}</h3>
            <p className={`mt-3 leading-relaxed ${i === 0 ? 'text-white/60' : 'text-ink/60'}`}>{w.text}</p>
          </Reveal>
        ))}
      </div>
    </section>
  )
}

/** Approach as an editorial spread: serif pull-quote, then the rest in columns. */
export function ApproachEditorial() {
  return (
    <section className="bg-cream py-20 sm:py-36">
      <div className="container-x">
        <Reveal className="label text-center text-sand-dark">Our Approach to Property Management and Real Estate</Reveal>
        <Reveal delay={80} className="relative mx-auto mt-10 max-w-5xl text-center">
          <span aria-hidden className="block font-serif text-[7rem] leading-[0.5] text-sand">“</span>
          <p className="mt-2 font-serif text-[clamp(1.5rem,2.8vw,2.4rem)] leading-[1.35] text-ink">{approach[0]}</p>
        </Reveal>
        <div className="mt-12 sm:mt-20 grid gap-10 border-t border-ink/15 pt-12 md:grid-cols-3">
          {approach.slice(1).map((p, i) => (
            <Reveal key={i} delay={i * 80} as="p" className="leading-relaxed text-ink/65">
              {p}
            </Reveal>
          ))}
        </div>
        <Reveal className="mt-14 flex justify-center">
          <span className="inline-flex items-center gap-4 rounded-full border border-ink/15 bg-white px-6 py-3 text-sm font-medium">
            <span className="size-2 rounded-full bg-sand-dark" /> {site.membership}
          </span>
        </Reveal>
      </div>
    </section>
  )
}
