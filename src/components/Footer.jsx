import { Link } from '../lib/router'
import { site } from '../data/site'

const cols = [
  [
    'Explore',
    [
      ['Top picks', '/#picks'],
      ['All sites', '/#browse'],
      ['FAQ', '/#faq'],
    ],
  ],
  ['Contribute', [['Suggest a site', '/#suggest']]],
  [
    'Legal',
    [
      ['Privacy policy', '/privacy'],
      ['Terms of use', '/terms'],
    ],
  ],
]

const ringMask =
  'radial-gradient(circle, transparent 34%, #000 36%, #000 44%, transparent 70%)'

export default function Footer() {
  return (
    <footer className="bg-[#0a0a0a] text-white">
      <div className="mx-auto max-w-[1600px] px-5 pt-20 sm:px-8">
        <div className="grid gap-14 lg:grid-cols-[1.2fr_1fr]">
          <h2 className="display max-w-[10ch] text-[clamp(2.6rem,6vw,5.5rem)]">
            Find your next wallpaper.
          </h2>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4 lg:justify-items-start">
            {cols.map(([title, links]) => (
              <div key={title}>
                <p className="label mb-4 text-white/40">{title}</p>
                <ul className="space-y-3">
                  {links.map(([label, to]) => (
                    <li key={label}>
                      <Link
                        to={to}
                        className="text-sm text-white/80 transition hover:text-accent"
                      >
                        {label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
            <div>
              <p className="label mb-4 text-white/40">Contact</p>
              <a
                href={`mailto:${site.email}`}
                className="break-all text-sm text-white/80 transition hover:text-accent"
              >
                {site.email}
              </a>
            </div>
          </div>
        </div>

        <div className="mt-20 flex flex-col justify-between gap-3 border-t border-white/15 py-6 text-white/45 sm:flex-row">
          <p className="label">
            © {new Date().getFullYear()} {site.name}. All rights reserved.
          </p>
          <p className="label sm:text-right">
            Not affiliated with the sites listed. Names and logos belong to their owners.
          </p>
        </div>
      </div>

      {/* Orange dotted ring, pure CSS: only its top arc shows */}
      <div aria-hidden="true" className="relative h-56 overflow-hidden">
        <div
          className="absolute left-1/2 top-10 h-[46rem] w-[46rem] -translate-x-1/2 rounded-full"
          style={{
            background:
              'radial-gradient(circle, rgba(255,90,31,.22), transparent 60%)',
          }}
        />
        <div
          className="absolute left-1/2 top-10 h-[46rem] w-[46rem] -translate-x-1/2 rounded-full"
          style={{
            backgroundImage:
              'radial-gradient(circle, #ff5a1f 1.1px, transparent 1.7px)',
            backgroundSize: '9px 9px',
            maskImage: ringMask,
            WebkitMaskImage: ringMask,
          }}
        />
      </div>
    </footer>
  )
}