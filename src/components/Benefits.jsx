import { motion } from 'framer-motion'

const items = [
  [
    '01',
    'Hand-picked',
    'Every site is chosen by a person, not an algorithm. If a site does not earn its place, it is not listed.',
  ],
  [
    '02',
    'Free first',
    'Each card says Free, Freemium or Paid, so you know what to expect before you click.',
  ],
  [
    '03',
    'Every screen',
    'Look for phone and desktop sizes, with resolution badges from HD up to 8K.',
  ],
  [
    '04',
    'Kept tidy',
    'We review the list and remove sites that disappear or change. Spot a problem? Tell us.',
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
          <h2 className="display max-w-[12ch] text-[clamp(2.2rem,4.6vw,4.25rem)]">
            What changes when someone else does the searching
          </h2>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          {items.map(([n, title, text], i) => (
            <motion.div
              key={n}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: (i % 2) * 0.08 }}
              className="flex min-h-[15rem] flex-col justify-between rounded-2xl bg-panel p-6"
            >
              <span className="label text-muted">{n}</span>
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