import { Plus } from 'lucide-react'

const faqs = [
  [
    'What is Image Oasis?',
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

export default function Faq() {
  return (
    <section id="faq" className="scroll-mt-4 border-t border-line py-24">
      <div className="mx-auto grid max-w-[1600px] gap-12 px-5 sm:px-8 lg:grid-cols-[1fr_1.5fr]">
        <div>
          <p className="label mb-4 flex items-center gap-2 text-muted">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" />
            FAQ
          </p>
          <h2 className="display max-w-[10ch] text-[clamp(2.2rem,4.6vw,4.25rem)]">
            Questions, answered
          </h2>
        </div>

        <div className="divide-y divide-line border-y border-line">
          {faqs.map(([q, a], i) => (
            <details key={q} className="group">
              <summary className="flex cursor-pointer list-none items-center gap-5 py-5 [&::-webkit-details-marker]:hidden">
                <span className="label w-6 shrink-0 text-muted">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <span className="flex-1 text-lg font-semibold">{q}</span>
                <Plus
                  size={20}
                  strokeWidth={1.75}
                  className="shrink-0 transition duration-300 group-open:rotate-45"
                />
              </summary>
              <p className="pb-6 pl-11 pr-8 text-[15px] leading-relaxed text-muted">
                {a}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}