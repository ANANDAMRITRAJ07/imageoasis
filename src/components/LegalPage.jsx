import { site } from '../data/site'

const pad = (n) => String(n).padStart(2, '0')

export default function LegalPage({ doc }) {
  return (
    <>
      <header className="bg-[#0f0f0f] px-5 pb-16 pt-32 text-white sm:px-8">
        <div className="mx-auto max-w-[1600px]">
          <p className="label mb-4 flex items-center gap-2 text-white/60">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" />
            Legal
          </p>
          <h1 className="display text-[clamp(2.6rem,7vw,6rem)]">{doc.title}</h1>
          <p className="label mt-6 text-white/50">Last updated {site.updated}</p>
        </div>
      </header>

      <div className="mx-auto grid max-w-[1600px] gap-12 px-5 py-20 sm:px-8 lg:grid-cols-[1fr_1.5fr]">
        <nav
          aria-label="On this page"
          className="hidden self-start lg:sticky lg:top-8 lg:block"
        >
          <p className="label mb-4 text-muted">On this page</p>
          <ol className="space-y-2">
            {doc.sections.map((s, i) => (
              <li key={s.title}>
                <a
                  href={`#section-${i + 1}`}
                  className="label flex gap-3 text-muted transition hover:text-ink"
                >
                  <span>{pad(i + 1)}</span>
                  {s.title}
                </a>
              </li>
            ))}
          </ol>
        </nav>

        <div className="max-w-2xl">
          <p className="text-lg leading-relaxed">{doc.intro}</p>

          <div className="mt-12 space-y-12">
            {doc.sections.map((s, i) => (
              <section key={s.title} id={`section-${i + 1}`} className="scroll-mt-8">
                <p className="label text-muted">{pad(i + 1)}</p>
                <h2 className="display mt-2 text-[2rem]">{s.title}</h2>

                {s.paras?.map((p) => (
                  <p key={p} className="mt-4 text-[15px] leading-relaxed text-muted">
                    {p}
                  </p>
                ))}

                {s.list && (
                  <ul className="mt-4 space-y-2">
                    {s.list.map((item) => (
                      <li
                        key={item}
                        className="flex gap-3 text-[15px] leading-relaxed text-muted"
                      >
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                        {item}
                      </li>
                    ))}
                  </ul>
                )}

                {s.mail && (
                  <a
                    href={`mailto:${site.email}`}
                    className="mt-3 inline-block font-semibold underline underline-offset-4 transition hover:text-accent"
                  >
                    {site.email}
                  </a>
                )}
              </section>
            ))}
          </div>
        </div>
      </div>
    </>
  )
}