import { useLayoutEffect, useState } from 'react'
import { Plus } from 'lucide-react'
import { site } from '../data/site'

const faqs = [
  [
    `What is ${site.name}?`,
    'A hand-picked directory of websites where you can find great wallpapers for your phone and desktop. We link you to them, and the wallpapers live on those sites.',
  ],
  [
    'Do you host the wallpapers?',
    'No. When you click Visit site, a new tab opens on the original website, where you can browse and download.',
  ],
  [
    'Are the listed sites free?',
    'Each card shows Free, Freemium or Paid. Prices and limits can change, so please check the site itself before paying for anything.',
  ],
  [
    'How do you choose the sites?',
    'We look for a good selection, clear categories and wallpapers in high resolutions. Sites with a star are our top picks.',
  ],
  [
    'Are you affiliated with these sites?',
    'No. Names and logos belong to their owners, and we have no affiliation with the sites listed.',
  ],
  [
    'How can I suggest a site?',
    'Use the suggest form further down this page and tell us what makes the site good.',
  ],
]

// Characters used for the scramble (binary look)
const CHARS = '01'

const rand = () => CHARS[Math.floor(Math.random() * CHARS.length)]

// Random characters for everything from position `from` onward (spaces stay)
function scramble(text, from) {
  let out = ''
  for (let i = from; i < text.length; i++) {
    out += text[i] === ' ' ? ' ' : rand()
  }
  return out
}

function ScrambleText({ text, active }) {
  // null = show the real text. Otherwise: how many letters are revealed
  // so far, and the random characters for the rest.
  const [state, setState] = useState(null)

  // Layout effect so the scramble appears before the first paint (no flash)
  useLayoutEffect(() => {
    if (!active) {
      setState(null)
      return
    }
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setState(null)
      return
    }

    const len = text.length
    const duration = Math.min(2000, Math.max(1100, 700 + len * 12))
    const hold = 250 // everything stays scrambled for a moment first
    const start = performance.now()
    let raf = 0
    let last = 0

    setState({ n: 0, tail: scramble(text, 0) })

    const tick = (now) => {
      const t = now - start
      if (t >= duration) {
        setState(null)
        return
      }
      if (now - last > 40) {
        last = now
        const p = Math.max(0, (t - hold) / (duration - hold))
        const n = Math.floor(p * len)
        setState({ n, tail: scramble(text, n) })
      }
      raf = requestAnimationFrame(tick)
    }

    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [active, text])

  if (!state) return <>{text}</>

  return (
    <>
      {/* Screen readers get the real answer, never the scramble */}
      <span className="sr-only">{text}</span>
      {/* Invisible copy keeps the height the same while decoding */}
      <span className="invisible" aria-hidden="true">
        {text}
      </span>
      <span className="absolute inset-0" aria-hidden="true">
        {text.slice(0, state.n)}
        <span className="text-ink/40">{state.tail}</span>
      </span>
    </>
  )
}

function FaqItem({ index, q, a }) {
  const [open, setOpen] = useState(false)

  return (
    <details
      className="group"
      open={open}
      onToggle={(e) => setOpen(e.currentTarget.open)}
    >
      <summary className="flex cursor-pointer list-none items-center gap-5 py-5 [&::-webkit-details-marker]:hidden">
        <span className="label w-6 shrink-0 text-muted">
          {String(index + 1).padStart(2, '0')}
        </span>
        <span className="flex-1 text-lg font-semibold">{q}</span>
        <Plus
          size={20}
          strokeWidth={1.75}
          className="shrink-0 transition duration-300 group-open:rotate-45"
        />
      </summary>

      <p className="pb-6 pl-11 pr-8 text-[15px] leading-relaxed text-muted">
        <span className="relative block">
          <ScrambleText text={a} active={open} />
        </span>
      </p>
    </details>
  )
}

export default function Faq() {
  return (
    <section id="faq" className="scroll-mt-4 border-t border-line py-24">
      <div className="mx-auto grid max-w-[1600px] gap-12 px-5 sm:px-8 lg:grid-cols-[1fr_1.5fr]">
        <div>
          <p className="label mb-4 flex items-center gap-2 text-muted">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" />
            FAQ
          </p>
          <h2 className="display text-[clamp(1.6rem,8.3vw,3rem)] lg:text-[clamp(2.2rem,4.6vw,4.25rem)]">
            <span className="lg:block">Questions, </span>
            <span className="lg:block">answered</span>
          </h2>
        </div>

        <div className="divide-y divide-line border-y border-line">
          {faqs.map(([q, a], i) => (
            <FaqItem key={q} index={i} q={q} a={a} />
          ))}
        </div>
      </div>
    </section>
  )
}