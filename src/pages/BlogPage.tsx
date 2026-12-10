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
            <a href={featured.href} target="_blank" rel="noreferrer" className="group block">
              <span className="block overflow-hidden rounded-[2rem]">
                <Img asset={featured.image} sizes="(min-width: 1024px) 60vw, 100vw" decorative className="aspect-video w-full object-cover transition-transform duration-1000 ease-[var(--ease-out-soft)] group-hover:scale-105" />
              </span>
              <span className="mt-7 flex items-center gap-3">
                <span className="rounded-full bg-peach px-3 py-1 text-xs font-medium text-sand-dark">Latest</span>
                <time dateTime={featured.date} className="text-sm text-ink/50">{fmt.format(new Date(featured.date))}</time>
              </span>
              <h2 className="mt-4 max-w-2xl text-[clamp(1.6rem,2.6vw,2.4rem)] leading-tight font-medium tracking-tight transition-colors group-hover:text-sand-dark">{featured.title}</h2>
            </a>
          </Reveal>
          <ul className="flex flex-col divide-y divide-ink/10 lg:col-span-5">
            {side.map((p, i) => (
              <Reveal as="li" key={p.href} delay={i * 80} className="first:pt-0">
                <a href={p.href} target="_blank" rel="noreferrer" className="group flex items-center gap-5 py-6">
                  <span className="block aspect-video w-32 shrink-0 overflow-hidden rounded-xl sm:w-44">
                    <Img asset={p.image} sizes="180px" decorative className="size-full object-cover transition-transform duration-700 group-hover:scale-110" />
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

      <section className="bg-mist py-16 sm:py-24">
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
