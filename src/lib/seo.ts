import { site } from '@/content/site'

/** Title, description, canonical link and Open Graph tags for a page's head(). */
export function seo({ title, description, path }: { title: string; description: string; path: string }) {
  const url = `${site.url}${path}`
  return {
    meta: [
      { title },
      { name: 'description', content: description },
      { property: 'og:title', content: title },
      { property: 'og:description', content: description },
      { property: 'og:url', content: url },
      { property: 'og:type', content: 'website' },
      { property: 'og:site_name', content: site.name },
    ],
    links: [{ rel: 'canonical', href: url }],
  }
}
