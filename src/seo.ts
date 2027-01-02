import { profile } from './data/profile'

/** Title, description, canonical and share tags for one page. */
export function pageMeta(title: string, description: string, path: string) {
  const url = `${profile.url}${path}`
  const image = `${profile.url}/og.jpg`

  return [
    { title },
    { name: 'description', content: description },
    { tagName: 'link', rel: 'canonical', href: url },
    { property: 'og:type', content: 'website' },
    { property: 'og:site_name', content: profile.name },
    { property: 'og:title', content: title },
    { property: 'og:description', content: description },
    { property: 'og:url', content: url },
    { property: 'og:image', content: image },
    { property: 'og:locale', content: 'en_ZA' },
    { name: 'twitter:card', content: 'summary_large_image' },
  ]
}
