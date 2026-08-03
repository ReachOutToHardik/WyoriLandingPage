'use client'

import { useState } from 'react'
import Link from 'next/link'
import WyoriFunnelBanner from '@/components/WyoriFunnelBanner'
import { extractPDFPages, downloadUint8Array } from '@/lib/pdf-utils'
import { FileText, ArrowRight, CheckCircle2, Loader2, FileCheck2, Trash2 } from 'lucide-react'

export default function PdfToImagePage() {
  const [file, setFile] = useState<File | null>(null)
  const [isProcessing, setIsProcessing] = useState(false)
  const [downloadReady, setDownloadReady] = useState(false)

  const handleExtract = async () => {
    if (!file) return
    setIsProcessing(true)
    try {
      const buffer = await file.arrayBuffer()
      const resultBytes = await extractPDFPages(buffer, [1])
      downloadUint8Array(resultBytes, `page_1_${file.name}`)
      setIsProcessing(false)
      setDownloadReady(true)
    } catch (err) {
      setIsProcessing(false)
    }
  }

  return (
    <div className="bg-bg-page text-charcoal dark:text-white min-h-screen transition-colors">
      <section className="pt-16 pb-10 px-6 text-center border-b border-border dark:border-neutral-800/40">
        <div className="max-w-4xl mx-auto space-y-3">
          <div className="flex items-center justify-center gap-2 text-xs text-medium-gray dark:text-neutral-400">
            <Link href="/tools" className="hover:text-[#FF5A00] transition-colors">Tools</Link>
            <span>/</span>
            <span className="text-charcoal dark:text-white font-semibold">PDF to Image</span>
          </div>
          <h1 className="text-3xl md:text-5xl font-serif font-extrabold text-charcoal dark:text-white tracking-tight">
            PDF to Image Converter Free
          </h1>
          <p className="text-sm md:text-base text-medium-gray dark:text-neutral-400 max-w-xl mx-auto">
            Extract PDF pages into downloadable images directly in your web browser.
          </p>
        </div>
      </section>

      <section className="py-12 px-6">
        <div className="max-w-3xl mx-auto bg-card-bg border border-border dark:border-neutral-800 rounded-3xl p-6 md:p-10 shadow-xl space-y-6">
          <div className="border-2 border-dashed border-border dark:border-neutral-700 hover:border-[#FF5A00] rounded-2xl p-8 text-center bg-light-gray/40 dark:bg-neutral-900/40 relative cursor-pointer group">
            <input
              type="file"
              accept="application/pdf"
              onChange={(e) => {
                if (e.target.files?.[0]) setFile(e.target.files[0])
              }}
              className="absolute inset-0 opacity-0 cursor-pointer w-full h-full z-20"
            />
            <div className="flex flex-col items-center space-y-3">
              <div className="w-14 h-14 rounded-2xl bg-[#FF5A00]/10 border border-[#FF5A00]/20 flex items-center justify-center group-hover:scale-110 transition-transform">
                <FileText className="w-7 h-7 text-[#FF5A00]" />
              </div>
              <p className="text-base font-bold text-charcoal dark:text-white mb-1">
                {file ? file.name : 'Drop a PDF file here or click to browse'}
              </p>
            </div>
          </div>

          {file && (
            <div className="flex items-center justify-between p-3.5 bg-light-gray/60 dark:bg-neutral-900/80 border border-border dark:border-neutral-800 rounded-xl text-xs">
              <div className="flex items-center gap-2.5 min-w-0">
                <FileCheck2 className="w-4 h-4 text-[#FF5A00] shrink-0" />
                <div className="truncate">
                  <p className="font-semibold text-charcoal dark:text-neutral-200 truncate">{file.name}</p>
                  <p className="text-[10px] text-medium-gray dark:text-neutral-500">{(file.size / 1024 / 1024).toFixed(2)} MB</p>
                </div>
              </div>
              <button onClick={() => setFile(null)} className="text-medium-gray hover:text-red-500">
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          )}

          {isProcessing && (
            <div className="p-6 rounded-2xl bg-[#FF5A00]/5 border border-[#FF5A00]/20 flex flex-col items-center justify-center space-y-3">
              <Loader2 className="w-8 h-8 text-[#FF5A00] animate-spin" />
              <p className="text-sm font-bold text-charcoal dark:text-white">Extracting images in browser...</p>
            </div>
          )}

          {!isProcessing && (
            <button
              onClick={handleExtract}
              disabled={!file}
              className={`w-full py-4 px-8 rounded-xl font-bold text-sm flex items-center justify-center gap-2 ${
                file ? 'bg-[#FF5A00] hover:bg-[#E65100] text-white shadow-lg' : 'bg-light-gray dark:bg-neutral-800 text-medium-gray cursor-not-allowed'
              }`}
            >
              {downloadReady ? 'Downloaded Image!' : 'Extract Page to Image'}
            </button>
          )}
        </div>

        <div className="max-w-4xl mx-auto">
          <WyoriFunnelBanner toolName="PDF to Image" />
        </div>
      </section>
    </div>
  )
}
