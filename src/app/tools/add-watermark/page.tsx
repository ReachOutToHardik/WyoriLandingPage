'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import dynamic from 'next/dynamic'
import WyoriFunnelBanner from '@/components/WyoriFunnelBanner'
import { addTextWatermarkToPDF, downloadUint8Array } from '@/lib/pdf-utils'
import {
  Stamp,
  ArrowRight,
  CheckCircle2,
  Loader2,
  Download,
  Eye,
  ArrowLeft,
} from 'lucide-react'

const PDFViewerPreview = dynamic(() => import('@/components/PDFViewerPreview'), {
  ssr: false,
})

type Step = 'upload' | 'editor' | 'loading' | 'download'

export default function WatermarkPdfPage() {
  const [step, setStep] = useState<Step>('upload')
  const [file, setFile] = useState<File | null>(null)
  const [watermarkText, setWatermarkText] = useState('CONFIDENTIAL')
  const [fontSize, setFontSize] = useState<number>(42)
  const [opacity, setOpacity] = useState<number>(25)
  const [watermarkedBytes, setWatermarkedBytes] = useState<Uint8Array | null>(null)

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const selected = e.target.files[0]
      setFile(selected)
      setStep('editor')
    }
  }

  const handleStartWatermark = async () => {
    if (!file) return
    setStep('loading')
    try {
      const buffer = await file.arrayBuffer()
      const bytes = await addTextWatermarkToPDF(buffer, watermarkText, { fontSize, opacity: opacity / 100 })
      setWatermarkedBytes(bytes)
      setTimeout(() => {
        setStep('download')
      }, 1200)
    } catch (err) {
      setStep('editor')
    }
  }

  const handleDownload = () => {
    if (watermarkedBytes && file) {
      downloadUint8Array(watermarkedBytes, `watermarked_${file.name}`)
    }
  }

  const handleStartOver = () => {
    setFile(null)
    setWatermarkText('CONFIDENTIAL')
    setWatermarkedBytes(null)
    setStep('upload')
  }

  return (
    <div className="bg-bg-page text-charcoal dark:text-white min-h-screen transition-colors">
      <section className="pt-16 pb-6 px-6 border-b border-border dark:border-neutral-800/40 bg-light-gray/20 dark:bg-neutral-950/40">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2 text-xs font-semibold text-medium-gray dark:text-neutral-400">
            <Link href="/tools" className="hover:text-[#FF5A00] transition-colors">Tools</Link>
            <span>/</span>
            <span className="text-charcoal dark:text-white font-semibold">Add Watermark</span>
          </div>
          <div className="flex items-center gap-2 text-xs font-semibold text-medium-gray">
            <span className={`px-2.5 py-1 rounded-full text-[10px] uppercase font-bold ${step === 'upload' ? 'bg-[#FF5A00] text-white' : 'bg-card-bg border border-border'}`}>1. Upload</span>
            <span>&rarr;</span>
            <span className={`px-2.5 py-1 rounded-full text-[10px] uppercase font-bold ${step === 'editor' ? 'bg-[#FF5A00] text-white' : 'bg-card-bg border border-border'}`}>2. Stamp Studio</span>
            <span>&rarr;</span>
            <span className={`px-2.5 py-1 rounded-full text-[10px] uppercase font-bold ${step === 'download' ? 'bg-emerald-500 text-white' : 'bg-card-bg border border-border'}`}>3. Download</span>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto py-10 px-4 md:px-8">
        {step === 'upload' && (
          <div className="max-w-3xl mx-auto space-y-8">
            <div className="text-center space-y-3">
              <h1 className="text-4xl md:text-5xl font-serif font-extrabold tracking-tight text-charcoal dark:text-white">
                Add Watermark to PDF
              </h1>
              <p className="text-sm md:text-base text-medium-gray dark:text-neutral-400">
                Stamp custom text watermarks across PDF pages with real-time sliders.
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
                  <Stamp className="w-10 h-10 text-[#FF5A00]" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-charcoal dark:text-white mb-1">
                    Select a single PDF file
                  </h3>
                  <p className="text-xs text-medium-gray dark:text-neutral-400">
                    Drop PDF file here or click to browse
                  </p>
                </div>
                <span className="px-6 py-3.5 bg-[#FF5A00] hover:bg-[#E65100] text-white font-bold rounded-xl text-xs shadow-lg transition-all">
                  Choose PDF File
                </span>
              </div>
            </div>
          </div>
        )}

        {step === 'editor' && file && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-serif font-extrabold text-charcoal dark:text-white">
                Watermark Stamp Studio
              </h2>
              <button onClick={handleStartOver} className="text-xs text-medium-gray hover:text-red-500 font-semibold flex items-center gap-1">
                <ArrowLeft className="w-3.5 h-3.5" /> Start Over
              </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              <div className="lg:col-span-5 space-y-4">
                <div className="bg-card-bg border border-border dark:border-neutral-800 rounded-3xl p-6 shadow-xl space-y-6">
                  <div className="border-b border-border dark:border-neutral-800 pb-4">
                    <h3 className="font-bold text-sm text-charcoal dark:text-white">Watermark Controls</h3>
                    <p className="text-[11px] text-medium-gray">File: {file.name}</p>
                  </div>

                  <div className="space-y-4">
                    <div className="space-y-1">
                      <label className="text-xs font-bold text-medium-gray block">Watermark Text:</label>
                      <input
                        type="text"
                        value={watermarkText}
                        onChange={(e) => setWatermarkText(e.target.value)}
                        placeholder="e.g. CONFIDENTIAL or SAMPLE"
                        className="w-full p-3.5 bg-light-gray dark:bg-neutral-900 border border-border dark:border-neutral-800 rounded-xl text-sm text-charcoal dark:text-white focus:outline-none focus:border-[#FF5A00]"
                      />
                    </div>

                    <div className="space-y-1">
                      <div className="flex justify-between text-xs font-bold text-medium-gray">
                        <span>Font Size:</span>
                        <span className="text-[#FF5A00]">{fontSize}px</span>
                      </div>
                      <input
                        type="range"
                        min="20"
                        max="80"
                        value={fontSize}
                        onChange={(e) => setFontSize(Number(e.target.value))}
                        className="w-full accent-[#FF5A00]"
                      />
                    </div>

                    <div className="space-y-1">
                      <div className="flex justify-between text-xs font-bold text-medium-gray">
                        <span>Opacity:</span>
                        <span className="text-[#FF5A00]">{opacity}%</span>
                      </div>
                      <input
                        type="range"
                        min="10"
                        max="100"
                        value={opacity}
                        onChange={(e) => setOpacity(Number(e.target.value))}
                        className="w-full accent-[#FF5A00]"
                      />
                    </div>
                  </div>

                  <button
                    onClick={handleStartWatermark}
                    className="w-full py-4 px-6 bg-[#FF5A00] hover:bg-[#E65100] text-white font-bold rounded-2xl text-xs transition-all flex items-center justify-center gap-2 shadow-lg"
                  >
                    <Stamp className="w-4 h-4" />
                    <span>Stamp Watermark</span>
                  </button>
                </div>
              </div>

              {/* Right Column: Real-Time Interactive Canvas with Live Watermark Overlay */}
              <div className="lg:col-span-7 space-y-4">
                <div className="flex items-center justify-between px-2">
                  <h3 className="text-sm font-bold text-charcoal dark:text-white flex items-center gap-2">
                    <Eye className="w-4 h-4 text-[#FF5A00]" />
                    Real-Time Pixel-Perfect Preview
                  </h3>
                </div>

                <div className="relative">
                  <PDFViewerPreview file={file} />
                  <div className="absolute inset-0 pointer-events-none flex items-center justify-center">
                    <span
                      style={{ opacity: opacity / 100, fontSize: `${fontSize}px` }}
                      className="font-extrabold text-[#FF5A00] -rotate-45 select-none tracking-widest uppercase border-4 border-[#FF5A00] px-6 py-2 rounded-2xl"
                    >
                      {watermarkText || 'WATERMARK'}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {step === 'loading' && (
          <div className="max-w-2xl mx-auto py-20 bg-card-bg border border-border dark:border-neutral-800 rounded-3xl p-12 text-center space-y-6 shadow-2xl">
            <div className="w-20 h-20 rounded-full bg-[#FF5A00]/10 border border-[#FF5A00]/20 flex items-center justify-center mx-auto">
              <Loader2 className="w-10 h-10 text-[#FF5A00] animate-spin" />
            </div>
            <h2 className="text-2xl font-serif font-extrabold text-charcoal dark:text-white">
              Stamping your document...
            </h2>
          </div>
        )}

        {step === 'download' && (
          <div className="max-w-2xl mx-auto py-16 bg-card-bg border border-emerald-500/30 rounded-3xl p-10 md:p-14 text-center space-y-8 shadow-2xl">
            <div className="w-20 h-20 rounded-full bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-10 h-10 text-emerald-500" />
            </div>

            <h2 className="text-3xl font-serif font-extrabold text-charcoal dark:text-white">
              Watermark Stamped Successfully!
            </h2>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <button
                onClick={handleDownload}
                className="w-full sm:w-auto px-8 py-4 bg-[#FF5A00] hover:bg-[#E65100] text-white font-bold rounded-2xl text-sm transition-all flex items-center justify-center gap-2 shadow-lg"
              >
                <Download className="w-5 h-5" />
                <span>Download Watermarked PDF</span>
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

        <div className="mt-16">
          <WyoriFunnelBanner toolName="Add Watermark" />
        </div>
      </div>
    </div>
  )
}
