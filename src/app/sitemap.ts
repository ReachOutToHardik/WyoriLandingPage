import type { MetadataRoute } from 'next'
import { ALL_TOOLS, AUDIO_TOOLS, IMAGE_TOOLS, IMAGE_SIZE_PAGES, FORMAT_PAGES } from '@/lib/toolsCatalog'
import { BLOG_SLUGS, POSTS } from '@/lib/blogPosts'
import LASTMOD from '@/lib/lastmod.json'
import { LANGS, LOCAL_TOOLS, HOME_HREFLANG, hreflang } from '@/lib/i18n/routes'

const BASE = 'https://www.wyori.app'
const DATES = LASTMOD as Record<string, string>

/** When a page last really changed (see scripts/gen-lastmod.mjs), not the time of this request. */
function lastChanged(path: string): string {
  const blog = path.match(/^\/blog\/(.+)$/)
  if (blog && POSTS[blog[1]]) return POSTS[blog[1]].updated ?? POSTS[blog[1]].date
  const lang = path.match(/^\/(es|id|hi)\/./)
  if (lang) return DATES[`/${lang[1]}/*`] ?? DATES['/']
  return DATES[path === '' ? '/' : path] ?? DATES['/']
}

/**
 * Only pages that exist and are meant to be indexed. Thin variants (e.g. home-loan amount pages)
 * are noindexed and deliberately left out. Pages with translations carry hreflang alternates.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const entry = (
    path: string,
    priority: number,
    changeFrequency: 'weekly' | 'monthly' | 'yearly' = 'monthly',
    languages?: Record<string, string>
  ): MetadataRoute.Sitemap[number] => ({
    url: `${BASE}${path}`,
    lastModified: lastChanged(path),
    changeFrequency,
    priority,
    ...(languages ? { alternates: { languages } } : {}),
  })

  const toolPaths = new Set(ALL_TOOLS.map((t) => t.href))
  for (const p of IMAGE_SIZE_PAGES) toolPaths.add(p.href)
  for (const p of FORMAT_PAGES) toolPaths.add(p.href)
  const audio = new Set([...AUDIO_TOOLS.map((t) => t.href), ...FORMAT_PAGES.map((p) => p.href)])
  const image = new Set([...IMAGE_TOOLS.map((t) => t.href)])

  return [
    entry('', 1, 'weekly', HOME_HREFLANG),
    entry('/tools', 0.95, 'weekly'),
    ...[...toolPaths].map((p) => entry(p, audio.has(p) ? 0.9 : image.has(p) ? 0.7 : 0.6, 'monthly', hreflang(p))),
    // translated audio tools and their language home pages
    ...LANGS.map((l) => entry(`/${l}`, 0.8, 'weekly', HOME_HREFLANG)),
    ...LANGS.flatMap((l) => LOCAL_TOOLS.map((t) => entry(`/${l}/${t.slugs[l]}`, 0.8, 'monthly', hreflang(`/${l}/${t.slugs[l]}`)))),
    entry('/url-shortener', 0.5),
    entry('/blog', 0.5, 'weekly'),
    ...BLOG_SLUGS.map((s) => entry(`/blog/${s}`, 0.5)),
    entry('/about', 0.3),
    entry('/contact', 0.3),
    entry('/privacy', 0.2, 'yearly'),
    entry('/terms', 0.2, 'yearly'),
  ]
}
