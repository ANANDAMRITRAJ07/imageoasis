import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import AsciiStatue from './AsciiStatue'

function LocalTime() {
  const [now, setNow] = useState(() => new Date())

  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 30000)
    return () => clearInterval(t)
  }, [])

  return (
    <span className="label flex items-center gap-2">
      <span className="h-1.5 w-1.5 rounded-full bg-accent" />
      Local time{' '}
      {now.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' })}
    </span>
  )
}

const facts = [
  ['01', 'Hand-picked'],
  ['02', 'Free first'],
  ['03', 'Phone + desktop'],
]

const mask = 'radial-gradient(ellipse at 72% 50%, #000, transparent 68%)'

export default function Hero() {
  return (
    <section className="relative flex min-h-[100svh] flex-col overflow-hidden bg-[#0f0f0f] text-white">
      {/* CSS-only background: grid lines and a soft orange glow */}
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-60"
        style={{
          backgroundImage:
            'linear-gradient(rgba(255,255,255,.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.05) 1px, transparent 1px)',
          backgroundSize: '56px 56px',
          maskImage: mask,
          WebkitMaskImage: mask,
        }}
      />
      <div
        aria-hidden="true"
        className="absolute right-[6%] top-1/2 h-[38rem] w-[38rem] -translate-y-1/2 rounded-full"
        style={{
          background:
            'radial-gradient(circle, rgba(255,90,31,.14), transparent 65%)',
        }}
      />

      <div className="relative mx-auto grid w-full max-w-[1600px] flex-1 items-center gap-10 px-5 pb-8 pt-28 sm:px-8 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="min-w-0">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="label mb-6 text-white/60"
          >
            Wallpaper discovery, finally simple
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="display text-[clamp(1.9rem,10vw,3.75rem)] lg:text-[clamp(2.5rem,4.4vw,4.75rem)]"
          >
            <span className="block">The best </span>
            <span className="block">wallpaper sites, </span>
            <span className="block">in one place</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.25 }}
            className="mt-6 max-w-md text-[15px] leading-relaxed text-white/60"
          >
            We hand-pick the places worth visiting for phone and desktop
            wallpapers, so you skip the endless search results.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.35 }}
            className="mt-8 flex flex-wrap items-center gap-3"
          >
            <a
              href="#browse"
              className="label rounded-[4px] bg-accent px-5 py-3.5 text-black transition hover:brightness-110"
            >
              Browse sites
            </a>
            <a
              href="#picks"
              className="label flex items-center gap-2 rounded-[4px] border border-white/25 px-5 py-3.5 text-white transition hover:border-white"
            >
              Top picks
              <ArrowRight size={14} strokeWidth={1.75} />
            </a>
          </motion.div>

          {/* Each item stays on one line: text scales down on small phones */}
          <ul className="mt-12 grid max-w-md grid-cols-3 gap-3 border-t border-white/15 pt-5 sm:gap-6">
            {facts.map(([n, t]) => (
              <li key={n} className="min-w-0">
                <span className="label block text-white/35">{n}</span>
                <span className="label mt-2 block whitespace-nowrap text-[clamp(7.5px,2.3vw,11px)] tracking-[0.03em] text-white/80 sm:tracking-[0.08em]">
                  {t}
                </span>
              </li>
            ))}
          </ul>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.3 }}
          className="mx-auto w-full min-w-0 max-w-[640px] lg:ml-auto lg:mr-0"
        >
          <AsciiStatue src="/statue.jpg" label="Christ the Redeemer" />
          <p className="label mt-3 text-center text-white/35">
            Christ the Redeemer
            <span className="hidden [@media(hover:hover)]:inline">
              {' '}
              · Move your cursor to light it
            </span>
          </p>
        </motion.div>
      </div>

      <div className="relative mx-auto flex w-full max-w-[1600px] items-end justify-between px-5 pb-6 text-white/55 sm:px-8">
        <LocalTime />
        <span className="label hidden text-right sm:block">
          Wallpaper directory
          <br />
          Est. 2026
        </span>
      </div>
    </section>
  )
}