import { useRef } from 'react'
import type { Project } from '../../data/content'
import { ArrowUpRight, Close } from '../ui/Icons'
import { Img } from '../ui/Img'

/**
 * One project as a full-image bento tile; the image eases in on hover and the
 * full write-up opens in a dialog. `className` sets the tile's grid span and height.
 */
export function ProjectCard({ project: p, index, className = '', sizes = '100vw' }: { project: Project; index: number; className?: string; sizes?: string }) {
  const dialog = useRef<HTMLDialogElement>(null)
  return (
    <article className={`group relative overflow-hidden rounded-[2rem] bg-ink text-white ${className}`}>
      <Img
        asset={p.image}
        sizes={sizes}
        className="absolute inset-0 size-full object-cover transition-transform duration-1000 ease-[var(--ease-out-soft)] group-hover:scale-105"
      />
      <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-ink via-ink/55 to-ink/5" />
      <div className="relative flex h-full flex-col justify-between gap-10 p-7 sm:p-10">
        <div className="flex items-start justify-between gap-4">
          <div className="flex flex-wrap gap-2 text-sm">
            <span className="rounded-full bg-white/15 px-4 py-1.5 backdrop-blur">{p.location}</span>
            <span className="rounded-full bg-peach px-4 py-1.5 text-sand-dark">{p.category}</span>
          </div>
          <span className="text-sm text-white/60 tabular-nums">{String(index + 1).padStart(2, '0')}</span>
        </div>
        <div className="max-w-3xl">
          <h2 className="text-[clamp(1.6rem,2.6vw,2.5rem)] leading-[1.05] font-medium tracking-[-0.03em]">{p.title}</h2>
          {p.summary && <p className="mt-5 max-w-2xl leading-relaxed text-white/75 line-clamp-3">{p.summary}</p>}
          {p.story.length > 0 && (
            <button
              type="button"
              onClick={() => dialog.current?.showModal()}
              className="group mt-8 inline-flex items-center gap-3 rounded-full bg-white px-6 py-3 font-medium text-ink transition-colors hover:bg-cream"
            >
              Read the story
              <ArrowUpRight className="size-5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>
          )}
        </div>
      </div>

      {p.story.length > 0 && (
        <dialog
          ref={dialog}
          aria-labelledby={`story-${index}`}
          onClick={(e) => e.target === e.currentTarget && dialog.current?.close()}
          className="m-auto max-h-[85svh] w-[min(92vw,720px)] rounded-[1.75rem] bg-white p-0 text-ink backdrop:bg-ink/60 backdrop:backdrop-blur-sm"
        >
          <div className="p-8 sm:p-12">
            <div className="flex items-start justify-between gap-6">
              <p className="text-sm text-sand-dark">{p.location} · {p.category}</p>
              <button type="button" onClick={() => dialog.current?.close()} aria-label="Close" className="-mt-2 -mr-2 grid size-10 shrink-0 place-items-center rounded-full hover:bg-mist">
                <Close className="size-5" />
              </button>
            </div>
            <h3 id={`story-${index}`} className="mt-4 display-md">{p.title}</h3>
            {p.summary && <p className="mt-6 text-lg leading-relaxed text-ink/80">{p.summary}</p>}
            {p.story.map((s, j) => (
              <p key={j} className="mt-5 leading-relaxed text-ink/65">{s}</p>
            ))}
          </div>
        </dialog>
      )}
    </article>
  )
}
