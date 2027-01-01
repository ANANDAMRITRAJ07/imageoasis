import { useEffect } from 'react'
import { site } from '../data/site'

function upsert(selector, create, update) {
  let el = document.head.querySelector(selector)
  if (!el) {
    el = create()
    document.head.appendChild(el)
  }
  update(el)
}

export function usePageMeta({ title, description, path }) {
  useEffect(() => {
    document.title = title

    upsert(
      'meta[name="description"]',
      () => Object.assign(document.createElement('meta'), { name: 'description' }),
      (el) => el.setAttribute('content', description)
    )
    upsert(
      'link[rel="canonical"]',
      () => Object.assign(document.createElement('link'), { rel: 'canonical' }),
      (el) => el.setAttribute('href', site.url + path)
    )
  }, [title, description, path])
}