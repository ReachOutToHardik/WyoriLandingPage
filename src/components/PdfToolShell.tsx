'use client'

import { useRef, useState } from 'react'
import Link from 'next/link'
import { Upload, Lock, ArrowLeft, FileText, Loader2, CheckCircle2 } from 'lucide-react'

/** Shared frame for single-PDF tools: header, drop zone, file bar, messages and a centred busy overlay. */
export default function PdfToolShell({
  title,
  crumb,
  subtitle,
  file,
  onFile,
  onReset,
  pageCount,
  error,
  done,
  busy,
  children,
}: {
  title: string
  crumb: string
  subtitle: string
  file: File | null
  onFile: (f: File) => void
  onReset: () => void
  pageCount?: number
  error?: string
  done?: string
  busy?: string
  children?: React.ReactNode
}) {
  const [dragging, setDragging] = useState(false)
  const input = useRef<HTMLInputElement>(null)
  const pick = (f?: File | null) => {
    if (f) onFile(f)
    if (input.current) input.current.value = ''
  }
  return (
    <div className="text-charcoal dark:text-white">
      <section className="px-6 pt-12 md:pt-16 pb-6 text-center">
        <nav aria-label="Breadcrumb" className="flex items-center justify-center gap-1.5 text-xs text-medium-gray mb-5">
          <Link href="/" className="hover:text-charcoal dark:hover:text-white">Home</Link>
          <span aria-hidden>›</span>
          <Link href="/tools#pdf" className="hover:text-charcoal dark:hover:text-white">PDF tools</Link>
          <span aria-hidden>›</span>
          <span className="text-charcoal dark:text-white">{crumb}</span>
        </nav>
        <h1 className="text-[34px] md:text-5xl font-serif font-extrabold tracking-tight leading-tight mb-3">{title}</h1>
        <p className="text-[15px] md:text-base text-medium-gray max-w-xl mx-auto leading-relaxed">{subtitle}</p>
      </section>

      <section className="px-4 md:px-6 pb-14 max-w-6xl mx-auto">
        {!file ? (
          <label
            onDragOver={(e) => { e.preventDefault(); setDragging(true) }}
            onDragLeave={() => setDragging(false)}
            onDrop={(e) => { e.preventDefault(); setDragging(false); pick(e.dataTransfer.files?.[0]) }}
            className={`block max-w-3xl mx-auto rounded-2xl border-2 border-dashed px-6 py-12 md:py-16 text-center cursor-pointer transition-colors ${
              dragging ? 'border-[#FF5A00] bg-[#FF5A00]/5' : 'border-neutral-300 dark:border-neutral-700 hover:border-[#FF5A00] bg-white dark:bg-neutral-950'
            }`}
          >
            <input ref={input} type="file" accept="application/pdf,.pdf" className="sr-only" onChange={(e) => pick(e.target.files?.[0])} />
            <Upload className="w-8 h-8 mx-auto text-[#FF5A00] mb-4" />
            <span className="block text-lg font-bold mb-1">Drop a PDF here</span>
            <span className="block text-sm text-medium-gray mb-6">or choose one from your device</span>
            <span className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#FF5A00] hover:bg-[#E65100] text-white text-sm font-bold transition-colors">Choose PDF</span>
            <span className="block text-xs text-medium-gray mt-6">
              <Lock className="inline w-3.5 h-3.5 mr-1 -mt-0.5" />Processed on your device. Nothing is uploaded.
            </span>
          </label>
        ) : (
          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-3">
              <button onClick={onReset} className="p-2 rounded-lg text-medium-gray hover:text-charcoal dark:hover:text-white hover:bg-neutral-100 dark:hover:bg-neutral-900" aria-label="Choose a different PDF">
                <ArrowLeft className="w-4 h-4" />
              </button>
              <FileText className="w-5 h-5 text-medium-gray" />
              <div className="min-w-0 flex-1">
                <div className="text-sm font-bold truncate">{file.name}</div>
                <div className="text-[12px] text-medium-gray font-mono">
                  {(file.size / 1024 / 1024).toFixed(2)} MB{pageCount ? ` · ${pageCount} page${pageCount === 1 ? '' : 's'}` : ''}
                </div>
              </div>
            </div>
            {error && (
              <div role="alert" className="p-4 rounded-xl border border-red-200 dark:border-red-900 bg-red-50 dark:bg-red-950/40 text-sm text-red-700 dark:text-red-300">
                {error}
                {error.includes('password') && <> <Link href="/tools/unlock-pdf" className="font-semibold underline">Open Unlock PDF</Link></>}
              </div>
            )}
            {done && (
              <div role="status" className="p-4 rounded-xl border border-emerald-200 dark:border-emerald-900 bg-emerald-50 dark:bg-emerald-950/30 text-sm text-emerald-700 dark:text-emerald-300 flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 shrink-0" />{done}
              </div>
            )}
            {children}
          </div>
        )}
      </section>

      {busy && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-[2px] flex items-center justify-center p-4" role="status" aria-live="polite">
          <div className="w-full max-w-sm rounded-2xl bg-white dark:bg-neutral-950 border border-border dark:border-neutral-800 shadow-2xl p-7 text-center">
            <Loader2 className="w-10 h-10 animate-spin text-[#FF5A00] mx-auto mb-4" />
            <p className="font-bold mb-1">{busy}</p>
            <p className="text-[13px] text-medium-gray">On your device. Keep this tab open.</p>
          </div>
        </div>
      )}
    </div>
  )
}

export function downloadBlob(blob: Blob, name: string) {
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = name
  document.body.appendChild(a)
  a.click()
  a.remove()
  setTimeout(() => URL.revokeObjectURL(url), 2000)
}
