import type { MetadataRoute } from 'next'
import { ALL_TOOLS, AUDIO_TOOLS, IMAGE_TOOLS, IMAGE_SIZE_PAGES, FORMAT_PAGES } from '@/lib/toolsCatalog'
import { BLOG_SLUGS } from '@/lib/blogPosts'

const BASE = 'https://www.wyori.app'

/**
 * Only pages that exist and are meant to be indexed. Thin variants (e.g. home-loan amount pages)
 * are noindexed and deliberately left out.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date()
  const entry = (path: string, priority: number, changeFrequency: 'weekly' | 'monthly' | 'yearly' = 'monthly') => ({
    url: `${BASE}${path}`,
    lastModified: now,
    changeFrequency,
    priority,
  })

  const toolPaths = new Set(ALL_TOOLS.map((t) => t.href))
  for (const p of IMAGE_SIZE_PAGES) toolPaths.add(p.href)
  for (const p of FORMAT_PAGES) toolPaths.add(p.href)
  const audio = new Set([...AUDIO_TOOLS.map((t) => t.href), ...FORMAT_PAGES.map((p) => p.href)])
  const image = new Set([...IMAGE_TOOLS.map((t) => t.href)])

  return [
    entry('', 1, 'weekly'),
    entry('/tools', 0.95, 'weekly'),
    ...[...toolPaths].map((p) => entry(p, audio.has(p) ? 0.9 : image.has(p) ? 0.7 : 0.6)),
    entry('/url-shortener', 0.5),
    entry('/qr-code-generator', 0.5),
    entry('/blog', 0.5, 'weekly'),
    ...BLOG_SLUGS.map((s) => entry(`/blog/${s}`, 0.5)),
    entry('/about', 0.3),
    entry('/contact', 0.3),
    entry('/privacy', 0.2, 'yearly'),
    entry('/terms', 0.2, 'yearly'),
  ]
}
