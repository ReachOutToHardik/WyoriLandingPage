import Link from 'next/link'
import { Languages } from 'lucide-react'
import { LANG_LABEL, versionsOf } from '@/lib/i18n/routes'

/** "Also available in: Español · Bahasa Indonesia · हिन्दी" for a tool page (any language version). */
export default function LanguageLinks({ path, label = 'Also available in' }: { path: string; label?: string }) {
  const versions = versionsOf(path)
  if (!versions) return null
  const others = versions.filter((v) => v.href !== path)
  return (
    <p className="max-w-3xl mx-auto mt-3 text-center text-sm text-medium-gray flex flex-wrap items-center justify-center gap-x-2 gap-y-1">
      <Languages className="w-4 h-4" aria-hidden />
      <span>{label}:</span>
      {others.map((v, i) => (
        <span key={v.href} className="flex items-center gap-2">
          <Link href={v.href} hrefLang={v.lang} lang={v.lang} prefetch={false} className="font-semibold text-charcoal dark:text-white hover:text-[#FF5A00]">
            {LANG_LABEL[v.lang]}
          </Link>
          {i < others.length - 1 && <span aria-hidden>·</span>}
        </span>
      ))}
    </p>
  )
}
