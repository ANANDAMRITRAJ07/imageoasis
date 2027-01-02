import DirectoryIllustration from './DirectoryIllustration'
import { site } from '../data/site'

const mask = 'radial-gradient(ellipse at 75% 50%, #000, transparent 70%)'

export default function InfoPanel() {
  return (
    <section className="px-5 pb-6 sm:px-8">
      <div className="relative mx-auto max-w-[1600px] overflow-hidden rounded-2xl bg-[#0f0f0f] text-white">
        <div
          aria-hidden="true"
          className="absolute inset-0 opacity-60"
          style={{
            backgroundImage:
              'linear-gradient(rgba(255,255,255,.06) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.06) 1px, transparent 1px)',
            backgroundSize: '48px 48px',
            maskImage: mask,
            WebkitMaskImage: mask,
          }}
        />
        <div
          aria-hidden="true"
          className="absolute -right-16 top-1/2 h-[30rem] w-[30rem] -translate-y-1/2 rounded-full"
          style={{
            background:
              'radial-gradient(circle, rgba(255,90,31,.28), transparent 65%)',
          }}
        />

        <div className="relative grid items-center gap-10 p-6 sm:p-12 lg:grid-cols-2">
          <div className="flex min-h-[20rem] flex-col justify-between gap-10">
            <p className="label flex items-center gap-2 text-white/60">
              <span className="h-1.5 w-1.5 rounded-full bg-accent" />
              Why this exists
            </p>

            <div>
              <h2 className="display text-[clamp(1.9rem,9vw,3.25rem)] lg:text-[clamp(2rem,3.4vw,3.6rem)]">
                <span className="lg:block">We look at the sites </span>
                <span className="lg:block">so you don&rsquo;t have to.</span>
              </h2>
              <p className="mt-5 max-w-md text-[15px] leading-relaxed text-white/60">
                {site.name} is a short list of places with a good selection,
                clear categories and high-resolution downloads. Know one we
                missed?
              </p>
              <a
                href="#suggest"
                className="label mt-8 inline-block rounded-[4px] border border-white/30 px-5 py-3.5 transition hover:border-white hover:bg-white hover:text-black"
              >
                Suggest a site
              </a>
            </div>
          </div>

          <div className="mx-auto w-full max-w-[520px]">
            <DirectoryIllustration />
          </div>
        </div>
      </div>
    </section>
  )
}