'use client'

import { useState } from 'react'
import { Download } from 'lucide-react'
import PdfToolShell, { downloadBlob } from '@/components/PdfToolShell'
import { PdfPageGrid, usePdfThumbs, parseRanges, toRanges } from '@/components/PdfPageGrid'
import { deletePDFPages } from '@/lib/pdf-utils'

export default function DeletePdfPagesPage() {
  const [file, setFile] = useState<File | null>(null)
  const { numPages, thumbs, loading, error: openError } = usePdfThumbs(file)
  const [marked, setMarked] = useState<Set<number>>(new Set())
  const [rangeText, setRangeText] = useState('')
  const [busy, setBusy] = useState('')
  const [error, setError] = useState('')
  const [done, setDone] = useState('')

  const base = file ? file.name.replace(/\.pdf$/i, '') : 'document'
  const pages = [...marked].sort((a, b) => a - b)
  const remaining = numPages - pages.length

  const setPages = (next: Set<number>) => {
    setMarked(next)
    setRangeText(toRanges([...next]))
  }
  const toggle = (n: number) => {
    const next = new Set(marked)
    if (next.has(n)) next.delete(n)
    else next.add(n)
    setPages(next)
  }
  const resetAll = () => { setMarked(new Set()); setRangeText(''); setDone(''); setError('') }

  const save = async () => {
    setError('')
    setDone('')
    setBusy(`Removing ${pages.length} page${pages.length === 1 ? '' : 's'}…`)
    try {
      const bytes = await deletePDFPages(await file!.arrayBuffer(), pages)
      downloadBlob(new Blob([bytes as BlobPart], { type: 'application/pdf' }), `${base}-edited.pdf`)
      setDone(`Removed page${pages.length === 1 ? '' : 's'} ${toRanges(pages)}. The new PDF has ${remaining} page${remaining === 1 ? '' : 's'}.`)
    } catch {
      setError('Something went wrong while removing pages.')
    } finally {
      setBusy('')
    }
  }

  return (
    <PdfToolShell
      title="Delete PDF Pages"
      crumb="Delete Pages"
      subtitle="Remove blank, duplicate or unwanted pages from a PDF. Click the pages to delete, check the previews, and save a clean copy."
      file={file}
      onFile={(f) => { setFile(f); resetAll() }}
      onReset={() => { setFile(null); resetAll() }}
      pageCount={numPages}
      error={openError || error}
      done={done}
      busy={busy || (loading ? 'Opening PDF…' : '')}
    >
      {numPages > 0 && (
        <>
          <div className="rounded-2xl border border-border dark:border-neutral-800 bg-white dark:bg-neutral-950 p-4 space-y-3">
            <div className="flex flex-wrap items-center gap-2 text-[13px]">
              <label htmlFor="del" className="font-semibold text-medium-gray">Pages to delete</label>
              <input
                id="del"
                value={rangeText}
                onChange={(e) => { setRangeText(e.target.value); setMarked(new Set(parseRanges(e.target.value, numPages))) }}
                placeholder="e.g. 2, 7-9"
                className="flex-1 min-w-[160px] px-3 py-2 rounded-lg border border-border dark:border-neutral-800 bg-transparent font-mono text-sm focus:outline-none focus:border-[#FF5A00]"
              />
              <button onClick={() => setPages(new Set())} className="px-3 py-2 rounded-lg border border-border dark:border-neutral-800 text-[12px] font-semibold">Clear</button>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <button onClick={save} disabled={pages.length === 0 || remaining === 0} className="flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#FF5A00] hover:bg-[#E65100] text-white text-[13px] font-bold disabled:opacity-50">
                <Download className="w-4 h-4" /> Delete {pages.length || ''} page{pages.length === 1 ? '' : 's'} and download
              </button>
              <span className="text-[12px] text-medium-gray">
                {remaining === 0 ? 'You can’t delete every page.' : `${remaining} of ${numPages} pages will remain.`}
              </span>
            </div>
          </div>
          <PdfPageGrid numPages={numPages} thumbs={thumbs} marked={marked} onToggle={toggle} tone="delete" />
        </>
      )}
    </PdfToolShell>
  )
}
