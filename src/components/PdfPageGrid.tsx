'use client'

import { useEffect, useRef, useState } from 'react'
import { Check, Loader2, X } from 'lucide-react'
import { openPdf, renderToCanvas, loadPdfjs, PdfPasswordError } from '@/lib/pdfRender'

const THUMB_SCALE = 0.3
const MAX_THUMBS = 300

/** Opens a PDF with pdf.js and renders a small preview of each page. */
export function usePdfThumbs(file: File | null) {
  const [numPages, setNumPages] = useState(0)
  const [thumbs, setThumbs] = useState<string[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const run = useRef(0)

  useEffect(() => {
    const t = setTimeout(() => loadPdfjs().catch(() => {}), 1500)
    return () => clearTimeout(t)
  }, [])

  useEffect(() => {
    const id = ++run.current
    setNumPages(0)
    setThumbs([])
    setError('')
    if (!file) return
    setLoading(true)
    let destroy: (() => void) | undefined
    ;(async () => {
      try {
        const doc = await openPdf(new Uint8Array(await file.arrayBuffer()))
        destroy = () => doc.destroy().catch(() => {})
        if (id !== run.current) return destroy()
        setNumPages(doc.numPages)
        setLoading(false)
        const urls: string[] = []
        for (let n = 1; n <= Math.min(doc.numPages, MAX_THUMBS); n++) {
          if (id !== run.current) break
          const c = await renderToCanvas(doc, n, THUMB_SCALE)
          urls.push(c.toDataURL('image/jpeg', 0.7))
          setThumbs([...urls])
        }
      } catch (e) {
        if (id !== run.current) return
        setLoading(false)
        setError(e instanceof PdfPasswordError ? e.message : 'This file could not be opened as a PDF. It may be damaged or not a PDF.')
      }
    })()
    return () => destroy?.()
  }, [file])

  return { numPages, thumbs, loading, error }
}

/** Grid of real page previews. `marked` pages are highlighted in the given tone. */
export function PdfPageGrid({
  numPages,
  thumbs,
  marked,
  onToggle,
  tone = 'select',
}: {
  numPages: number
  thumbs: string[]
  marked: Set<number>
  onToggle: (page: number) => void
  tone?: 'select' | 'delete'
}) {
  const pages = Array.from({ length: Math.min(numPages, MAX_THUMBS) }, (_, i) => i + 1)
  const color = tone === 'delete' ? 'border-red-500' : 'border-[#FF5A00]'
  const badge = tone === 'delete' ? 'bg-red-500' : 'bg-[#FF5A00]'
  return (
    <>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
        {pages.map((n) => {
          const on = marked.has(n)
          return (
            <button
              key={n}
              type="button"
              onClick={() => onToggle(n)}
              aria-pressed={on}
              aria-label={`${tone === 'delete' ? 'Mark for deletion' : 'Select'}: page ${n}`}
              className={`relative rounded-xl border-2 overflow-hidden bg-neutral-100 dark:bg-neutral-900 text-left transition-colors ${on ? color : 'border-transparent hover:border-neutral-300 dark:hover:border-neutral-700'}`}
            >
              {thumbs[n - 1] ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={thumbs[n - 1]} alt={`Page ${n} preview`} className={`w-full h-auto block ${on && tone === 'delete' ? 'opacity-40' : ''}`} />
              ) : (
                <div className="aspect-[3/4] flex items-center justify-center"><Loader2 className="w-4 h-4 animate-spin text-medium-gray" /></div>
              )}
              <span className={`absolute top-2 left-2 w-6 h-6 rounded-md flex items-center justify-center text-white ${on ? badge : 'bg-black/30'}`}>
                {on && (tone === 'delete' ? <X className="w-4 h-4" /> : <Check className="w-4 h-4" />)}
              </span>
              <span className="block px-2 py-1.5 bg-white dark:bg-neutral-950 text-[12px] font-semibold">Page {n}</span>
            </button>
          )
        })}
      </div>
      {numPages > MAX_THUMBS && <p className="text-xs text-medium-gray mt-2">Previews show the first {MAX_THUMBS} pages; page-number input covers the rest.</p>}
    </>
  )
}

/** Parse "1-3, 5, 8-10" into sorted unique page numbers within 1..max. */
export function parseRanges(text: string, max: number): number[] {
  const out = new Set<number>()
  for (const part of text.split(',')) {
    const m = part.trim().match(/^(\d+)\s*(?:-\s*(\d+))?$/)
    if (!m) continue
    let a = Number(m[1])
    let b = m[2] ? Number(m[2]) : a
    if (a > b) [a, b] = [b, a]
    for (let n = Math.max(1, a); n <= Math.min(max, b); n++) out.add(n)
  }
  return [...out].sort((x, y) => x - y)
}

export function toRanges(pages: number[]): string {
  const s = [...pages].sort((a, b) => a - b)
  const parts: string[] = []
  for (let i = 0; i < s.length; i++) {
    let j = i
    while (j + 1 < s.length && s[j + 1] === s[j] + 1) j++
    parts.push(i === j ? `${s[i]}` : `${s[i]}-${s[j]}`)
    i = j
  }
  return parts.join(', ')
}
