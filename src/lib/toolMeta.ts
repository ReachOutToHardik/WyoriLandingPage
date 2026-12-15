import { hreflang } from '@/lib/i18n/routes'
import type { Metadata } from 'next'

const SITE = 'https://www.wyori.app'

/** Metadata for a tool page. `title` gets " | Wyori" from the root layout template. */
export function toolMeta({ title, description, path, ogTitle }: { title: string; description: string; path: string; ogTitle?: string }): Metadata {
  const url = `${SITE}${path}`
  return {
    title,
    description,
    alternates: { canonical: url, languages: hreflang(path) },
    openGraph: {
      title: ogTitle ?? title,
      description,
      url,
      siteName: 'Wyori',
      type: 'website',
      images: [{ url: `/og?p=${path}`, width: 1200, height: 630, alt: ogTitle ?? title }],
    },
    twitter: { card: 'summary_large_image', title: ogTitle ?? title, description, images: [`/og?p=${path}`] },
  }
}
