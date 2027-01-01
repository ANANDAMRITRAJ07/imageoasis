import { useRef } from 'react'
import {
  motion,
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

// Same colors as the site tokens (ink, accent) and a pale starting gray
const PALE = '#cfcfca'
const INK = '#0a0a0a'
const ACCENT = '#ff5a1f'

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

export default function Statement() {
  const ref = useRef(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end end'],
  })

  const n = words.length

  return (
    <section
      ref={ref}
      aria-label="What Image Oasis does"
      className={reduce ? 'relative py-28' : 'relative h-[230vh]'}
    >
      <div
        className={
          reduce
            ? ''
            : 'sticky top-0 flex h-screen flex-col justify-center overflow-hidden'
        }
      >
        <div className="mx-auto w-full max-w-[1600px] px-5 sm:px-8">
          <p className="label mb-8 flex items-center gap-2 text-muted">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" />
            Good wallpaper sites are hard to find
          </p>

          <p className="display max-w-[16ch] text-[clamp(2.6rem,7.4vw,7rem)] sm:max-w-[18ch]">
            {words.map((w, i) => {
              const start = 0.05 + (i / n) * 0.75
              return (
                <Word
                  key={`${w.t}-${i}`}
                  word={w}
                  progress={scrollYProgress}
                  range={[start, start + 0.1]}
                  reduce={reduce}
                />
              )
            })}
          </p>

          <div className="mt-14 grid gap-6 border-t border-line pt-6 sm:grid-cols-[1fr_auto] sm:items-end">
            <p className="max-w-sm text-[15px] leading-relaxed text-muted">
              A short, hand-picked list of places worth your time. No clutter,
              no sign-up, and no hunting through search results.
            </p>
            <a
              href="#picks"
              className="label w-fit rounded-[4px] border border-ink px-5 py-3.5 transition hover:bg-ink hover:text-paper"
            >
              See the top picks
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}