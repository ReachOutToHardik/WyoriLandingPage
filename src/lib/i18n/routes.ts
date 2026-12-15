/**
 * Which tools exist in which language, and at what URL. Small on purpose: it is imported by
 * client components (language switcher) and must not pull in the translated page text.
 */

export const SITE = 'https://www.wyori.app'

export type Lang = 'es' | 'id' | 'hi'
export const LANGS: Lang[] = ['es', 'id', 'hi']

export const LANG_LABEL: Record<Lang | 'en', string> = {
  en: 'English',
  es: 'Español',
  id: 'Bahasa Indonesia',
  hi: 'हिन्दी',
}

export type ToolId = 'cutter' | 'speed' | 'volume' | 'extractor' | 'converter'

export const LOCAL_TOOLS: { id: ToolId; en: string; slugs: Record<Lang, string> }[] = [
  { id: 'cutter', en: '/tools/audio-trimmer', slugs: { es: 'cortar-audio', id: 'potong-audio', hi: 'audio-cutter' } },
  { id: 'speed', en: '/tools/audio-speed-changer', slugs: { es: 'cambiar-velocidad-audio', id: 'ubah-kecepatan-audio', hi: 'audio-speed-changer' } },
  { id: 'volume', en: '/tools/volume-booster', slugs: { es: 'subir-volumen-audio', id: 'penguat-volume-audio', hi: 'volume-booster' } },
  { id: 'extractor', en: '/tools/audio-extractor', slugs: { es: 'extraer-audio-de-video', id: 'ekstrak-audio-dari-video', hi: 'video-se-audio' } },
  { id: 'converter', en: '/tools/mp3-converter', slugs: { es: 'convertidor-mp3', id: 'konverter-mp3', hi: 'mp3-converter' } },
]

export const localPath = (lang: Lang, id: ToolId) => `/${lang}/${LOCAL_TOOLS.find((t) => t.id === id)!.slugs[lang]}`

/** All language versions of a tool (English path or localized path both work as input). */
export function versionsOf(path: string): { lang: Lang | 'en'; href: string }[] | null {
  const tool = LOCAL_TOOLS.find((t) => t.en === path || LANGS.some((l) => `/${l}/${t.slugs[l]}` === path))
  if (!tool) return null
  return [{ lang: 'en' as const, href: tool.en }, ...LANGS.map((l) => ({ lang: l, href: `/${l}/${tool.slugs[l]}` }))]
}

/** hreflang map for Next.js metadata `alternates.languages`. */
export function hreflang(path: string): Record<string, string> | undefined {
  const v = versionsOf(path)
  if (!v) return undefined
  const map: Record<string, string> = {}
  for (const x of v) map[x.lang] = `${SITE}${x.href}`
  map['x-default'] = `${SITE}${v[0].href}`
  return map
}

export const HOME_HREFLANG: Record<string, string> = {
  en: SITE,
  es: `${SITE}/es`,
  id: `${SITE}/id`,
  hi: `${SITE}/hi`,
  'x-default': SITE,
}
