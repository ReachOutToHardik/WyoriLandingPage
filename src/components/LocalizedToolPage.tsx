import Link from 'next/link'
import { ChevronDown, CheckCircle } from 'lucide-react'
import AudioStudioWorkspace, { type StudioTab } from '@/components/AudioStudioWorkspace'
import { LOCALES } from '@/lib/i18n'
import { LOCAL_TOOLS, SITE, type Lang, type ToolId } from '@/lib/i18n/routes'

const TAB: Record<ToolId, StudioTab> = { cutter: 'trim', speed: 'speed', volume: 'volume', extractor: 'trim', converter: 'trim' }

export default function LocalizedToolPage({ lang, toolId }: { lang: Lang; toolId: ToolId }) {
  const L = LOCALES[lang]
  const c = L.tools[toolId]
  const tool = LOCAL_TOOLS.find((t) => t.id === toolId)!
  const path = `/${lang}/${tool.slugs[lang]}`
  const url = `${SITE}${path}`
  const others = LOCAL_TOOLS.filter((t) => t.id !== toolId).map((t) => ({ name: L.tools[t.id].name, href: `/${lang}/${t.slugs[lang]}` }))

  const schemas = [
    {
      '@context': 'https://schema.org',
      '@type': 'WebApplication',
      name: c.title,
      url,
      inLanguage: L.htmlLang,
      description: c.subtitle,
      applicationCategory: 'MultimediaApplication',
      operatingSystem: 'Any',
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: L.ui.home, item: `${SITE}/${lang}` },
        { '@type': 'ListItem', position: 2, name: c.name, item: url },
      ],
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      inLanguage: L.htmlLang,
      mainEntity: c.faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
    },
  ]

  return (
    <div lang={L.htmlLang}>
      {schemas.map((s, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(s) }} />
      ))}

      <AudioStudioWorkspace
        initialTab={TAB[toolId]}
        toolTitle={c.title}
        toolSubtitle={c.subtitle}
        defaultFormat="mp3"
        currentPath={path}
        ui={L.ui}
        homeHref={`/${lang}`}
        toolsHref={`/${lang}`}
        nextLinks={others}
      />

      <div className="bg-[#fafafa] dark:bg-[#050505] border-t border-gray-100 dark:border-neutral-900">
        <div className="max-w-4xl mx-auto px-6 py-16 md:py-20 space-y-16">
          <section>
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mb-4">{c.intro.heading}</h2>
            <div className="space-y-4 text-[15px] leading-relaxed text-gray-600 dark:text-neutral-300">
              {c.intro.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </section>

          <section>
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mb-4">{c.details.heading}</h2>
            <div className="space-y-4 text-[15px] leading-relaxed text-gray-600 dark:text-neutral-300">
              {c.details.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </section>

          <section>
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mb-6">{L.page.howTo}</h2>
            <ol className="grid md:grid-cols-3 gap-4">
              {c.steps.map((s, i) => (
                <li key={s.title} className="bg-white dark:bg-neutral-900 border border-gray-100 dark:border-neutral-800 rounded-2xl p-6">
                  <div className="w-8 h-8 rounded-full bg-[#FF5A00] text-white text-sm font-bold flex items-center justify-center mb-3">{i + 1}</div>
                  <h3 className="font-bold text-gray-900 dark:text-white mb-1.5 text-[15px]">{s.title}</h3>
                  <p className="text-sm text-gray-500 dark:text-neutral-400 leading-relaxed">{s.body}</p>
                </li>
              ))}
            </ol>
          </section>

          <section>
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mb-6">{L.page.useCases}</h2>
            <ul className="grid sm:grid-cols-2 gap-3">
              {c.useCases.map((u) => (
                <li key={u} className="flex items-start gap-3 bg-white dark:bg-neutral-900 border border-gray-100 dark:border-neutral-800 rounded-xl p-4">
                  <CheckCircle className="w-5 h-5 text-[#FF5A00] shrink-0 mt-0.5" />
                  <span className="text-sm text-gray-800 dark:text-neutral-200">{u}</span>
                </li>
              ))}
            </ul>
          </section>

          <section>
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mb-6">{L.page.tips}</h2>
            <div className="grid sm:grid-cols-2 gap-4">
              {c.tips.map((t) => (
                <div key={t.title} className="bg-white dark:bg-neutral-900 border border-gray-100 dark:border-neutral-800 rounded-2xl p-6">
                  <h3 className="font-bold text-gray-900 dark:text-white mb-1.5 text-[15px]">{t.title}</h3>
                  <p className="text-sm text-gray-500 dark:text-neutral-400 leading-relaxed">{t.body}</p>
                </div>
              ))}
            </div>
          </section>

          <section>
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mb-6">{L.page.faq}</h2>
            <div className="divide-y divide-gray-100 dark:divide-neutral-800 border border-gray-100 dark:border-neutral-800 rounded-2xl overflow-hidden bg-white dark:bg-neutral-900">
              {c.faqs.map((f) => (
                <details key={f.q} className="group">
                  <summary className="flex items-center justify-between cursor-pointer list-none gap-4 px-6 py-5 hover:bg-gray-50 dark:hover:bg-neutral-800/50 transition-colors">
                    <h3 className="text-sm font-semibold text-gray-900 dark:text-white">{f.q}</h3>
                    <ChevronDown className="w-4 h-4 text-gray-400 group-open:rotate-180 transition-transform shrink-0" />
                  </summary>
                  <p className="px-6 pb-5 text-sm text-gray-600 dark:text-neutral-400 leading-relaxed">{f.a}</p>
                </details>
              ))}
            </div>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-5">{L.page.moreTools}</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {others.map((t) => (
                <Link key={t.href} href={t.href} prefetch={false} className="bg-white dark:bg-neutral-900 border border-gray-100 dark:border-neutral-800 rounded-xl p-4 text-sm font-semibold text-gray-900 dark:text-white hover:border-[#FF5A00]/40 hover:text-[#FF5A00] transition-colors">
                  {t.name}
                </Link>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  )
}
