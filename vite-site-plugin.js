import { site } from './src/data/site.js'

const lookup = (path) =>
  path
    .split('.')
    .reduce((obj, key) => (obj == null ? undefined : obj[key]), site)

const esc = (v) =>
  String(v)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')

function jsonLd() {
  const data = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: site.name,
    url: `${site.url}/`,
    description: site.description,
    publisher: {
      '@type': 'Organization',
      name: site.publisher,
      url: `${site.url}/`,
      founder: { '@type': 'Person', name: site.author.name },
    },
  }
  const json = JSON.stringify(data).replace(/</g, '\\u003c')
  return `<script type="application/ld+json">${json}</script>`
}

export default function sitePlugin() {
  return {
    name: 'site-config',

    // Fills {{site.something}} tokens in index.html (dev and build)
    transformIndexHtml(html) {
      return html
        .replace('{{jsonld}}', jsonLd())
        .replace(/\{\{\s*site\.([\w.]+)\s*\}\}/g, (_, path) => {
          const value = lookup(path)
          if (value === undefined) {
            throw new Error(`index.html uses {{site.${path}}}, but site.js has no "${path}"`)
          }
          return esc(value)
        })
    },

    // Writes sitemap.xml and robots.txt into the build
    generateBundle() {
      const urls = site.sitemapPaths
        .map((p) => `  <url>\n    <loc>${esc(site.url + p)}</loc>\n  </url>`)
        .join('\n')

      this.emitFile({
        type: 'asset',
        fileName: 'sitemap.xml',
        source: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
      })

      this.emitFile({
        type: 'asset',
        fileName: 'robots.txt',
        source: `User-agent: *\nAllow: /\n\nSitemap: ${site.url}/sitemap.xml\n`,
      })
    },
  }
}