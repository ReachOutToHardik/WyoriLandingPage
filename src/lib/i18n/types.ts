import type { StudioStrings } from '@/lib/studioStrings'
import type { ToolId } from './routes'

export interface LocalToolContent {
  metaTitle: string
  metaDescription: string
  /** short name used in links and breadcrumbs */
  name: string
  title: string
  subtitle: string
  intro: { heading: string; paragraphs: string[] }
  /** second explanatory section: how it works, formats, quality */
  details: { heading: string; paragraphs: string[] }
  steps: { title: string; body: string }[]
  useCases: string[]
  /** practical tips with recommended settings */
  tips: { title: string; body: string }[]
  faqs: { q: string; a: string }[]
}

export interface Locale {
  /** BCP 47 code for <html lang> / lang attributes */
  htmlLang: string
  hub: {
    metaTitle: string
    metaDescription: string
    title: string
    intro: string
    toolsHeading: string
    whyHeading: string
    why: { title: string; body: string }[]
    /** longer explanation shown under the tool grid */
    details: { heading: string; paragraphs: string[] }
    faqs: { q: string; a: string }[]
  }
  page: {
    howTo: string
    useCases: string
    faq: string
    moreTools: string
    tips: string
    otherLanguages: string
  }
  ui: Partial<StudioStrings>
  tools: Record<ToolId, LocalToolContent>
}
