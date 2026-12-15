'use client'

import { useState } from 'react'
import { Download, Files } from 'lucide-react'
import PdfToolShell, { downloadBlob } from '@/components/PdfToolShell'
import { PdfPageGrid, usePdfThumbs, parseRanges, toRanges } from '@/components/PdfPageGrid'
import { extractPDFPages } from '@/lib/pdf-utils'

export default function SplitPdfPage() {
  const [file, setFile] = useState<File | null>(null)
  const { numPages, thumbs, loading, error: openError } = usePdfThumbs(file)
  const [selected, setSelected] = useState<Set<number>>(new Set())
  const [rangeText, setRangeText] = useState('')
  const [busy, setBusy] = useState('')
  const [error, setError] = useState('')
  const [done, setDone] = useState('')

  const base = file ? file.name.replace(/\.pdf$/i, '') : 'document'
  const pages = [...selected].sort((a, b) => a - b)

  const setPages = (next: Set<number>) => {
    setSelected(next)
    setRangeText(toRanges([...next]))
  }
  const toggle = (n: number) => {
    const next = new Set(selected)
    if (next.has(n)) next.delete(n)
    else next.add(n)
    setPages(next)
  }

  const run = async (label: string, job: () => Promise<void>) => {
    setError('')
    setDone('')
    setBusy(label)
    try {
      await job()
    } catch {
      setError('Something went wrong while splitting this PDF.')
    } finally {
      setBusy('')
    }
  }

  const extract = () =>
    run(`Extracting ${pages.length} page${pages.length === 1 ? '' : 's'}…`, async () => {
      const bytes = await extractPDFPages(await file!.arrayBuffer(), pages)
      downloadBlob(new Blob([bytes as BlobPart], { type: 'application/pdf' }), `${base}-pages-${toRanges(pages).replace(/, /g, '_')}.pdf`)
      setDone(`Saved pages ${toRanges(pages)} as one PDF.`)
    })

  const splitAll = () =>
    run(`Splitting ${numPages} pages…`, async () => {
      const buf = await file!.arrayBuffer()
      const { zipSync } = await import('fflate')
      const files: Record<string, Uint8Array> = {}
      for (let n = 1; n <= numPages; n++) {
        files[`${base}-page-${String(n).padStart(3, '0')}.pdf`] = await extractPDFPages(buf, [n])
      }
      downloadBlob(new Blob([zipSync(files, { level: 0 }) as BlobPart], { type: 'application/zip' }), `${base}-split.zip`)
      setDone(`Split into ${numPages} separate PDFs (one per page) in a ZIP file.`)
    })

  return (
    <PdfToolShell
      title="Split PDF"
      crumb="Split PDF"
      subtitle="Pull out the pages you need into a new PDF, or split every page into its own file. See real page previews before you split."
      file={file}
      onFile={(f) => { setFile(f); setSelected(new Set()); setRangeText(''); setDone(''); setError('') }}
      onReset={() => { setFile(null); setSelected(new Set()); setRangeText(''); setDone(''); setError('') }}
      pageCount={numPages}
      error={openError || error}
      done={done}
      busy={busy || (loading ? 'Opening PDF…' : '')}
    >
      {numPages > 0 && (
        <>
          <div className="rounded-2xl border border-border dark:border-neutral-800 bg-white dark:bg-neutral-950 p-4 space-y-3">
            <div className="flex flex-wrap items-center gap-2 text-[13px]">
              <label htmlFor="ranges" className="font-semibold text-medium-gray">Pages to extract</label>
              <input
                id="ranges"
                value={rangeText}
                onChange={(e) => { setRangeText(e.target.value); setSelected(new Set(parseRanges(e.target.value, numPages))) }}
                placeholder="e.g. 1-3, 5, 8-10"
                className="flex-1 min-w-[180px] px-3 py-2 rounded-lg border border-border dark:border-neutral-800 bg-transparent font-mono text-sm focus:outline-none focus:border-[#FF5A00]"
              />
              <button onClick={() => setPages(new Set())} className="px-3 py-2 rounded-lg border border-border dark:border-neutral-800 text-[12px] font-semibold">Clear</button>
            </div>
            <div className="flex flex-wrap gap-2">
              <button onClick={extract} disabled={pages.length === 0} className="flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#FF5A00] hover:bg-[#E65100] text-white text-[13px] font-bold disabled:opacity-50">
                <Download className="w-4 h-4" /> Extract {pages.length || ''} selected page{pages.length === 1 ? '' : 's'} as one PDF
              </button>
              <button onClick={splitAll} disabled={numPages < 2} className="flex items-center gap-2 px-4 py-2.5 rounded-lg border border-border dark:border-neutral-800 text-[13px] font-semibold disabled:opacity-50">
                <Files className="w-4 h-4" /> Split every page into its own PDF (ZIP)
              </button>
            </div>
            <p className="text-[12px] text-medium-gray">Click pages below to select them, or type page numbers and ranges.</p>
          </div>
          <PdfPageGrid numPages={numPages} thumbs={thumbs} marked={selected} onToggle={toggle} />
        </>
      )}
    </PdfToolShell>
  )
}
