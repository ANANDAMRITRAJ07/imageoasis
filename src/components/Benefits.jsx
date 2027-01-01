import { motion } from 'framer-motion'
import { PickedIcon, TagIcon, ScreenIcon, TidyIcon } from './BenefitIcons'

const items = [
  [
    '01',
    'Hand-picked',
    'Every site is chosen by a person, not an algorithm. If a site does not earn its place, it is not listed.',
    PickedIcon,
  ],
  [
    '02',
    'Free first',
    'Each card says Free, Freemium or Paid, so you know what to expect before you click.',
    TagIcon,
  ],
  [
    '03',
    'Every screen',
    'Look for phone and desktop sizes, with resolution badges from HD up to 8K.',
    ScreenIcon,
  ],
  [
    '04',
    'Kept tidy',
    'We review the list and remove sites that disappear or change. Spot a problem? Tell us.',
    TidyIcon,
  ],
]

export default function Benefits() {
  return (
    <section className="border-t border-line py-24">
      <div className="mx-auto grid max-w-[1600px] gap-12 px-5 sm:px-8 lg:grid-cols-[1fr_1.5fr]">
        <div>
          <p className="label mb-4 flex items-center gap-2 text-muted">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" />
            What you get
          </p>
          <h2 className="display text-[clamp(1.9rem,9.5vw,3.25rem)] lg:text-[clamp(2rem,3.5vw,3.6rem)]">
            <span className="block">What changes when </span>
            <span className="block">someone else does </span>
            <span className="block">the searching</span>
          </h2>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          {items.map(([n, title, text, Icon], i) => (
            <motion.div
              key={n}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: (i % 2) * 0.08 }}
              className="group flex min-h-[16rem] flex-col justify-between rounded-2xl bg-panel p-6 transition hover:bg-[#e3e3df]"
            >
              <div className="flex items-start justify-between">
                <span className="label text-muted">{n}</span>
                <Icon />
              </div>
              <div>
                <h3 className="display text-[1.9rem]">{title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">{text}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}