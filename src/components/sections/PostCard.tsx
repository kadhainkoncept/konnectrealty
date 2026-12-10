import type { Post } from '../../data/content'
import { ArrowUpRight } from '../ui/Icons'
import { Img } from '../ui/Img'

const fmt = new Intl.DateTimeFormat('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })

export function PostCard({ post }: { post: Post }) {
  return (
    <a href={post.href} className="group block" target="_blank" rel="noreferrer">
      <div className="overflow-hidden rounded-2xl">
        <Img asset={post.image} sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 100vw" decorative className="aspect-video w-full rounded-2xl object-cover transition-transform duration-700 group-hover:scale-105" />
      </div>
      <time dateTime={post.date} className="mt-6 block text-sm text-ink/50">{fmt.format(new Date(post.date))}</time>
      <h3 className="mt-3 text-xl leading-snug font-medium tracking-[-0.01em] transition-colors group-hover:text-sand-dark">{post.title}</h3>
      <span className="mt-5 inline-flex items-center gap-2 text-sm font-medium">
        Read More <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      </span>
    </a>
  )
}
