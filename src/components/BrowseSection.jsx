import { useEffect, useMemo, useState } from 'react'
import { Search, X } from 'lucide-react'
import SiteCard from './SiteCard'

const sorts = [
  ['picks', 'Top picks first'],
  ['az', 'A to Z'],
  ['newest', 'Newest'],
]

export default function BrowseSection({ sites, onVisit }) {
  const [search, setSearch] = useState('')
  const [type, setType] = useState('All')
  const [sort, setSort] = useState('picks')

  // Chips come from the data, each with a count: [['All', 11], ['Mixed', 4], ...]
  const types = useMemo(() => {
    const counts = new Map()
    sites.forEach((s) => counts.set(s.type, (counts.get(s.type) || 0) + 1))
    return [['All', sites.length], ...counts]
  }, [sites])

  // If the chosen type disappears (the sheet changed), go back to All
  useEffect(() => {
    if (type !== 'All' && !types.some(([t]) => t === type)) setType('All')
  }, [types, type])

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase()
    const list = sites.filter((s) => {
      const matchType = type === 'All' || s.type === type
      const matchSearch =
        !q ||
        s.name.toLowerCase().includes(q) ||
        s.description.toLowerCase().includes(q) ||
        s.type.toLowerCase().includes(q) ||
        s.price.toLowerCase().includes(q) ||
        s.resolution.toLowerCase().includes(q)
      return matchType && matchSearch
    })

    return [...list].sort((a, b) => {
      if (sort === 'az') return a.name.localeCompare(b.name)
      if (sort === 'newest') return b.added - a.added
      return Number(b.pick) - Number(a.pick) || a.name.localeCompare(b.name)
    })
  }, [sites, search, type, sort])

  const hasFilters = search.trim() !== '' || type !== 'All'
  const clear = () => {
    setSearch('')
    setType('All')
  }

  return (
    <section
      id="browse"
      className="scroll-mt-4 border-t border-line pb-24 pt-20"
    >
      <div className="mx-auto max-w-[1600px] px-5 sm:px-8">
        <p className="label mb-4 flex items-center gap-2 text-muted">
          <span className="h-1.5 w-1.5 rounded-full bg-accent" />
          All sites
        </p>
        <h2 className="display max-w-[20ch] text-[clamp(2rem,8.4vw,4.5rem)]">
          Find the right place for your next wallpaper
        </h2>

        {/* Search and sort */}
        <div className="mt-10 grid gap-3 md:grid-cols-[1fr_auto]">
          <div className="relative">
            <Search
              size={18}
              strokeWidth={1.75}
              className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-muted"
            />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search: space, free, 4K..."
              aria-label="Search wallpaper sites by name, type, price or size"
              className="h-12 w-full rounded-[4px] border border-ink/20 bg-transparent pl-11 pr-11 text-sm outline-none transition placeholder:text-muted focus:border-ink [&::-webkit-search-cancel-button]:hidden"
            />
            {search && (
              <button
                onClick={() => setSearch('')}
                aria-label="Clear search"
                className="absolute right-3 top-1/2 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-[4px] text-muted transition hover:text-ink"
              >
                <X size={16} strokeWidth={1.75} />
              </button>
            )}
          </div>

          <label className="flex h-12 items-center gap-3 rounded-[4px] border border-ink/20 px-4">
            <span className="label text-muted">Sort</span>
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              aria-label="Sort sites"
              className="label min-w-0 flex-1 cursor-pointer bg-transparent outline-none"
            >
              {sorts.map(([value, name]) => (
                <option key={value} value={value}>
                  {name}
                </option>
              ))}
            </select>
          </label>
        </div>

        {/* Type chips */}
        <div
          role="group"
          aria-label="Filter by type"
          className="-mx-5 mt-4 flex gap-2 overflow-x-auto px-5 pb-1 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {types.map(([name, count]) => {
            const active = type === name
            return (
              <button
                key={name}
                onClick={() => setType(name)}
                aria-pressed={active}
                className={`label flex shrink-0 items-center gap-2 rounded-[4px] border px-4 py-2.5 transition ${
                  active
                    ? 'border-ink bg-ink text-paper'
                    : 'border-ink/20 hover:border-ink'
                }`}
              >
                {name}
                <span className={active ? 'text-paper/55' : 'text-muted'}>
                  {count}
                </span>
              </button>
            )
          })}
        </div>

        <div className="mb-6 mt-8 flex items-center justify-between gap-4">
          <p className="label text-muted" aria-live="polite">
            {filtered.length} {filtered.length === 1 ? 'site' : 'sites'}
          </p>
          {hasFilters && (
            <button
              onClick={clear}
              className="label underline underline-offset-4 transition hover:text-accent"
            >
              Clear filters
            </button>
          )}
        </div>

        {filtered.length === 0 ? (
          <div className="rounded-2xl bg-panel px-6 py-20 text-center">
            <p className="display text-3xl">No sites found</p>
            <p className="mx-auto mt-3 max-w-sm text-sm text-muted">
              Try a different word or type. Know a site that belongs here? Send
              us a suggestion below.
            </p>
            <button
              onClick={clear}
              className="label mt-6 rounded-[4px] border border-ink px-5 py-3.5 transition hover:bg-ink hover:text-paper"
            >
              Clear filters
            </button>
          </div>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filtered.map((site, i) => (
              <SiteCard key={site.id} site={site} index={i} onVisit={onVisit} />
            ))}
          </div>
        )}
      </div>
    </section>
  )
}