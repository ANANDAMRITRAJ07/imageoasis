import { useEffect, useRef, useState } from 'react'
import {
  motion,
  animate,
  useInView,
  useScroll,
  useTransform,
  useReducedMotion,
} from 'framer-motion'

// a: true makes the word land in the orange accent
const words = [
  { t: 'For' },
  { t: 'anyone' },
  { t: 'with' },
  { t: 'a' },
  { t: 'screen' },
  { t: 'to' },
  { t: 'fill.' },
  { t: 'Image', a: true },
  { t: 'Oasis', a: true },
  { t: 'finds' },
  { t: 'the' },
  { t: 'site.' },
  { t: 'You' },
  { t: 'pick' },
  { t: 'the' },
  { t: 'wallpaper.' },
]

const steps = [
  ['01', 'Search or browse the list'],
  ['02', 'Compare price and size'],
  ['03', 'Visit and download'],
]

const PALE = '#cfcfca'
const INK = '#0a0a0a'
const ACCENT = '#ff5a1f'

// Pinning needs room. Phones and short screens get a normal flowing section.
const PIN_QUERY = '(min-width: 1024px) and (min-height: 760px)'

function usePinned() {
  const [pinned, setPinned] = useState(
    () => typeof window !== 'undefined' && window.matchMedia(PIN_QUERY).matches
  )

  useEffect(() => {
    const mq = window.matchMedia(PIN_QUERY)
    const on = () => setPinned(mq.matches)
    mq.addEventListener('change', on)
    return () => mq.removeEventListener('change', on)
  }, [])

  return pinned
}

function Word({ word, progress, range, reduce }) {
  const final = word.a ? ACCENT : INK
  const color = useTransform(progress, range, [PALE, final])

  return (
    <motion.span
      style={{ color: reduce ? final : color }}
      className="mr-[0.22em] inline-block"
    >
      {word.t}
    </motion.span>
  )
}

// Counts up once, when it scrolls into view
function Stat({ n, label, reduce }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '0px 0px -10% 0px' })
  const [val, setVal] = useState(reduce ? n : 0)

  useEffect(() => {
    if (reduce) {
      setVal(n)
      return
    }
    if (!inView) return
    const controls = animate(0, n, {
      duration: 1.4,
      ease: 'easeOut',
      onUpdate: (v) => setVal(Math.round(v)),
    })
    return () => controls.stop()
  }, [inView, n, reduce])

  return (
    <div
      ref={ref}
      className="flex items-baseline justify-between gap-6 border-b border-ink/10 py-4 last:border-b-0 sm:py-5"
    >
      <span className="display text-[clamp(2.75rem,4.6vw,4.25rem)] leading-none">
        {val}
      </span>
      <span className="label text-right text-muted">{label}</span>
    </div>
  )
}

function Body({ progress, reduce, sites, headingRef }) {
  const n = words.length
  const typeCount = new Set(sites.map((s) => s.type)).size
  const freeCount = sites.filter((s) => s.price.toLowerCase() === 'free').length

  return (
    <div className="mx-auto w-full max-w-[1600px] px-5 sm:px-8">
      <p className="label mb-6 flex items-center gap-2 text-muted">
        <span className="h-1.5 w-1.5 rounded-full bg-accent" />
        Good wallpaper sites are hard to find
      </p>

      <div className="grid items-center gap-8 lg:grid-cols-[1.7fr_1fr] lg:gap-12">
        <p
          ref={headingRef}
          className="display text-[clamp(2.2rem,11vw,4.5rem)] lg:text-[clamp(2.4rem,min(6vw,10.5vh),6.5rem)]"
        >
          {words.map((w, i) => {
            const start = 0.05 + (i / n) * 0.75
            return (
              <Word
                key={`${w.t}-${i}`}
                word={w}
                progress={progress}
                range={[start, start + 0.1]}
                reduce={reduce}
              />
            )
          })}
        </p>

        <div className="rounded-2xl bg-panel p-5 sm:p-7">
          <p className="label mb-1 flex items-center gap-2 text-muted">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" />
            The directory, in numbers
          </p>

          <Stat n={sites.length} label="Sites, hand-picked" reduce={reduce} />
          <Stat n={typeCount} label="Types of wallpaper" reduce={reduce} />
          <Stat n={freeCount} label="Free to use" reduce={reduce} />

          <ol className="mt-2 hidden space-y-2 border-t border-ink/10 pt-4 xl:block [@media(max-height:780px)]:hidden">
            {steps.map(([num, text]) => (
              <li key={num} className="flex gap-4">
                <span className="label text-accent">{num}</span>
                <span className="label text-ink/75">{text}</span>
              </li>
            ))}
          </ol>
        </div>
      </div>

      <div className="mt-8 grid gap-5 border-t border-line pt-5 sm:grid-cols-[1fr_auto] sm:items-end">
        <p className="max-w-sm text-[15px] leading-relaxed text-muted">
          A short, hand-picked list of places worth your time. No clutter, no
          sign-up, and no hunting through search results.
        </p>
        <a
          href="#picks"
          className="label w-fit rounded-[4px] border border-ink px-5 py-3.5 transition hover:bg-ink hover:text-paper"
        >
          See the top picks
        </a>
      </div>
    </div>
  )
}

// Large screens: pinned while the words change color
function Pinned({ sites }) {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end end'],
  })

  return (
    <section
      ref={ref}
      aria-label="What Image Oasis does"
      className="relative h-[240vh]"
    >
      <div className="sticky top-0 flex h-screen flex-col [justify-content:safe_center] py-10">
        <Body progress={scrollYProgress} reduce={false} sites={sites} />
      </div>
    </section>
  )
}

// Phones, tablets and short screens: normal flow, no pinning
function Flow({ sites, reduce }) {
  const headingRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: headingRef,
    offset: ['start 0.85', 'end 0.5'],
  })

  return (
    <section
      aria-label="What Image Oasis does"
      className="relative py-20 sm:py-24"
    >
      <Body
        progress={scrollYProgress}
        reduce={reduce}
        sites={sites}
        headingRef={headingRef}
      />
    </section>
  )
}

export default function Statement({ sites = [] }) {
  const reduce = useReducedMotion()
  const pinned = usePinned()

  return pinned && !reduce ? (
    <Pinned sites={sites} />
  ) : (
    <Flow sites={sites} reduce={reduce} />
  )
}