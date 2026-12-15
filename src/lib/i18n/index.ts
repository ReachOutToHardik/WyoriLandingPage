import type { Metadata } from 'next'
import es from './es'
import id from './id'
import hi from './hi'
import type { Locale } from './types'
import { LOCAL_TOOLS, SITE, hreflang, HOME_HREFLANG, type Lang, type ToolId } from './routes'

export const LOCALES: Record<Lang, Locale> = { es, id, hi }

export function toolBySlug(lang: Lang, slug: string) {
  return LOCAL_TOOLS.find((t) => t.slugs[lang] === slug)
}

export function localToolMetadata(lang: Lang, toolId: ToolId): Metadata {
  const tool = LOCAL_TOOLS.find((t) => t.id === toolId)!
  const c = LOCALES[lang].tools[toolId]
  const path = `/${lang}/${tool.slugs[lang]}`
  const url = `${SITE}${path}`
  const og = `/og?p=${tool.en}`
  return {
    title: c.metaTitle,
    description: c.metaDescription,
    alternates: { canonical: url, languages: hreflang(path) },
    openGraph: { title: c.metaTitle, description: c.metaDescription, url, siteName: 'Wyori', type: 'website', locale: LOCALES[lang].htmlLang, images: [{ url: og, width: 1200, height: 630 }] },
    twitter: { card: 'summary_large_image', title: c.metaTitle, description: c.metaDescription, images: [og] },
  }
}

export function hubMetadata(lang: Lang): Metadata {
  const h = LOCALES[lang].hub
  const url = `${SITE}/${lang}`
  return {
    title: { absolute: `${h.metaTitle} | Wyori` },
    description: h.metaDescription,
    alternates: { canonical: url, languages: HOME_HREFLANG },
    openGraph: { title: h.metaTitle, description: h.metaDescription, url, siteName: 'Wyori', type: 'website', locale: LOCALES[lang].htmlLang, images: [{ url: `/og?p=/${lang}`, width: 1200, height: 630 }] },
  }
}
