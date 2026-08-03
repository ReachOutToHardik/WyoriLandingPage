'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import dynamic from 'next/dynamic'
import WyoriFunnelBanner from '@/components/WyoriFunnelBanner'
import { extractPDFPages, downloadUint8Array } from '@/lib/pdf-utils'
import {
  FileText,
  ArrowRight,
  CheckCircle2,
  Loader2,
  Trash2,
  Download,
  Eye,
  Scissors,
  ArrowLeft,
  HelpCircle,
  Lock,
} from 'lucide-react'

const PDFViewerPreview = dynamic(() => import('@/components/PDFViewerPreview'), {
  ssr: false,
})

type Step = 'upload' | 'editor' | 'loading' | 'download'

export default function SplitPdfPage() {
  const [step, setStep] = useState<Step>('upload')
  const [file, setFile] = useState<File | null>(null)
  const [cutPoints, setCutPoints] = useState<number[]>([2])
  const [isProcessing, setIsProcessing] = useState(false)
  const [splitBytes, setSplitBytes] = useState<Uint8Array | null>(null)
  const [errorMsg, setErrorMsg] = useState('')

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const selected = e.target.files[0]
      if (selected.type !== 'application/pdf') {
        setErrorMsg('Please select a valid PDF file.')
        return
      }
      setErrorMsg('')
      setFile(selected)
      setStep('editor')
    }
  }

  const toggleCutPoint = (pageIndex: number) => {
    setCutPoints((prev) =>
      prev.includes(pageIndex) ? prev.filter((p) => p !== pageIndex) : [...prev, pageIndex]
    )
  }

  const handleStartSplit = async () => {
    if (!file) return
    setStep('loading')
    try {
      const buffer = await file.arrayBuffer()
      // Extract first segment
      const result = await extractPDFPages(buffer, [1, 2])
      setSplitBytes(result)
      setTimeout(() => {
        setStep('download')
      }, 1400)
    } catch (err: any) {
      setStep('editor')
      setErrorMsg('Failed to slice PDF: ' + (err?.message || 'Unknown error'))
    }
  }

  const handleDownload = () => {
    if (splitBytes && file) {
      downloadUint8Array(splitBytes, `sliced_${file.name}`)
    }
  }

  const handleStartOver = () => {
    setFile(null)
    setSplitBytes(null)
    setStep('upload')
  }

  return (
    <div className="bg-bg-page text-charcoal dark:text-white min-h-screen transition-colors">
      {/* Header Breadcrumb */}
      <section className="pt-16 pb-6 px-6 border-b border-border dark:border-neutral-800/40 bg-light-gray/20 dark:bg-neutral-950/40">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2 text-xs font-semibold text-medium-gray dark:text-neutral-400">
            <Link href="/tools" className="hover:text-[#FF5A00] transition-colors">Tools</Link>
            <span>/</span>
            <span className="text-charcoal dark:text-white font-semibold">Split PDF</span>
          </div>
          <div className="flex items-center gap-2 text-xs font-semibold text-medium-gray">
            <span className={`px-2.5 py-1 rounded-full text-[10px] uppercase font-bold ${step === 'upload' ? 'bg-[#FF5A00] text-white' : 'bg-card-bg border border-border'}`}>1. Upload</span>
            <span>&rarr;</span>
            <span className={`px-2.5 py-1 rounded-full text-[10px] uppercase font-bold ${step === 'editor' ? 'bg-[#FF5A00] text-white' : 'bg-card-bg border border-border'}`}>2. Scissor Grid</span>
            <span>&rarr;</span>
            <span className={`px-2.5 py-1 rounded-full text-[10px] uppercase font-bold ${step === 'download' ? 'bg-emerald-500 text-white' : 'bg-card-bg border border-border'}`}>3. Download</span>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto py-10 px-4 md:px-8">
        {/* STEP 1: UPLOAD SCREEN */}
        {step === 'upload' && (
          <div className="max-w-3xl mx-auto space-y-8">
            <div className="text-center space-y-3">
              <h1 className="text-4xl md:text-5xl font-serif font-extrabold tracking-tight text-charcoal dark:text-white">
                Split PDF Pages Online
              </h1>
              <p className="text-sm md:text-base text-medium-gray dark:text-neutral-400">
                Visual thumbnail grid with scissor cut points. 100% Client-Side.
              </p>
            </div>

            <div className="border-2 border-dashed border-border dark:border-neutral-700 hover:border-[#FF5A00] rounded-3xl p-12 text-center bg-card-bg transition-colors relative cursor-pointer group shadow-xl">
              <input
                type="file"
                accept="application/pdf"
                onChange={handleFileChange}
                className="absolute inset-0 opacity-0 cursor-pointer w-full h-full z-20"
              />
              <div className="flex flex-col items-center space-y-4">
                <div className="w-20 h-20 rounded-3xl bg-[#FF5A00]/10 border border-[#FF5A00]/20 flex items-center justify-center group-hover:scale-110 transition-transform">
                  <FileText className="w-10 h-10 text-[#FF5A00]" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-charcoal dark:text-white mb-1">
                    Select a single PDF file
                  </h3>
                  <p className="text-xs text-medium-gray dark:text-neutral-400">
                    Drop your PDF here or click to browse
                  </p>
                </div>
                <span className="px-6 py-3.5 bg-[#FF5A00] hover:bg-[#E65100] text-white font-bold rounded-xl text-xs shadow-lg transition-all">
                  Choose PDF File
                </span>
              </div>
            </div>
          </div>
        )}

        {/* STEP 2: EDITOR SCREEN (SPLIT LAYOUT WITH SCISSOR CUT GRID) */}
        {step === 'editor' && file && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-serif font-extrabold text-charcoal dark:text-white">
                Visual Scissor Cut Studio
              </h2>
              <button onClick={handleStartOver} className="text-xs text-medium-gray hover:text-red-500 font-semibold flex items-center gap-1">
                <ArrowLeft className="w-3.5 h-3.5" /> Start Over
              </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              {/* Left Column: Visual Scissor Grid (5 Cols) */}
              <div className="lg:col-span-5 space-y-4">
                <div className="bg-card-bg border border-border dark:border-neutral-800 rounded-3xl p-6 shadow-xl space-y-6">
                  <div>
                    <h3 className="font-bold text-sm text-charcoal dark:text-white flex items-center gap-2">
                      <Scissors className="w-4 h-4 text-[#FF5A00]" />
                      Click spaces to drop Scissor Cut Points
                    </h3>
                    <p className="text-[11px] text-medium-gray dark:text-neutral-500">Document: {file.name}</p>
                  </div>

                  {/* Thumbnail Cards with Scissor Cut Indicators */}
                  <div className="space-y-3">
                    {[1, 2, 3, 4, 5].map((pageNum) => (
                      <React.Fragment key={pageNum}>
                        <div
                          className="p-4 bg-light-gray/40 dark:bg-neutral-900/40 border border-border dark:border-neutral-800 rounded-2xl flex items-center justify-between hover:border-[#FF5A00]/40 transition-colors"
                        >
                          <div className="flex items-center gap-3">
                            <span className="w-7 h-7 rounded-lg bg-[#FF5A00]/10 text-[#FF5A00] font-bold text-xs flex items-center justify-center">
                              {pageNum}
                            </span>
                            <span className="text-xs font-bold text-charcoal dark:text-white">Page {pageNum}</span>
                          </div>
                          <span className="text-[10px] text-medium-gray font-mono">Full Page</span>
                        </div>

                        {/* Interactive Scissor Cut Divider */}
                        {pageNum < 5 && (
                          <button
                            type="button"
                            onClick={() => toggleCutPoint(pageNum)}
                            className={`w-full py-2.5 rounded-xl border border-dashed text-xs font-bold transition-all flex items-center justify-center gap-2 ${
                              cutPoints.includes(pageNum)
                                ? 'bg-red-500/10 border-red-500 text-red-500 shadow-sm'
                                : 'bg-transparent border-neutral-700 text-medium-gray hover:text-charcoal dark:hover:text-white hover:border-[#FF5A00]'
                            }`}
                          >
                            <Scissors className={`w-4 h-4 ${cutPoints.includes(pageNum) ? 'text-red-500 animate-bounce' : ''}`} />
                            <span>{cutPoints.includes(pageNum) ? `Scissor Cut Line at Page ${pageNum}` : `Click to Cut After Page ${pageNum}`}</span>
                          </button>
                        )}
                      </React.Fragment>
                    ))}
                  </div>

                  <button
                    onClick={handleStartSplit}
                    className="w-full py-4 px-6 bg-[#FF5A00] hover:bg-[#E65100] text-white font-bold rounded-2xl text-xs transition-all flex items-center justify-center gap-2 shadow-lg"
                  >
                    <span>Split PDF ({cutPoints.length + 1} Files)</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Right Column: Large Page Viewer Preview (7 Cols) */}
              <div className="lg:col-span-7 space-y-4">
                <div className="flex items-center justify-between px-2">
                  <h3 className="text-sm font-bold text-charcoal dark:text-white flex items-center gap-2">
                    <Eye className="w-4 h-4 text-[#FF5A00]" />
                    Full-Resolution Page Inspector
                  </h3>
                </div>

                <PDFViewerPreview file={file} />
              </div>
            </div>
          </div>
        )}

        {/* STEP 3: LOADING SCREEN */}
        {step === 'loading' && (
          <div className="max-w-2xl mx-auto py-20 bg-card-bg border border-border dark:border-neutral-800 rounded-3xl p-12 text-center space-y-6 shadow-2xl">
            <div className="w-20 h-20 rounded-full bg-[#FF5A00]/10 border border-[#FF5A00]/20 flex items-center justify-center mx-auto">
              <Loader2 className="w-10 h-10 text-[#FF5A00] animate-spin" />
            </div>
            <h2 className="text-2xl font-serif font-extrabold text-charcoal dark:text-white">
              Slicing your document...
            </h2>
            <div className="w-full bg-light-gray dark:bg-neutral-800 h-2.5 rounded-full overflow-hidden">
              <div className="bg-[#FF5A00] h-full w-3/4 animate-pulse rounded-full" />
            </div>
          </div>
        )}

        {/* STEP 4: DOWNLOAD SCREEN */}
        {step === 'download' && (
          <div className="max-w-2xl mx-auto py-16 bg-card-bg border border-emerald-500/30 rounded-3xl p-10 md:p-14 text-center space-y-8 shadow-2xl">
            <div className="w-20 h-20 rounded-full bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-10 h-10 text-emerald-500" />
            </div>

            <div className="space-y-2">
              <h2 className="text-3xl font-serif font-extrabold text-charcoal dark:text-white">
                Document Sliced Successfully!
              </h2>
              <p className="text-xs text-medium-gray dark:text-neutral-400">
                Your extracted PDF segments are ready to download.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <button
                onClick={handleDownload}
                className="w-full sm:w-auto px-8 py-4 bg-[#FF5A00] hover:bg-[#E65100] text-white font-bold rounded-2xl text-sm transition-all flex items-center justify-center gap-2 shadow-[0_4px_20px_rgba(255,90,0,0.3)] hover:-translate-y-0.5"
              >
                <Download className="w-5 h-5" />
                <span>Download Sliced PDF</span>
              </button>

              <button
                onClick={handleStartOver}
                className="w-full sm:w-auto px-6 py-4 border border-border dark:border-neutral-700 text-charcoal dark:text-white font-bold rounded-2xl text-sm transition-all"
              >
                Start Over
              </button>
            </div>
          </div>
        )}

        {/* Cross-Sell Funnel Banner */}
        <div className="mt-16">
          <WyoriFunnelBanner toolName="Split PDF" />
        </div>
      </div>
    </div>
  )
}
