import { CtaBand } from '../components/sections/CtaBand'
import { PageHero } from '../components/sections/PageHero'
import { PostCard } from '../components/sections/PostCard'
import { Img } from '../components/ui/Img'
import { Reveal } from '../components/ui/Reveal'
import { Seo } from '../components/ui/Seo'
import { posts } from '../data/content'

const fmt = new Intl.DateTimeFormat('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })
const [featured, ...others] = posts
const side = others.slice(0, 3)
const rest = others.slice(3)

export default function BlogPage() {
  return (
    <>
      <Seo
        title="Blogs - Property Management companies in Chennai"
        description="Guides and insights on property management, tenants, rent, taxes and real estate in Chennai for owners and NRIs."
      />
      <PageHero
        variant="center"
        label="Blogs"
        strong="Guides for owners"
        soft="& NRIs in Chennai."
        lead="Practical advice on tenants, rent, maintenance, taxes and the Chennai property market, from a team that manages it every day."
      />

      {/* Featured post + latest list (21st.dev "blog section with rich preview") */}
      <section className="bg-white pt-20 pb-16">
        <div className="container-x grid gap-8 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            <a href={featured.href} target="_blank" rel="noreferrer" className="group relative flex aspect-[4/5] flex-col justify-end overflow-hidden rounded-[2rem] bg-ink p-8 text-white sm:aspect-[4/3] sm:p-10">
              <Img asset={featured.image} decorative className="absolute inset-0 size-full object-cover transition-transform duration-1000 ease-[var(--ease-out-soft)] group-hover:scale-105" />
              <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/30 to-transparent" />
              <div className="relative">
                <span className="rounded-full bg-peach px-3 py-1 text-xs font-medium text-sand-dark">Latest</span>
                <h2 className="mt-5 max-w-xl text-[clamp(1.6rem,2.8vw,2.5rem)] leading-tight font-medium tracking-tight">{featured.title}</h2>
                <time dateTime={featured.date} className="mt-4 block text-sm text-white/65">{fmt.format(new Date(featured.date))}</time>
              </div>
            </a>
          </Reveal>
          <ul className="flex flex-col divide-y divide-ink/10 lg:col-span-5">
            {side.map((p, i) => (
              <Reveal as="li" key={p.href} delay={i * 80} className="first:pt-0">
                <a href={p.href} target="_blank" rel="noreferrer" className="group flex items-center gap-5 py-6">
                  <span className="block size-24 shrink-0 overflow-hidden rounded-2xl sm:size-28">
                    <Img asset={p.image} decorative className="size-full object-cover transition-transform duration-700 group-hover:scale-110" />
                  </span>
                  <span className="min-w-0">
                    <time dateTime={p.date} className="text-sm text-ink/50">{fmt.format(new Date(p.date))}</time>
                    <span className="mt-2 block text-lg leading-snug font-medium tracking-tight transition-colors group-hover:text-sand-dark">{p.title}</span>
                  </span>
                </a>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-mist py-24">
        <div className="container-x">
          <Reveal className="label">More articles</Reveal>
          <div className="mt-10 grid gap-x-8 gap-y-16 md:grid-cols-2 lg:grid-cols-3">
            {rest.map((p, i) => (
              <Reveal key={p.href} delay={(i % 3) * 80}>
                <PostCard post={p} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <CtaBand variant="inset" marquee={['Tenants', 'Rent', 'Repairs', 'Paperwork']} strong="Need help with your property?" soft="Talk to an expert." />
    </>
  )
}
