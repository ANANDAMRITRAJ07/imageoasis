// ONE place to edit site-wide details.
// Everything reads from here: React pages, legal pages, index.html tags,
// sitemap.xml and robots.txt (the last three are generated at build time).
// Keep this file free of imports, because the build reads it too.

const name = 'Image Oasis'
const domain = 'aiimageoasis.com'

export const site = {
  // Identity
  name, // brand shown on the site
  publisher: 'AIImageOasis', // used in legal text and search engine data
  author: { name: 'Kumar Shrey' },
  tagline: 'The best wallpaper sites, in one place',
  description: `${name} is a hand-picked directory of the best wallpaper sites for your phone and desktop.`,

  // Address
  domain,
  url: `https://${domain}`, // no trailing slash
  ogImage: '/og.png', // file in the public folder
  themeColor: '#0f0f0f',

  // Contact (PLACEHOLDER: replace once you have a real mailbox)
  email: 'hello@aiimageoasis.com',

  // Legal pages
  formProvider: 'Formspree', // change if you use another form service
  updated: 'January 2, 2027', // update when you edit Privacy or Terms
  jurisdiction: '', // e.g. 'the laws of India'. Leave empty to hide the clause.

  // Pages listed in sitemap.xml. Add new pages here (for example '/about').
  sitemapPaths: ['/', '/privacy', '/terms'],
}