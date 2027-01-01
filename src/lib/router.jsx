import { useEffect, useState } from 'react'

const EVENT = 'app:navigate'

// Returns the current address path, for example "/" or "/privacy"
export function usePath() {
  const [path, setPath] = useState(() => window.location.pathname)

  useEffect(() => {
    const sync = () => setPath(window.location.pathname)
    window.addEventListener('popstate', sync)
    window.addEventListener(EVENT, sync)
    return () => {
      window.removeEventListener('popstate', sync)
      window.removeEventListener(EVENT, sync)
    }
  }, [])

  return path
}

export function navigate(to) {
  const url = new URL(to, window.location.origin)
  const samePage = url.pathname === window.location.pathname
  window.history.pushState({}, '', url.pathname + url.search + url.hash)

  if (samePage) {
    // Same page: just scroll
    if (url.hash) {
      document
        .getElementById(decodeURIComponent(url.hash.slice(1)))
        ?.scrollIntoView({ behavior: 'smooth' })
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  } else {
    window.dispatchEvent(new Event(EVENT))
  }
}

// Works like <a>, but switches pages without reloading
export function Link({ to, onClick, ...props }) {
  const handle = (e) => {
    onClick?.(e)
    if (
      e.defaultPrevented ||
      e.button !== 0 ||
      e.metaKey ||
      e.ctrlKey ||
      e.shiftKey ||
      e.altKey ||
      props.target
    ) {
      return
    }
    e.preventDefault()
    navigate(to)
  }

  return <a href={to} {...props} onClick={handle} />
}