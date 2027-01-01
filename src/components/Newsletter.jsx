import { ArrowRight, Check } from 'lucide-react'
import { useFormSubmit } from '../hooks/useFormSubmit'

const ENDPOINT =
  import.meta.env.VITE_NEWSLETTER_ENDPOINT ||
  import.meta.env.VITE_FORM_ENDPOINT ||
  ''

export default function Newsletter() {
  const { status, submit } = useFormSubmit(ENDPOINT)

  return (
    <section className="px-5 pb-24 pt-6 sm:px-8">
      <div className="mx-auto grid max-w-[1600px] gap-8 rounded-2xl bg-[#0f0f0f] p-8 text-white sm:p-12 lg:grid-cols-[1fr_1fr] lg:items-center">
        <div>
          <p className="label mb-4 flex items-center gap-2 text-white/60">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" />
            Newsletter
          </p>
          <h2 className="display max-w-[12ch] text-[clamp(2rem,4vw,3.5rem)]">
            New sites, straight to your inbox
          </h2>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/60">
            A short note when we add new places to find wallpapers. No spam, and
            you can ask to be removed any time.
          </p>
        </div>

        {status === 'sent' ? (
          <p
            role="status"
            className="flex items-center gap-3 text-lg font-semibold"
          >
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-accent text-black">
              <Check size={20} strokeWidth={2} />
            </span>
            You&rsquo;re on the list. Thank you!
          </p>
        ) : (
          <form onSubmit={submit}>
            <input type="hidden" name="form" value="newsletter" />
            <input
              type="text"
              name="website"
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
              className="absolute -left-[9999px] h-0 w-0 opacity-0"
            />

            <label htmlFor="nl-email" className="label mb-3 block text-white/60">
              Email address
            </label>
            <div className="flex flex-col gap-3 sm:flex-row">
              <input
                id="nl-email"
                type="email"
                name="email"
                required
                placeholder="you@example.com"
                className="h-12 flex-1 rounded-[4px] border border-white/25 bg-transparent px-4 text-sm text-white outline-none transition placeholder:text-white/35 focus:border-white"
              />
              <button
                type="submit"
                disabled={status === 'sending'}
                className="label flex h-12 items-center justify-center gap-2 rounded-[4px] bg-accent px-6 text-black transition hover:brightness-110 disabled:opacity-60"
              >
                {status === 'sending' ? 'Joining...' : 'Subscribe'}
                <ArrowRight size={16} strokeWidth={1.75} />
              </button>
            </div>

            {status === 'error' && (
              <p role="alert" className="mt-3 text-sm text-red-300">
                Could not sign you up. Please try again.
              </p>
            )}
          </form>
        )}
      </div>
    </section>
  )
}