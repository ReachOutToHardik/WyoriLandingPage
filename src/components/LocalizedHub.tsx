import Link from 'next/link'
import { ShieldCheck, Scissors, Gauge, Volume2, Video, Music, Languages } from 'lucide-react'
import { LOCALES } from '@/lib/i18n'
import { LOCAL_TOOLS, LANGS, LANG_LABEL, SITE, type Lang, type ToolId } from '@/lib/i18n/routes'

const ICON: Record<ToolId, React.ComponentType<{ className?: string }>> = {
  cutter: Scissors,
  speed: Gauge,
  volume: Volume2,
  extractor: Video,
  converter: Music,
}

export default function LocalizedHub({ lang }: { lang: Lang }) {
  const L = LOCALES[lang]
  const list = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    inLanguage: L.htmlLang,
    itemListElement: LOCAL_TOOLS.map((t, i) => ({ '@type': 'ListItem', position: i + 1, name: L.tools[t.id].name, url: `${SITE}/${lang}/${t.slugs[lang]}` })),
  }
  return (
    <div lang={L.htmlLang}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(list) }} />
      <section className="px-6 pt-14 md:pt-20 pb-12 text-center relative">
        <div className="absolute inset-x-0 top-0 h-[380px] -z-10 bg-[radial-gradient(ellipse_at_top,rgba(255,90,0,0.10),transparent_60%)]" />
        <div className="max-w-3xl mx-auto">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold text-[#FF5A00] bg-[#FF5A00]/10 border border-[#FF5A00]/20 mb-5">
            <ShieldCheck className="w-3.5 h-3.5" /> {L.ui.private}
          </span>
          <h1 className="text-4xl md:text-5xl font-serif font-extrabold tracking-tight text-charcoal dark:text-white mb-4 leading-tight">{L.hub.title}</h1>
          <p className="text-base md:text-lg text-medium-gray leading-relaxed">{L.hub.intro}</p>
        </div>
      </section>

      <section className="px-6 pb-14">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-2xl font-serif font-extrabold text-charcoal dark:text-white mb-6">{L.hub.toolsHeading}</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {LOCAL_TOOLS.map((t) => {
              const Icon = ICON[t.id]
              const c = L.tools[t.id]
              return (
                <Link key={t.id} href={`/${lang}/${t.slugs[lang]}`} className="group flex items-start gap-3 p-5 rounded-2xl border border-border dark:border-neutral-800 bg-white dark:bg-neutral-950 hover:border-[#FF5A00]/50 hover:shadow-md transition-all">
                  <span className="w-10 h-10 rounded-xl bg-[#FF5A00]/10 flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5 text-[#FF5A00]" />
                  </span>
                  <span className="min-w-0">
                    <span className="block font-bold text-charcoal dark:text-white group-hover:text-[#FF5A00] transition-colors">{c.title}</span>
                    <span className="block text-sm text-medium-gray mt-1 leading-snug">{c.subtitle}</span>
                  </span>
                </Link>
              )
            })}
          </div>
        </div>
      </section>

      <section className="px-6 py-14 border-t border-border/60 dark:border-neutral-900">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-2xl font-serif font-extrabold text-charcoal dark:text-white mb-6">{L.hub.whyHeading}</h2>
          <div className="grid sm:grid-cols-3 gap-4">
            {L.hub.why.map((w) => (
              <div key={w.title} className="p-6 rounded-2xl border border-border dark:border-neutral-800 bg-white dark:bg-neutral-950">
                <h3 className="font-bold text-charcoal dark:text-white mb-1.5">{w.title}</h3>
                <p className="text-sm text-medium-gray leading-relaxed">{w.body}</p>
              </div>
            ))}
          </div>
          <p className="mt-10 text-sm text-medium-gray flex flex-wrap items-center gap-x-3 gap-y-1">
            <Languages className="w-4 h-4" aria-hidden />
            {L.page.otherLanguages}:
            <Link href="/" hrefLang="en" className="font-semibold text-charcoal dark:text-white hover:text-[#FF5A00]">{LANG_LABEL.en}</Link>
            {LANGS.filter((l) => l !== lang).map((l) => (
              <Link key={l} href={`/${l}`} hrefLang={l} lang={l} className="font-semibold text-charcoal dark:text-white hover:text-[#FF5A00]">{LANG_LABEL[l]}</Link>
            ))}
          </p>
        </div>
      </section>
    </div>
  )
}
