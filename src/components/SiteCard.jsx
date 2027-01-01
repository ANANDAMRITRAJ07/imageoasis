import { ArrowUpRight, Star } from 'lucide-react'
import SiteLogo from './SiteLogo'

const chip =
  'label flex items-center gap-1.5 rounded-[4px] border border-ink/15 px-2.5 py-1 text-ink/70'

export default function SiteCard({ site, index, onVisit, className = '' }) {
  const isFree = site.price.toLowerCase() === 'free'

  // The star stays glued to the last word, so it never jumps to the far edge
  const parts = site.name.split(' ')
  const last = parts.pop()

  return (
    <article
      className={`group flex flex-col rounded-2xl bg-panel p-6 transition hover:bg-[#e3e3df] ${className}`}
    >
      <div className="flex items-start justify-between">
        <SiteLogo site={site} />
        <span className="label text-muted">
          {String(index + 1).padStart(2, '0')}
        </span>
      </div>

      <h3 className="display mt-10 text-[2rem]">
        {parts.length > 0 && `${parts.join(' ')} `}
        <span className="whitespace-nowrap">
          {last}
          {site.pick && (
            <Star
              size={16}
              strokeWidth={1.75}
              fill="currentColor"
              className="ml-2 inline-block align-[0.1em] text-accent"
              aria-label="Our pick"
            />
          )}
        </span>
      </h3>
      <p className="label mt-1 text-muted">{site.type}</p>

      <p className="mt-4 flex-1 text-sm leading-relaxed text-muted">
        {site.description}
      </p>

      <div className="mt-5 flex flex-wrap gap-2">
        <span className={chip}>
          {isFree && <span className="h-1.5 w-1.5 rounded-full bg-accent" />}
          {site.price}
        </span>
        <span className={chip}>{site.resolution}</span>
      </div>

      <a
        href={site.url}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => onVisit?.(site)}
        className="label mt-6 flex items-center justify-between rounded-[4px] border border-ink px-4 py-3.5 transition group-hover:bg-ink group-hover:text-paper"
      >
        Visit site
        <ArrowUpRight size={16} strokeWidth={1.75} />
      </a>
    </article>
  )
}