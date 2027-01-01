import { useEffect, useRef, useState } from 'react'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import SiteCard from './SiteCard'

export default function TopPicks({ sites, onVisit }) {
  const rowRef = useRef(null)
  const [edge, setEdge] = useState({ start: true, end: false })

  const update = () => {
    const el = rowRef.current
    if (!el) return
    setEdge({
      start: el.scrollLeft <= 4,
      end: el.scrollLeft + el.clientWidth >= el.scrollWidth - 4,
    })
  }

  useEffect(() => {
    update()
    window.addEventListener('resize', update)
    return () => window.removeEventListener('resize', update)
  }, [sites])

  const scroll = (dir) =>
    rowRef.current?.scrollBy({ left: dir * 340, behavior: 'smooth' })

  if (!sites.length) return null

  const arrow =
    'flex h-12 w-12 items-center justify-center rounded-[4px] border border-ink transition hover:bg-ink hover:text-paper disabled:pointer-events-none disabled:opacity-25'

  return (
    <section id="picks" className="scroll-mt-4 pb-24 pt-8">
      <div className="mx-auto max-w-[1600px] px-5 sm:px-8">
        <div className="mb-10 flex items-end justify-between gap-6">
          <div>
            <p className="label mb-4 flex items-center gap-2 text-muted">
              <span className="h-1.5 w-1.5 rounded-full bg-accent" />
              Our picks
            </p>
            <h2 className="display text-[clamp(2.2rem,5vw,4.5rem)]">
              Start with these
            </h2>
          </div>

          <div className="flex gap-2">
            <button
              onClick={() => scroll(-1)}
              disabled={edge.start}
              aria-label="Previous sites"
              className={arrow}
            >
              <ArrowLeft size={18} strokeWidth={1.75} />
            </button>
            <button
              onClick={() => scroll(1)}
              disabled={edge.end}
              aria-label="Next sites"
              className={arrow}
            >
              <ArrowRight size={18} strokeWidth={1.75} />
            </button>
          </div>
        </div>

        <div
          ref={rowRef}
          onScroll={update}
          className="-mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-2 sm:-mx-8 sm:px-8 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {sites.map((site, i) => (
            <SiteCard
              key={site.id}
              site={site}
              index={i}
              onVisit={onVisit}
              className="w-[82vw] shrink-0 snap-start sm:w-80"
            />
          ))}
        </div>
      </div>
    </section>
  )
}