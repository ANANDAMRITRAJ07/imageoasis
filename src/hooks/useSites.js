import { useEffect, useState } from 'react'
import Papa from 'papaparse'
import { localSites } from '../data/sites'

const SHEET_URL = import.meta.env.VITE_SHEET_URL || ''

function normalize(row, i) {
  const name = (row.name || '').trim()
  const url = (row.url || '').trim()
  // Only real web links are allowed
  if (!name || !/^https?:\/\//i.test(url)) return null

  const logo = (row.logo || '').trim()
  return {
    id: i + 1,
    name,
    url,
    description: (row.description || '').trim(),
    type: (row.type || 'Mixed').trim(),
    price: (row.price || 'Free').trim(),
    resolution: (row.resolution || 'HD').trim(),
    pick: /^(y|yes|true|1)$/i.test(String(row.pick ?? '').trim()),
    added: row.added ? new Date(row.added).getTime() || 0 : 0,
    logo: /^https:\/\//i.test(logo) ? logo : '',
  }
}

const fromLocal = () => localSites.map(normalize).filter(Boolean)

export function useSites() {
  const [state, setState] = useState(() =>
    SHEET_URL
      ? { sites: [], loading: true, source: 'sheet' }
      : { sites: fromLocal(), loading: false, source: 'local' }
  )

  useEffect(() => {
    if (!SHEET_URL) return

    Papa.parse(SHEET_URL, {
      download: true,
      header: true,
      skipEmptyLines: true,
      transformHeader: (h) => h.trim().toLowerCase(),
      complete: (res) => {
        const list = res.data.map(normalize).filter(Boolean)
        setState(
          list.length
            ? { sites: list, loading: false, source: 'sheet' }
            : { sites: fromLocal(), loading: false, source: 'local' }
        )
      },
      error: () =>
        setState({ sites: fromLocal(), loading: false, source: 'local' }),
    })
  }, [])

  return state
}