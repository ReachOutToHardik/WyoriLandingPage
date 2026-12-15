'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { FileText, Upload, Download, Loader2, Lock, ArrowLeft, Check, CheckCircle2 } from 'lucide-react'
import { openPdf, renderToCanvas, canvasToBlob, loadPdfjs, PdfPasswordError, type PdfDoc } from '@/lib/pdfRender'

type Fmt = 'png' | 'jpg'
const DPI = [
  { value: 72, label: '72 DPI (screen)' },
  { value: 150, label: '150 DPI (sharp)' },
  { value: 300, label: '300 DPI (print)' },
]
const THUMB_SCALE = 0.35
const MAX_THUMBS = 200

function triggerDownload(blob: Blob, name: string) {
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = name
  document.body.appendChild(a)
  a.click()
  a.remove()
  setTimeout(() => URL.revokeObjectURL(url), 2000)
}

export default function PdfToImagePage() {
  const [file, setFile] = useState<File | null>(null)
  const [doc, setDoc] = useState<PdfDoc | null>(null)
  const [thumbs, setThumbs] = useState<string[]>([])
  const [selected, setSelected] = useState<Set<number>>(new Set())
  const [fmt, setFmt] = useState<Fmt>('png')
  const [dpi, setDpi] = useState(150)
  const [loading, setLoading] = useState(false)
  const [progress, setProgress] = useState<{ done: number; total: number } | null>(null)
  const [error, setError] = useState('')
  const [doneMsg, setDoneMsg] = useState('')
  const [dragging, setDragging] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)
  const loadId = useRef(0)

  // warm the PDF engine while the visitor reads the page
  useEffect(() => {
    const t = setTimeout(() => loadPdfjs().catch(() => {}), 1500)
    return () => clearTimeout(t)
  }, [])

  const baseName = file ? file.name.replace(/\.pdf$/i, '') : 'pdf'
  const ext = fmt === 'png' ? 'png' : 'jpg'
  const mime = fmt === 'png' ? 'image/png' : 'image/jpeg'

  const reset = () => {
    loadId.current++
    doc?.destroy().catch(() => {})
    setFile(null)
    setDoc(null)
    setThumbs([])
    setSelected(new Set())
    setError('')
    setDoneMsg('')
    if (inputRef.current) inputRef.current.value = ''
  }

  const load = async (f: File) => {
    reset()
    const id = ++loadId.current
    setFile(f)
    setLoading(true)
    try {
      const d = await openPdf(new Uint8Array(await f.arrayBuffer()))
      if (id !== loadId.current) return d.destroy()
      setDoc(d)
      setSelected(new Set(Array.from({ length: d.numPages }, (_, i) => i + 1)))
      setLoading(false)
      const urls: string[] = []
      for (let n = 1; n <= Math.min(d.numPages, MAX_THUMBS); n++) {
        if (id !== loadId.current) return
        const c = await renderToCanvas(d, n, THUMB_SCALE)
        urls.push(c.toDataURL('image/jpeg', 0.7))
        setThumbs([...urls])
      }
    } catch (e) {
      setLoading(false)
      setError(e instanceof PdfPasswordError ? e.message : 'This file could not be opened as a PDF. It may be damaged or not a PDF.')
    }
  }

  const exportPages = async (pages: number[]) => {
    if (!doc || pages.length === 0) return
    setError('')
    setDoneMsg('')
    setProgress({ done: 0, total: pages.length })
    try {
      const scale = dpi / 72
      if (pages.length === 1) {
        const blob = await canvasToBlob(await renderToCanvas(doc, pages[0], scale), mime)
        triggerDownload(blob, `${baseName}-page-${pages[0]}.${ext}`)
      } else {
        const { zipSync } = await import('fflate')
        const files: Record<string, Uint8Array> = {}
        for (let i = 0; i < pages.length; i++) {
          const blob = await canvasToBlob(await renderToCanvas(doc, pages[i], scale), mime)
          files[`${baseName}-page-${String(pages[i]).padStart(3, '0')}.${ext}`] = new Uint8Array(await blob.arrayBuffer())
          setProgress({ done: i + 1, total: pages.length })
        }
        // images are already compressed: store them without re-compressing
        const zip = zipSync(files, { level: 0 })
        triggerDownload(new Blob([zip as BlobPart], { type: 'application/zip' }), `${baseName}-${ext}-images.zip`)
      }
      setDoneMsg(pages.length === 1 ? `Saved page ${pages[0]} as ${ext.toUpperCase()}.` : `Saved ${pages.length} pages as ${ext.toUpperCase()} in a ZIP file.`)
    } catch {
      setError('Something went wrong while rendering. Try a lower DPI for very large pages.')
    } finally {
      setProgress(null)
    }
  }

  const toggle = (n: number) =>
    setSelected((s) => {
      const next = new Set(s)
      if (next.has(n)) next.delete(n)
      else next.add(n)
      return next
    })

  const allPages = doc ? Array.from({ length: doc.numPages }, (_, i) => i + 1) : []
  const selectedPages = allPages.filter((n) => selected.has(n))

  return (
    <div className="text-charcoal dark:text-white">
      <section className="px-6 pt-12 md:pt-16 pb-6 text-center">
        <nav aria-label="Breadcrumb" className="flex items-center justify-center gap-1.5 text-xs text-medium-gray mb-5">
          <Link href="/" className="hover:text-charcoal dark:hover:text-white">Home</Link>
          <span aria-hidden>›</span>
          <Link href="/tools#pdf" className="hover:text-charcoal dark:hover:text-white">PDF tools</Link>
          <span aria-hidden>›</span>
          <span className="text-charcoal dark:text-white">PDF to Image</span>
        </nav>
        <h1 className="text-[34px] md:text-5xl font-serif font-extrabold tracking-tight leading-tight mb-3">PDF to Image (JPG or PNG)</h1>
        <p className="text-[15px] md:text-base text-medium-gray max-w-xl mx-auto leading-relaxed">
          Turn every page of a PDF into a sharp JPG or PNG image, up to 300 DPI. Pick the pages you need and download them one by one or as a ZIP.
        </p>
      </section>

      <section className="px-4 md:px-6 pb-14 max-w-6xl mx-auto">
        {!file ? (
          <label
            onDragOver={(e) => { e.preventDefault(); setDragging(true) }}
            onDragLeave={() => setDragging(false)}
            onDrop={(e) => {
              e.preventDefault()
              setDragging(false)
              const f = e.dataTransfer.files?.[0]
              if (f) load(f)
            }}
            className={`block max-w-3xl mx-auto rounded-2xl border-2 border-dashed px-6 py-12 md:py-16 text-center cursor-pointer transition-colors ${
              dragging ? 'border-[#FF5A00] bg-[#FF5A00]/5' : 'border-neutral-300 dark:border-neutral-700 hover:border-[#FF5A00] bg-white dark:bg-neutral-950'
            }`}
          >
            <input ref={inputRef} type="file" accept="application/pdf,.pdf" className="sr-only" onChange={(e) => e.target.files?.[0] && load(e.target.files[0])} />
            <Upload className="w-8 h-8 mx-auto text-[#FF5A00] mb-4" />
            <span className="block text-lg font-bold mb-1">Drop a PDF here</span>
            <span className="block text-sm text-medium-gray mb-6">Every page becomes a separate image</span>
            <span className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#FF5A00] hover:bg-[#E65100] text-white text-sm font-bold transition-colors">Choose PDF</span>
            <span className="block text-xs text-medium-gray mt-6">
              <Lock className="inline w-3.5 h-3.5 mr-1 -mt-0.5" />Rendered on your device. Nothing is uploaded.
            </span>
          </label>
        ) : (
          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-3">
              <button onClick={reset} className="p-2 rounded-lg text-medium-gray hover:text-charcoal dark:hover:text-white hover:bg-neutral-100 dark:hover:bg-neutral-900" aria-label="Choose a different PDF">
                <ArrowLeft className="w-4 h-4" />
              </button>
              <FileText className="w-5 h-5 text-medium-gray" />
              <div className="min-w-0 flex-1">
                <div className="text-sm font-bold truncate">{file.name}</div>
                <div className="text-[12px] text-medium-gray font-mono">
                  {(file.size / 1024 / 1024).toFixed(2)} MB{doc ? ` · ${doc.numPages} page${doc.numPages === 1 ? '' : 's'}` : ''}
                </div>
              </div>
            </div>

            {error && <div role="alert" className="p-4 rounded-xl border border-red-200 dark:border-red-900 bg-red-50 dark:bg-red-950/40 text-sm text-red-700 dark:text-red-300">{error}{error.includes('password') && <> <Link href="/tools/unlock-pdf" className="font-semibold underline">Open Unlock PDF</Link></>}</div>}
            {doneMsg && <div role="status" className="p-4 rounded-xl border border-emerald-200 dark:border-emerald-900 bg-emerald-50 dark:bg-emerald-950/30 text-sm text-emerald-700 dark:text-emerald-300 flex items-center gap-2"><CheckCircle2 className="w-4 h-4" />{doneMsg}</div>}

            {loading && (
              <div className="flex items-center justify-center gap-2 py-16 text-sm text-medium-gray">
                <Loader2 className="w-5 h-5 animate-spin text-[#FF5A00]" /> Opening PDF…
              </div>
            )}

            {doc && (
              <>
                <div className="rounded-2xl border border-border dark:border-neutral-800 bg-white dark:bg-neutral-950 p-4 flex flex-wrap items-center gap-x-5 gap-y-3 text-[13px]">
                  <div className="flex items-center gap-2">
                    <span className="font-semibold text-medium-gray">Format</span>
                    {(['png', 'jpg'] as Fmt[]).map((f) => (
                      <button key={f} onClick={() => setFmt(f)} aria-pressed={fmt === f} className={`px-3 py-1 rounded-md border text-[12px] font-semibold ${fmt === f ? 'bg-charcoal text-white border-charcoal dark:bg-white dark:text-black dark:border-white' : 'border-border dark:border-neutral-800 text-medium-gray'}`}>
                        {f.toUpperCase()}
                      </button>
                    ))}
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="font-semibold text-medium-gray">Resolution</span>
                    {DPI.map((d) => (
                      <button key={d.value} onClick={() => setDpi(d.value)} aria-pressed={dpi === d.value} className={`px-3 py-1 rounded-md border text-[12px] font-semibold ${dpi === d.value ? 'bg-charcoal text-white border-charcoal dark:bg-white dark:text-black dark:border-white' : 'border-border dark:border-neutral-800 text-medium-gray'}`}>
                        {d.label}
                      </button>
                    ))}
                  </div>
                  <div className="flex items-center gap-2 ml-auto">
                    <button onClick={() => setSelected(new Set(selected.size === allPages.length ? [] : allPages))} className="px-3 py-2 rounded-lg border border-border dark:border-neutral-800 text-[12px] font-semibold">
                      {selected.size === allPages.length ? 'Select none' : 'Select all'}
                    </button>
                    <button
                      onClick={() => exportPages(selectedPages)}
                      disabled={selectedPages.length === 0 || !!progress}
                      className="flex items-center gap-2 px-4 py-2 rounded-lg bg-[#FF5A00] hover:bg-[#E65100] text-white text-[13px] font-bold disabled:opacity-50"
                    >
                      <Download className="w-4 h-4" />
                      {selectedPages.length > 1 ? `Download ${selectedPages.length} pages (ZIP)` : `Download ${ext.toUpperCase()}`}
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
                  {allPages.slice(0, MAX_THUMBS).map((n) => {
                    const on = selected.has(n)
                    return (
                      <div key={n} className={`group relative rounded-xl border-2 overflow-hidden bg-neutral-100 dark:bg-neutral-900 transition-colors ${on ? 'border-[#FF5A00]' : 'border-transparent'}`}>
                        <button onClick={() => toggle(n)} className="block w-full" aria-pressed={on} aria-label={`Select page ${n}`}>
                          {thumbs[n - 1] ? (
                            // eslint-disable-next-line @next/next/no-img-element
                            <img src={thumbs[n - 1]} alt={`Page ${n} preview`} className="w-full h-auto block" />
                          ) : (
                            <div className="aspect-[3/4] flex items-center justify-center"><Loader2 className="w-4 h-4 animate-spin text-medium-gray" /></div>
                          )}
                        </button>
                        <span className={`absolute top-2 left-2 w-6 h-6 rounded-md flex items-center justify-center text-white ${on ? 'bg-[#FF5A00]' : 'bg-black/30'}`}>{on && <Check className="w-4 h-4" />}</span>
                        <div className="flex items-center justify-between px-2 py-1.5 bg-white dark:bg-neutral-950 text-[12px]">
                          <span className="font-semibold">Page {n}</span>
                          <button onClick={() => exportPages([n])} disabled={!!progress} className="text-[#FF5A00] font-semibold hover:underline disabled:opacity-50">
                            {ext.toUpperCase()}
                          </button>
                        </div>
                      </div>
                    )
                  })}
                </div>
                {doc.numPages > MAX_THUMBS && (
                  <p className="text-xs text-medium-gray">Previews show the first {MAX_THUMBS} pages; “Select all” and the ZIP include every page.</p>
                )}
              </>
            )}
          </div>
        )}
      </section>

      {progress && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-[2px] flex items-center justify-center p-4" role="status" aria-live="polite">
          <div className="w-full max-w-sm rounded-2xl bg-white dark:bg-neutral-950 border border-border dark:border-neutral-800 shadow-2xl p-7 text-center">
            <Loader2 className="w-10 h-10 animate-spin text-[#FF5A00] mx-auto mb-4" />
            <p className="font-bold mb-1">Rendering page {Math.min(progress.done + 1, progress.total)} of {progress.total}…</p>
            <p className="text-[13px] text-medium-gray">At {dpi} DPI on your device. Keep this tab open.</p>
          </div>
        </div>
      )}
    </div>
  )
}
