import { CtaBand } from '../components/sections/CtaBand'
import { PageHero } from '../components/sections/PageHero'
import { PostCard } from '../components/sections/PostCard'
import { Reveal } from '../components/ui/Reveal'
import { Seo } from '../components/ui/Seo'
import { posts } from '../data/content'

export default function BlogPage() {
  return (
    <>
      <Seo
        title="Blogs - Property Management companies in Chennai"
        description="Guides and insights on property management, tenants, rent, taxes and real estate in Chennai for owners and NRIs."
      />
      <PageHero
        label="Blogs"
        strong="Guides for owners"
        soft="& NRIs in Chennai."
        lead="Practical advice on tenants, rent, maintenance, taxes and the Chennai property market, from a team that manages it every day."
      />
      <section className="bg-white py-24">
        <div className="container-x grid gap-x-8 gap-y-16 md:grid-cols-2 lg:grid-cols-3">
          {posts.map((p, i) => (
            <Reveal key={p.href} delay={(i % 3) * 80}>
              <PostCard post={p} />
            </Reveal>
          ))}
        </div>
      </section>
      <CtaBand strong="Need help with your property?" soft="Talk to an expert." />
    </>
  )
}
