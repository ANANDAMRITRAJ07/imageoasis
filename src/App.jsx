import { useEffect, useRef } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Statement from './components/Statement'
import TopPicks from './components/TopPicks'
import BrowseSection from './components/BrowseSection'
import Benefits from './components/Benefits'
import InfoPanel from './components/InfoPanel'
import Faq from './components/Faq'
import SuggestSection from './components/SuggestSection'
import Newsletter from './components/Newsletter'
import BigMarquee from './components/BigMarquee'
import Footer from './components/Footer'
import LegalPage from './components/LegalPage'
import { useSites } from './hooks/useSites'
import { usePageMeta } from './hooks/usePageMeta'
import { usePath, Link } from './lib/router'
import { privacy, terms } from './data/legal'

const docs = { '/privacy': privacy, '/terms': terms }

const home = {
  title: 'Image Oasis | The best wallpaper sites, in one place',
  description:
    'Image Oasis is a hand-picked directory of the best wallpaper sites for your phone and desktop.',
}

export default function App() {
  const raw = usePath()
  const path = raw.length > 1 ? raw.replace(/\/+$/, '') : raw
  const doc = docs[path]
  const isHome = path === '/'

  const { sites, loading } = useSites()
  const picks = sites.filter((s) => s.pick)

  usePageMeta(
    doc
      ? { title: doc.metaTitle, description: doc.description, path }
      : isHome
        ? { ...home, path: '/' }
        : {
            title: 'Page not found | Image Oasis',
            description: home.description,
            path: '/',
          }
  )

  // New page without a #section: start at the top (not on first load)
  const first = useRef(true)
  useEffect(() => {
    if (first.current) {
      first.current = false
      return
    }
    if (!window.location.hash) window.scrollTo(0, 0)
  }, [path])

  // Arrived with a #section: scroll to it once the page has rendered
  useEffect(() => {
    const id = window.location.hash.slice(1)
    if (!id) return
    const t = setTimeout(
      () => document.getElementById(decodeURIComponent(id))?.scrollIntoView(),
      60
    )
    return () => clearTimeout(t)
  }, [path, loading])

  // Placeholder: the visit counter is added in a later step
  const handleVisit = () => {}

  return (
    <div className="min-h-screen bg-paper text-ink">
      <Navbar />

      <main>
        {doc ? (
          <LegalPage doc={doc} />
        ) : isHome ? (
          <>
            <Hero />
            <Statement sites={sites} />
            {!loading && (
              <>
                <TopPicks sites={picks} onVisit={handleVisit} />
                <BrowseSection sites={sites} onVisit={handleVisit} />
              </>
            )}
            <Benefits />
            <InfoPanel />
            <Faq />
            <SuggestSection />
            <Newsletter />
            <BigMarquee />
          </>
        ) : (
          <header className="flex min-h-[70vh] flex-col justify-center bg-[#0f0f0f] px-5 pb-16 pt-32 text-white sm:px-8">
            <div className="mx-auto w-full max-w-[1600px]">
              <p className="label mb-4 text-white/60">Error 404</p>
              <h1 className="display text-[clamp(2.6rem,7vw,6rem)]">
                Page not found
              </h1>
              <Link
                to="/"
                className="label mt-8 inline-block rounded-[4px] bg-accent px-5 py-3.5 text-black transition hover:brightness-110"
              >
                Back to home
              </Link>
            </div>
          </header>
        )}
      </main>

      <Footer />
    </div>
  )
}