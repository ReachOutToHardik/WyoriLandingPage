'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import dynamic from 'next/dynamic'
import WyoriFunnelBanner from '@/components/WyoriFunnelBanner'
import { mergePDFs, downloadUint8Array } from '@/lib/pdf-utils'
import {
  Layers,
  ArrowRight,
  CheckCircle2,
  Shield,
  Zap,
  Loader2,
  Trash2,
  Sparkles,
  Plus,
  Download,
  Eye,
  Sliders,
  FileCheck2,
  RefreshCw,
  ArrowLeft,
  GripVertical,
} from 'lucide-react'

const PDFViewerPreview = dynamic(() => import('@/components/PDFViewerPreview'), {
  ssr: false,
})

type Step = 'upload' | 'editor' | 'loading' | 'download'

export default function MergePdfPage() {
  const [step, setStep] = useState<Step>('upload')
  const [files, setFiles] = useState<File[]>([])
  const [selectedPreviewIndex, setSelectedPreviewIndex] = useState<number>(0)
  const [mergedBlobBytes, setMergedBlobBytes] = useState<Uint8Array | null>(null)
  const [errorMsg, setErrorMsg] = useState('')

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const selectedFiles = Array.from(e.target.files).filter((f) => f.type === 'application/pdf')
      if (selectedFiles.length === 0) {
        setErrorMsg('Please select valid PDF files.')
        return
      }
      setErrorMsg('')
      setFiles((prev) => [...prev, ...selectedFiles])
      setStep('editor')
    }
  }

  const handleRemoveFile = (index: number) => {
    setFiles((prev) => {
      const updated = prev.filter((_, i) => i !== index)
      if (updated.length === 0) {
        setStep('upload')
      }
      if (selectedPreviewIndex >= updated.length) {
        setSelectedPreviewIndex(Math.max(0, updated.length - 1))
      }
      return updated
    })
  }

  const moveFile = (from: number, to: number) => {
    if (to < 0 || to >= files.length) return
    const updated = [...files]
    const [moved] = updated.splice(from, 1)
    updated.splice(to, 0, moved)
    setFiles(updated)
    setSelectedPreviewIndex(to)
  }

  const handleStartMerge = async () => {
    if (files.length === 0) return
    setStep('loading')
    setErrorMsg('')
    try {
      const buffers = await Promise.all(files.map((f) => f.arrayBuffer()))
      const mergedPdfBytes = await mergePDFs(buffers)
      setMergedBlobBytes(mergedPdfBytes)
      setTimeout(() => {
        setStep('download')
      }, 1200)
    } catch (err: any) {
      setStep('editor')
      setErrorMsg('Failed to stitch PDFs: ' + (err?.message || 'Unknown error'))
    }
  }

  const handleDownload = () => {
    if (mergedBlobBytes) {
      downloadUint8Array(mergedBlobBytes, 'merged_wyori.pdf')
    }
  }

  const handleStartOver = () => {
    setFiles([])
    setMergedBlobBytes(null)
    setStep('upload')
  }

  return (
    <div className="bg-bg-page text-charcoal dark:text-white min-h-screen transition-colors">
      {/* Header Breadcrumbs */}
      <section className="pt-16 pb-6 px-6 border-b border-border dark:border-neutral-800/40 bg-light-gray/20 dark:bg-neutral-950/40">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2 text-xs font-semibold text-medium-gray dark:text-neutral-400">
            <Link href="/tools" className="hover:text-[#FF5A00] transition-colors">Tools</Link>
            <span>/</span>
            <span className="text-charcoal dark:text-white font-semibold">Merge PDF</span>
          </div>
          <div className="flex items-center gap-2 text-xs font-semibold text-medium-gray">
            <span className={`px-2.5 py-1 rounded-full text-[10px] uppercase font-bold ${step === 'upload' ? 'bg-[#FF5A00] text-white' : 'bg-card-bg border border-border'}`}>1. Upload</span>
            <span>&rarr;</span>
            <span className={`px-2.5 py-1 rounded-full text-[10px] uppercase font-bold ${step === 'editor' ? 'bg-[#FF5A00] text-white' : 'bg-card-bg border border-border'}`}>2. Editor</span>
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
                Merge PDF Files Online
              </h1>
              <p className="text-sm md:text-base text-medium-gray dark:text-neutral-400">
                Stitch multiple PDF documents into one single file. 100% Client-Side.
              </p>
            </div>

            <div className="border-2 border-dashed border-border dark:border-neutral-700 hover:border-[#FF5A00] rounded-3xl p-12 text-center bg-card-bg transition-colors relative cursor-pointer group shadow-xl">
              <input
                type="file"
                multiple
                accept="application/pdf"
                onChange={handleFileChange}
                className="absolute inset-0 opacity-0 cursor-pointer w-full h-full z-20"
              />
              <div className="flex flex-col items-center space-y-4">
                <div className="w-20 h-20 rounded-3xl bg-[#FF5A00]/10 border border-[#FF5A00]/20 flex items-center justify-center group-hover:scale-110 transition-transform">
                  <Layers className="w-10 h-10 text-[#FF5A00]" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-charcoal dark:text-white mb-1">
                    Select multiple PDF files
                  </h3>
                  <p className="text-xs text-medium-gray dark:text-neutral-400">
                    Drop PDF files here or click to browse from your computer
                  </p>
                </div>
                <span className="px-6 py-3.5 bg-[#FF5A00] hover:bg-[#E65100] text-white font-bold rounded-xl text-xs shadow-lg transition-all">
                  Choose PDF Files
                </span>
              </div>
            </div>
          </div>
        )}

        {/* STEP 2: EDITOR SCREEN (SPLIT LAYOUT) */}
        {step === 'editor' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-serif font-extrabold text-charcoal dark:text-white">
                Merge Studio Editor
              </h2>
              <button onClick={handleStartOver} className="text-xs text-medium-gray hover:text-red-500 font-semibold flex items-center gap-1">
                <ArrowLeft className="w-3.5 h-3.5" /> Start Over
              </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              {/* Left Column: Vertical Controls List */}
              <div className="lg:col-span-5 space-y-4">
                <div className="bg-card-bg border border-border dark:border-neutral-800 rounded-3xl p-6 shadow-xl space-y-6">
                  <div className="flex items-center justify-between border-b border-border dark:border-neutral-800 pb-4">
                    <div>
                      <h3 className="font-bold text-sm text-charcoal dark:text-white flex items-center gap-2">
                        <Sliders className="w-4 h-4 text-[#FF5A00]" />
                        PDF Document Queue ({files.length})
                      </h3>
                      <p className="text-[11px] text-medium-gray dark:text-neutral-500">Drag items to re-order sequence</p>
                    </div>

                    <label className="cursor-pointer px-3 py-1.5 bg-[#FF5A00]/10 text-[#FF5A00] border border-[#FF5A00]/20 hover:bg-[#FF5A00]/20 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-colors">
                      <Plus className="w-3.5 h-3.5" />
                      Add More
                      <input
                        type="file"
                        multiple
                        accept="application/pdf"
                        onChange={handleFileChange}
                        className="hidden"
                      />
                    </label>
                  </div>

                  {/* Re-orderable List */}
                  <div className="space-y-3 max-h-[380px] overflow-y-auto pr-1">
                    {files.map((f, idx) => (
                      <div
                        key={idx}
                        onClick={() => setSelectedPreviewIndex(idx)}
                        className={`p-4 rounded-2xl border transition-all cursor-pointer flex items-center justify-between gap-3 ${
                          selectedPreviewIndex === idx
                            ? 'border-[#FF5A00] bg-[#FF5A00]/10 text-charcoal dark:text-white shadow-sm'
                            : 'border-border dark:border-neutral-800 bg-light-gray/40 dark:bg-neutral-900/40 text-medium-gray'
                        }`}
                      >
                        <div className="flex items-center gap-3 truncate">
                          <div className="flex flex-col gap-0.5 text-neutral-400">
                            <button onClick={(e) => { e.stopPropagation(); moveFile(idx, idx - 1) }} disabled={idx === 0} className="hover:text-[#FF5A00] disabled:opacity-30">▲</button>
                            <button onClick={(e) => { e.stopPropagation(); moveFile(idx, idx + 1) }} disabled={idx === files.length - 1} className="hover:text-[#FF5A00] disabled:opacity-30">▼</button>
                          </div>
                          <FileCheck2 className={`w-5 h-5 shrink-0 ${selectedPreviewIndex === idx ? 'text-[#FF5A00]' : 'text-neutral-400'}`} />
                          <div className="truncate">
                            <p className="font-bold text-xs truncate text-charcoal dark:text-white">{f.name}</p>
                            <p className="text-[10px] text-medium-gray">{(f.size / 1024 / 1024).toFixed(2)} MB</p>
                          </div>
                        </div>

                        <button
                          onClick={(e) => { e.stopPropagation(); handleRemoveFile(idx) }}
                          className="p-1 text-medium-gray hover:text-red-500 transition-colors"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                  </div>

                  {errorMsg && (
                    <div className="p-3 bg-red-500/10 border border-red-500/30 text-red-500 text-xs font-semibold rounded-xl text-center">
                      {errorMsg}
                    </div>
                  )}

                  <button
                    onClick={handleStartMerge}
                    disabled={files.length === 0}
                    className="w-full py-4 px-6 bg-[#FF5A00] hover:bg-[#E65100] text-white font-bold rounded-2xl text-xs transition-all flex items-center justify-center gap-2 shadow-lg"
                  >
                    <span>Merge PDFs ({files.length})</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Right Column: Live Scrollable Preview */}
              <div className="lg:col-span-7 space-y-4">
                <div className="flex items-center justify-between px-2">
                  <h3 className="text-sm font-bold text-charcoal dark:text-white flex items-center gap-2">
                    <Eye className="w-4 h-4 text-[#FF5A00]" />
                    Live Scrollable Document Flow
                  </h3>
                  <span className="text-xs text-medium-gray font-mono">Inspecting File {selectedPreviewIndex + 1}</span>
                </div>

                <PDFViewerPreview file={files[selectedPreviewIndex] || null} />
              </div>
            </div>
          </div>
        )}

        {/* STEP 3: FULL SCREEN LOADING SCREEN */}
        {step === 'loading' && (
          <div className="max-w-2xl mx-auto py-20 bg-card-bg border border-border dark:border-neutral-800 rounded-3xl p-12 text-center space-y-6 shadow-2xl">
            <div className="w-20 h-20 rounded-full bg-[#FF5A00]/10 border border-[#FF5A00]/20 flex items-center justify-center mx-auto">
              <Loader2 className="w-10 h-10 text-[#FF5A00] animate-spin" />
            </div>
            <h2 className="text-2xl font-serif font-extrabold text-charcoal dark:text-white">
              Stitching your PDFs together...
            </h2>
            <p className="text-xs text-medium-gray dark:text-neutral-400 max-w-sm mx-auto">
              Combining document pages locally inside WebAssembly memory. Your private files remain on your device.
            </p>
          </div>
        )}

        {/* STEP 4: DOWNLOAD SUCCESS SCREEN */}
        {step === 'download' && (
          <div className="max-w-2xl mx-auto py-16 bg-card-bg border border-emerald-500/30 rounded-3xl p-10 md:p-14 text-center space-y-8 shadow-2xl">
            <div className="w-20 h-20 rounded-full bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-10 h-10 text-emerald-500" />
            </div>

            <div className="space-y-2">
              <h2 className="text-3xl font-serif font-extrabold text-charcoal dark:text-white">
                PDFs Merged Successfully!
              </h2>
              <p className="text-xs text-medium-gray dark:text-neutral-400">
                Your combined PDF file is compiled and ready to download.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <button
                onClick={handleDownload}
                className="w-full sm:w-auto px-8 py-4 bg-[#FF5A00] hover:bg-[#E65100] text-white font-bold rounded-2xl text-sm transition-all flex items-center justify-center gap-2 shadow-[0_4px_20px_rgba(255,90,0,0.3)] hover:-translate-y-0.5"
              >
                <Download className="w-5 h-5" />
                <span>Download Merged PDF</span>
              </button>

              <button
                onClick={handleStartOver}
                className="w-full sm:w-auto px-6 py-4 border border-border dark:border-neutral-700 hover:border-neutral-500 text-charcoal dark:text-white font-bold rounded-2xl text-sm transition-all"
              >
                Start Over
              </button>
            </div>
          </div>
        )}

        {/* Cross-Sell Funnel Banner */}
        <div className="mt-16">
          <WyoriFunnelBanner toolName="Merge PDF" />
        </div>
      </div>
    </div>
  )
}
