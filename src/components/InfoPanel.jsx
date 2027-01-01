const mask = 'radial-gradient(ellipse at 85% 50%, #000, transparent 70%)'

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
          className="absolute -right-24 top-1/2 h-[30rem] w-[30rem] -translate-y-1/2 rounded-full"
          style={{
            background:
              'radial-gradient(circle, rgba(255,90,31,.32), transparent 65%)',
          }}
        />

        <div className="relative flex min-h-[26rem] flex-col justify-between gap-12 p-8 sm:p-12">
          <p className="label flex items-center gap-2 text-white/60">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" />
            Why this exists
          </p>

          <div className="max-w-xl">
            <h2 className="display text-[clamp(2.2rem,4.6vw,4.25rem)]">
              We look at the sites so you don&rsquo;t have to.
            </h2>
            <p className="mt-5 max-w-md text-[15px] leading-relaxed text-white/60">
              Image Oasis is a short list of places with a good selection, clear
              categories and high-resolution downloads. Know one we missed?
            </p>
            <a
              href="#suggest"
              className="label mt-8 inline-block rounded-[4px] border border-white/30 px-5 py-3.5 transition hover:border-white hover:bg-white hover:text-black"
            >
              Suggest a site
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}