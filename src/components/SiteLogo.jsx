import { useState } from 'react'

function hostOf(url) {
  try {
    return new URL(url).hostname
  } catch {
    return ''
  }
}

export default function SiteLogo({ site, size = 48 }) {
  const [failed, setFailed] = useState(false)
  const host = hostOf(site.url)
  const src =
    site.logo ||
    (host ? `https://www.google.com/s2/favicons?domain=${host}&sz=64` : '')

  if (!src || failed) {
    return (
      <div
        style={{ width: size, height: size }}
        className="display flex shrink-0 items-center justify-center rounded-xl bg-ink text-2xl text-paper"
        aria-hidden="true"
      >
        {site.name.charAt(0)}
      </div>
    )
  }

  return (
    <img
      src={src}
      alt=""
      width={size}
      height={size}
      loading="lazy"
      onError={() => setFailed(true)}
      style={{ width: size, height: size }}
      className="shrink-0 rounded-xl bg-white object-contain p-2"
    />
  )
}