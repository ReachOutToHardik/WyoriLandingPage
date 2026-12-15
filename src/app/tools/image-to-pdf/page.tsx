'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import WyoriFunnelBanner from '@/components/WyoriFunnelBanner'
import { imagesToPDF, downloadUint8Array } from '@/lib/pdf-utils'
import {
  Image as ImageIcon,
  ArrowRight,
  CheckCircle2,
  Loader2,
  Trash2,
  Download,
  Eye,
  ArrowLeft,
  Sliders,
  Plus,
} from 'lucide-react'

type Step = 'upload' | 'editor' | 'loading' | 'download'

export default function ImageToPdfPage() {
  const [step, setStep] = useState<Step>('upload')
  const [images, setImages] = useState<File[]>([])
  const [pageSize, setPageSize] = useState<'a4' | 'letter'>('a4')
  const [margin, setMargin] = useState<'none' | 'small' | 'large'>('small')
  const [pdfBytes, setPdfBytes] = useState<Uint8Array | null>(null)
  const [errorMsg, setErrorMsg] = useState('')

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const selected = Array.from(e.target.files).filter((f) => f.type.startsWith('image/'))
      if (selected.length === 0) {
        setErrorMsg('Please select valid JPG, PNG, or WebP images.')
        return
      }
      setErrorMsg('')
      setImages((prev) => [...prev, ...selected])
      setStep('editor')
    }
  }

  const handleRemoveImage = (index: number) => {
    setImages((prev) => {
      const updated = prev.filter((_, i) => i !== index)
      if (updated.length === 0) setStep('upload')
      return updated
    })
  }

  const handleStartAssemble = async () => {
    if (images.length === 0) return
    setStep('loading')
    try {
      const items = await Promise.all(
        images.map(async (img) => ({
          buffer: await img.arrayBuffer(),
          type: img.type,
        }))
      )
      const bytes = await imagesToPDF(items)
      setPdfBytes(bytes)
      setTimeout(() => {
        setStep('download')
      }, 1200)
    } catch (err: any) {
      setStep('editor')
      setErrorMsg('Failed to convert images: ' + (err?.message || 'Unknown error'))
    }
  }

  const handleDownload = () => {
    if (pdfBytes) {
      downloadUint8Array(pdfBytes, 'images_converted.pdf')
    }
  }

  const handleStartOver = () => {
    setImages([])
    setPdfBytes(null)
    setStep('upload')
  }

  return (
    <div className="bg-bg-page text-charcoal dark:text-white min-h-screen transition-colors">
      <section className="pt-16 pb-6 px-6 border-b border-border dark:border-neutral-800/40 bg-light-gray/20 dark:bg-neutral-950/40">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2 text-xs font-semibold text-medium-gray dark:text-neutral-400">
            <Link href="/tools" className="hover:text-[#FF5A00] transition-colors">Tools</Link>
            <span>/</span>
            <span className="text-charcoal dark:text-white font-semibold">Image to PDF</span>
          </div>
          <div className="flex items-center gap-2 text-xs font-semibold text-medium-gray">
            <span className={`px-2.5 py-1 rounded-full text-[10px] uppercase font-bold ${step === 'upload' ? 'bg-[#FF5A00] text-white' : 'bg-card-bg border border-border'}`}>1. Upload</span>
            <span>&rarr;</span>
            <span className={`px-2.5 py-1 rounded-full text-[10px] uppercase font-bold ${step === 'editor' ? 'bg-[#FF5A00] text-white' : 'bg-card-bg border border-border'}`}>2. Layout Studio</span>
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
                Image to PDF Converter
              </h1>
              <p className="text-sm md:text-base text-medium-gray dark:text-neutral-400">
                Upload JPG, PNG, or WebP images and convert them into a single PDF document.
              </p>
            </div>

            <div className="border-2 border-dashed border-border dark:border-neutral-700 hover:border-[#FF5A00] rounded-3xl p-12 text-center bg-card-bg transition-colors relative cursor-pointer group shadow-xl">
              <input
                type="file"
                multiple
                accept="image/png, image/jpeg, image/webp, image/gif, image/bmp, image/avif"
                onChange={handleImageChange}
                className="absolute inset-0 opacity-0 cursor-pointer w-full h-full z-20"
              />
              <div className="flex flex-col items-center space-y-4">
                <div className="w-20 h-20 rounded-3xl bg-[#FF5A00]/10 border border-[#FF5A00]/20 flex items-center justify-center group-hover:scale-110 transition-transform">
                  <ImageIcon className="w-10 h-10 text-[#FF5A00]" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-charcoal dark:text-white mb-1">
                    Select JPG, PNG, or WebP files
                  </h3>
                  <p className="text-xs text-medium-gray dark:text-neutral-400">
                    Drop images here or click to browse
                  </p>
                </div>
                <span className="px-6 py-3.5 bg-[#FF5A00] hover:bg-[#E65100] text-white font-bold rounded-xl text-xs shadow-lg transition-all">
                  Choose Images
                </span>
              </div>
            </div>
          </div>
        )}

        {step === 'editor' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-serif font-extrabold text-charcoal dark:text-white">
                Image to PDF Layout Studio
              </h2>
              <button onClick={handleStartOver} className="text-xs text-medium-gray hover:text-red-500 font-semibold flex items-center gap-1">
                <ArrowLeft className="w-3.5 h-3.5" /> Start Over
              </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              <div className="lg:col-span-5 space-y-4">
                <div className="bg-card-bg border border-border dark:border-neutral-800 rounded-3xl p-6 shadow-xl space-y-6">
                  <div className="flex items-center justify-between border-b border-border dark:border-neutral-800 pb-4">
                    <h3 className="font-bold text-sm text-charcoal dark:text-white">Image Queue ({images.length})</h3>
                    <label className="cursor-pointer px-3 py-1.5 bg-[#FF5A00]/10 text-[#FF5A00] border border-[#FF5A00]/20 hover:bg-[#FF5A00]/20 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-colors">
                      <Plus className="w-3.5 h-3.5" />
                      Add Images
                      <input type="file" multiple accept="image/*" onChange={handleImageChange} className="hidden" />
                    </label>
                  </div>

                  <div className="grid grid-cols-2 gap-3 max-h-[260px] overflow-y-auto">
                    {images.map((img, i) => (
                      <div key={i} className="p-3 bg-light-gray/40 dark:bg-neutral-900/40 border border-border dark:border-neutral-800 rounded-xl flex items-center justify-between">
                        <span className="truncate text-xs font-bold text-charcoal dark:text-white max-w-[90px]">{img.name}</span>
                        <button onClick={() => handleRemoveImage(i)} className="text-red-500 hover:scale-110">×</button>
                      </div>
                    ))}
                  </div>

                  {/* Layout Controls Dropdowns */}
                  <div className="space-y-4 pt-2 border-t border-border dark:border-neutral-800">
                    <div className="space-y-1">
                      <label className="text-xs font-bold text-medium-gray block">Page Size:</label>
                      <select
                        value={pageSize}
                        onChange={(e: any) => setPageSize(e.target.value)}
                        className="w-full p-3 bg-light-gray dark:bg-neutral-900 border border-border dark:border-neutral-800 rounded-xl text-xs font-bold text-charcoal dark:text-white"
                      >
                        <option value="a4">A4 (210 x 297 mm)</option>
                        <option value="letter">US Letter (8.5 x 11 in)</option>
                      </select>
                    </div>

                    <div className="space-y-1">
                      <label className="text-xs font-bold text-medium-gray block">Page Margin:</label>
                      <select
                        value={margin}
                        onChange={(e: any) => setMargin(e.target.value)}
                        className="w-full p-3 bg-light-gray dark:bg-neutral-900 border border-border dark:border-neutral-800 rounded-xl text-xs font-bold text-charcoal dark:text-white"
                      >
                        <option value="none">No Margin (Full Bleed)</option>
                        <option value="small">Small Margin (0.5 in)</option>
                        <option value="large">Large Margin (1.0 in)</option>
                      </select>
                    </div>
                  </div>

                  <button
                    onClick={handleStartAssemble}
                    className="w-full py-4 px-6 bg-[#FF5A00] hover:bg-[#E65100] text-white font-bold rounded-2xl text-xs transition-all flex items-center justify-center gap-2 shadow-lg"
                  >
                    <span>Assemble PDF ({images.length})</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Right Column: Live Dynamic Canvas Margin Preview */}
              <div className="lg:col-span-7 space-y-4">
                <div className="flex items-center justify-between px-2">
                  <h3 className="text-sm font-bold text-charcoal dark:text-white flex items-center gap-2">
                    <Eye className="w-4 h-4 text-[#FF5A00]" />
                    Live Canvas Margin Preview
                  </h3>
                  <span className="text-xs text-medium-gray font-mono">Margin Mode: {margin.toUpperCase()}</span>
                </div>

                <div className="w-full h-[480px] bg-neutral-950/20 border border-border dark:border-neutral-800 rounded-2xl flex items-center justify-center p-8">
                  <div
                    className={`bg-white shadow-2xl transition-all duration-300 flex items-center justify-center ${
                      pageSize === 'a4' ? 'w-[320px] h-[440px]' : 'w-[340px] h-[440px]'
                    } ${
                      margin === 'none' ? 'p-0' : margin === 'small' ? 'p-4' : 'p-10'
                    }`}
                  >
                    <div className="w-full h-full bg-neutral-200 dark:bg-neutral-800 rounded flex flex-col items-center justify-center text-center p-4 border border-dashed border-neutral-400">
                      <ImageIcon className="w-10 h-10 text-[#FF5A00] mb-2" />
                      <p className="text-xs font-bold text-neutral-700 dark:text-neutral-300">Live Image Sheet</p>
                      <p className="text-[10px] text-neutral-500 mt-1">Margin: {margin.toUpperCase()}</p>
                    </div>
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
              Converting images to PDF format...
            </h2>
          </div>
        )}

        {step === 'download' && (
          <div className="max-w-2xl mx-auto py-16 bg-card-bg border border-emerald-500/30 rounded-3xl p-10 md:p-14 text-center space-y-8 shadow-2xl">
            <div className="w-20 h-20 rounded-full bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-10 h-10 text-emerald-500" />
            </div>

            <div className="space-y-2">
              <h2 className="text-3xl font-serif font-extrabold text-charcoal dark:text-white">
                Images Converted to PDF!
              </h2>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <button
                onClick={handleDownload}
                className="w-full sm:w-auto px-8 py-4 bg-[#FF5A00] hover:bg-[#E65100] text-white font-bold rounded-2xl text-sm transition-all flex items-center justify-center gap-2 shadow-lg"
              >
                <Download className="w-5 h-5" />
                <span>Download PDF</span>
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
          <WyoriFunnelBanner toolName="Image to PDF" />
        </div>
      </div>
    </div>
  )
}
