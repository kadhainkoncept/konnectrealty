import { posts as allPosts, type Post } from '../../data/content'
import { Button } from '../ui/Button'
import { Reveal } from '../ui/Reveal'
import { TwoTone } from '../ui/TwoTone'
import { PostCard } from './PostCard'

export function BlogSection({ posts = allPosts.slice(0, 3) }: { posts?: Post[] }) {
  return (
    <section className="bg-mist py-28 sm:py-36">
      <div className="container-x">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <Reveal>
            <TwoTone strong="Blog &" soft="Resources." />
          </Reveal>
          <Reveal delay={100}>
            <Button to="/blog-2/" variant="outline">Explore Our Latest Articles</Button>
          </Reveal>
        </div>
        <div className="mt-16 grid gap-x-8 gap-y-14 md:grid-cols-3">
          {posts.map((p, i) => (
            <Reveal key={p.href} delay={i * 90}>
              <PostCard post={p} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
