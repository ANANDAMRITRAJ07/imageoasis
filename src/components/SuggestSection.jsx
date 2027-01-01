import { ArrowRight, Check } from 'lucide-react'
import { useFormSubmit } from '../hooks/useFormSubmit'

const field =
  'w-full rounded-[4px] border border-black/20 bg-white/60 px-4 py-3 text-sm text-black outline-none transition placeholder:text-black/45 focus:border-black focus:bg-white'
const label = 'label mb-2 block text-black/70'

export default function SuggestSection() {
  const { status, submit, reset } = useFormSubmit()

  return (
    <section id="suggest" className="scroll-mt-4 px-5 pb-6 pt-6 sm:px-8">
      <div
        className="mx-auto grid max-w-[1600px] gap-10 rounded-2xl p-6 text-black sm:p-12 lg:grid-cols-[1fr_1.1fr]"
        style={{
          background:
            'linear-gradient(135deg, #ffe7da 0%, #ffcdb2 55%, #ffb38a 100%)',
        }}
      >
        <div>
          <p className="label mb-4 flex items-center gap-2 text-black/60">
            <span className="h-1.5 w-1.5 rounded-full bg-black" />
            Suggest a site
          </p>
          <h2 className="display text-[clamp(1.9rem,9vw,3.25rem)] lg:text-[clamp(2.2rem,4.4vw,4.25rem)]">
            <span className="block">Know a great </span>
            <span className="block">wallpaper site?</span>
          </h2>
          <p className="mt-5 max-w-sm text-[15px] leading-relaxed text-black/65">
            Tell us about it and we&rsquo;ll take a look. We add sites with a
            good selection, clear categories and high-resolution downloads.
          </p>
        </div>

        {status === 'sent' ? (
          <div
            role="status"
            className="flex flex-col items-start justify-center gap-4"
          >
            <span className="flex h-12 w-12 items-center justify-center rounded-full bg-black text-white">
              <Check size={22} strokeWidth={2} />
            </span>
            <h3 className="display text-4xl">Thanks, got it</h3>
            <p className="max-w-xs text-sm text-black/65">
              We&rsquo;ll check the site and add it if it fits.
            </p>
            <button
              onClick={reset}
              className="label rounded-[4px] border border-black px-5 py-3.5 transition hover:bg-black hover:text-white"
            >
              Suggest another
            </button>
          </div>
        ) : (
          <form onSubmit={submit} className="space-y-4">
            <input type="hidden" name="form" value="suggest-a-site" />
            <input
              type="text"
              name="website"
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
              className="absolute -left-[9999px] h-0 w-0 opacity-0"
            />

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="sg-name" className={label}>
                  Site name
                </label>
                <input
                  id="sg-name"
                  name="site_name"
                  required
                  placeholder="Example Wallpapers"
                  className={field}
                />
              </div>
              <div>
                <label htmlFor="sg-url" className={label}>
                  Website link
                </label>
                <input
                  id="sg-url"
                  name="site_url"
                  type="url"
                  required
                  placeholder="https://example.com"
                  className={field}
                />
              </div>
            </div>

            <div>
              <label htmlFor="sg-why" className={label}>
                Why is it good?
              </label>
              <textarea
                id="sg-why"
                name="why"
                required
                rows={4}
                maxLength={400}
                placeholder="Great 4K phone wallpapers, easy to browse..."
                className={`${field} resize-none`}
              />
            </div>

            <div>
              <label htmlFor="sg-email" className={label}>
                Your email (optional)
              </label>
              <input
                id="sg-email"
                name="email"
                type="email"
                placeholder="you@example.com"
                className={field}
              />
            </div>

            {status === 'error' && (
              <p role="alert" className="text-sm font-medium text-red-800">
                Could not send your suggestion. Please try again.
              </p>
            )}

            <button
              type="submit"
              disabled={status === 'sending'}
              className="label flex w-full items-center justify-between rounded-[4px] bg-black px-5 py-4 text-white transition hover:bg-black/85 disabled:opacity-60"
            >
              {status === 'sending' ? 'Sending...' : 'Send suggestion'}
              <ArrowRight size={16} strokeWidth={1.75} />
            </button>
          </form>
        )}
      </div>
    </section>
  )
}