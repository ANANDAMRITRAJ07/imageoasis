import { useState } from 'react'

const DEFAULT_ENDPOINT = import.meta.env.VITE_FORM_ENDPOINT || ''

export function useFormSubmit(endpoint = DEFAULT_ENDPOINT) {
  const [status, setStatus] = useState('idle') // idle | sending | sent | error

  const submit = async (e) => {
    e.preventDefault()
    const form = e.currentTarget
    const data = new FormData(form)

    // Hidden spam trap: real visitors never fill this in
    if (data.get('website')) return

    setStatus('sending')
    try {
      if (endpoint) {
        const res = await fetch(endpoint, {
          method: 'POST',
          headers: { Accept: 'application/json' },
          body: data,
        })
        if (!res.ok) throw new Error('Request failed')
      } else {
        // Demo mode: pretend to send
        await new Promise((r) => setTimeout(r, 800))
      }
      form.reset()
      setStatus('sent')
    } catch {
      setStatus('error')
    }
  }

  return { status, submit, reset: () => setStatus('idle') }
}