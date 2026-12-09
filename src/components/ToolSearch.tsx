'use client'

import { useMemo, useState, useRef, useEffect } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { Search, ArrowRight } from 'lucide-react'
import { ALL_TOOLS } from '@/lib/toolsCatalog'

// Extra words people actually type, mapped to tools
const ALIASES: Record<string, string[]> = {
  '/tools/audio-trimmer': ['cut', 'cutter', 'crop', 'trim', 'mp3 cutter', 'split audio', 'shorten'],
  '/tools/audio-speed-changer': ['speed', 'faster', 'slower', 'slow down', 'tempo', 'nightcore', 'slowed'],
  '/tools/volume-booster': ['louder', 'loud', 'amplify', 'increase volume', 'gain'],
  '/tools/audio-extractor': ['video to mp3', 'mp4 to mp3', 'extract', 'rip', 'soundtrack'],
  '/tools/mp3-converter': ['convert', 'wav to mp3', 'm4a to mp3', 'flac', 'ogg', 'format'],
  '/tools/pitch-changer': ['key', 'transpose', 'semitone', 'chipmunk', 'deep voice'],
  '/tools/bass-booster': ['bass', 'boost bass', '808', 'subwoofer'],
  '/tools/reverse-audio': ['backwards', 'reverse'],
  '/tools/ringtone-maker': ['ringtone', 'alarm', 'notification sound'],
  '/tools/voice-recorder': ['record', 'microphone', 'mic'],
  '/tools/merge-pdf': ['combine pdf', 'join pdf'],
  '/tools/image-compressor': ['reduce image size', 'kb', 'resize photo', 'compress photo'],
  '/tools/percentage-calculator': ['percent', '%'],
}

export default function ToolSearch({ autoFocus = false }: { autoFocus?: boolean }) {
  const [q, setQ] = useState('')
  const [active, setActive] = useState(0)
  const router = useRouter()
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (autoFocus && window.matchMedia('(min-width: 768px)').matches) inputRef.current?.focus()
  }, [autoFocus])

  const results = useMemo(() => {
    const term = q.trim().toLowerCase()
    if (!term) return []
    const words = term.split(/\s+/)
    return ALL_TOOLS.map((t) => {
      const hay = `${t.name} ${t.desc} ${(ALIASES[t.href] ?? []).join(' ')}`.toLowerCase()
      let score = 0
      if (t.name.toLowerCase().startsWith(term)) score += 5
      if (hay.includes(term)) score += 3
      for (const w of words) if (hay.includes(w)) score += 1
      return { t, score }
    })
      .filter((r) => r.score >= words.length)
      .sort((a, b) => b.score - a.score)
      .slice(0, 6)
      .map((r) => r.t)
  }, [q])

  return (
    <div className="relative w-full max-w-xl mx-auto lg:mx-0">
      <form
        role="search"
        onSubmit={(e) => {
          e.preventDefault()
          const pick = results[active] ?? results[0]
          if (pick) router.push(pick.href)
        }}
        className="flex items-center gap-3 bg-white dark:bg-neutral-950 border border-border dark:border-neutral-800 rounded-2xl pl-4 pr-2 py-2 shadow-lg shadow-black/5 focus-within:border-[#FF5A00] transition-colors"
      >
        <Search className="w-5 h-5 text-medium-gray shrink-0" aria-hidden />
        <input
          ref={inputRef}
          value={q}
          onChange={(e) => {
            setQ(e.target.value)
            setActive(0)
          }}
          onKeyDown={(e) => {
            if (e.key === 'ArrowDown') {
              e.preventDefault()
              setActive((a) => Math.min(a + 1, results.length - 1))
            } else if (e.key === 'ArrowUp') {
              e.preventDefault()
              setActive((a) => Math.max(a - 1, 0))
            }
          }}
          placeholder="What do you need? e.g. cut mp3, merge pdf, 20kb photo"
          aria-label="Search tools"
          className="flex-1 bg-transparent py-2 text-[15px] text-charcoal dark:text-white placeholder:text-medium-gray focus:outline-none min-w-0"
        />
        <button type="submit" className="px-4 py-2.5 rounded-xl bg-[#FF5A00] hover:bg-[#E65100] text-white text-sm font-bold transition-colors shrink-0">
          Go
        </button>
      </form>

      {q.trim() && (
        <div className="absolute z-30 left-0 right-0 mt-2 bg-white dark:bg-neutral-950 border border-border dark:border-neutral-800 rounded-2xl shadow-2xl overflow-hidden text-left">
          {results.length === 0 ? (
            <div className="px-5 py-4 text-sm text-medium-gray">
              No tool for that yet. <Link href="/tools" className="text-[#FF5A00] font-semibold">Browse all tools</Link>
            </div>
          ) : (
            <ul>
              {results.map((t, i) => (
                <li key={t.href}>
                  <Link
                    href={t.href}
                    onMouseEnter={() => setActive(i)}
                    className={`flex items-center gap-3 px-4 py-3 transition-colors ${i === active ? 'bg-[#FF5A00]/10' : ''}`}
                  >
                    <span className="w-9 h-9 rounded-xl bg-[#FF5A00]/10 flex items-center justify-center shrink-0">
                      <t.icon className="w-4.5 h-4.5 text-[#FF5A00]" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-sm font-semibold text-charcoal dark:text-white">{t.name}</span>
                      <span className="block text-xs text-medium-gray truncate">{t.desc}</span>
                    </span>
                    <ArrowRight className="w-4 h-4 text-medium-gray shrink-0" />
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </div>
  )
}
