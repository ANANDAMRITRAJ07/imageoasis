import { Link } from '../lib/router'
import { site } from '../data/site'

const links = [
  ['Sites', '/#browse'],
  ['Top picks', '/#picks'],
  ['FAQ', '/#faq'],
]

export default function Navbar() {
  return (
    <header className="absolute inset-x-0 top-0 z-50">
      <div className="mx-auto flex max-w-[1600px] items-center justify-between px-5 py-4 sm:px-8">
        <Link to="/" className="display text-2xl text-white">
          {site.name}
        </Link>

        <nav className="flex items-center gap-8" aria-label="Main">
          <ul className="hidden items-center gap-8 sm:flex">
            {links.map(([label, to]) => (
              <li key={label}>
                <Link
                  to={to}
                  className="label text-white/75 transition hover:text-white"
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
          <Link
            to="/#suggest"
            className="label rounded-[4px] bg-accent px-4 py-2.5 text-black transition hover:brightness-110"
          >
            Suggest a site
          </Link>
        </nav>
      </div>
    </header>
  )
}