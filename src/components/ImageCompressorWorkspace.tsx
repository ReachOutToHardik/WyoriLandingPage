'use client'

import React, { useState, useRef, useEffect } from 'react'
import Link from 'next/link'
import {
  compressImageToTargetKB,
  formatBytes,
  CompressedImageResult,
} from '@/lib/imageCompressor'
import WyoriFunnelBanner from '@/components/WyoriFunnelBanner'
import {
  Upload,
  Download,
  Image as ImageIcon,
  CheckCircle,
  Shield,
  Zap,
  Loader2,
  Trash2,
  Eye,
  Sliders,
  ChevronDown,
  ArrowRight,
  ExternalLink,
  Sparkles,
  RefreshCw,
  X,
  FileText,
  Star,
} from 'lucide-react'

interface ImageCompressorWorkspaceProps {
  initialTargetKB?: number
  headingTitle?: string
  headingSubtitle?: string
  faqList?: { q: string; a: string }[]
  activeSlug?: string
  overviewTitle?: string
  overviewParagraphs?: string[]
  specs?: { spec: string; required: string; wyori: string }[]
  tips?: { title: string; desc: string }[]
}

const PRESET_SIZES = [
  { label: '10 KB', kb: 10, slug: 'compress-image-to-10kb' },
  { label: '20 KB', kb: 20, slug: 'compress-image-to-20kb' },
  { label: '50 KB', kb: 50, slug: 'compress-image-to-50kb' },
  { label: '100 KB', kb: 100, slug: 'compress-image-to-100kb' },
  { label: '200 KB', kb: 200, slug: 'compress-image-to-200kb' },
  { label: '500 KB', kb: 500, slug: 'compress-image-to-500kb' },
  { label: '1 MB', kb: 1024, slug: 'compress-image-to-1mb' },
  { label: '2 MB', kb: 2048, slug: 'compress-image-to-2mb' },
  { label: 'Discord', kb: 8192, slug: 'compress-image-for-discord' },
]

export default function ImageCompressorWorkspace({
  initialTargetKB = 50,
  headingTitle = 'Free Online Image Compressor',
  headingSubtitle = 'Compress JPG, PNG, and WebP images to exact target file sizes in seconds. 100% private in your browser, no upload limits.',
  faqList = [],
  activeSlug = '',
  overviewTitle,
  overviewParagraphs = [],
  specs = [],
  tips = [],
}: ImageCompressorWorkspaceProps) {
  const [targetKB, setTargetKB] = useState<number>(initialTargetKB)
  const [customKBInput, setCustomKBInput] = useState<string>(String(initialTargetKB))
  const [format, setFormat] = useState<'image/jpeg' | 'image/webp' | 'image/png'>('image/jpeg')
  const [isProcessing, setIsProcessing] = useState<boolean>(false)
  const [results, setResults] = useState<CompressedImageResult[]>([])
  const [isDragging, setIsDragging] = useState<boolean>(false)
  const [previewItem, setPreviewItem] = useState<CompressedImageResult | null>(null)
  const [sliderPos, setSliderPos] = useState<number>(50) // % for before/after comparison

  const fileInputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    setTargetKB(initialTargetKB)
    setCustomKBInput(String(initialTargetKB))
  }, [initialTargetKB])

  // Re-compress existing files when targetKB or format changes
  const handleTargetChange = async (newKB: number) => {
    setTargetKB(newKB)
    setCustomKBInput(String(newKB))
    if (results.length > 0) {
      await recompressAll(newKB, format)
    }
  }

  const handleFormatChange = async (newFormat: 'image/jpeg' | 'image/webp' | 'image/png') => {
    setFormat(newFormat)
    if (results.length > 0) {
      await recompressAll(targetKB, newFormat)
    }
  }

  const recompressAll = async (kb: number, fmt: 'image/jpeg' | 'image/webp' | 'image/png') => {
    setIsProcessing(true)
    try {
      const updated: CompressedImageResult[] = []
      for (const res of results) {
        const newResult = await compressImageToTargetKB(res.file, kb, fmt)
        updated.push(newResult)
      }
      setResults(updated)
    } catch (err) {
      console.error('Recompression error:', err)
    } finally {
      setIsProcessing(false)
    }
  }

  const processFiles = async (files: FileList | File[]) => {
    const validFiles = Array.from(files).filter((f) => f.type.startsWith('image/'))
    if (validFiles.length === 0) return

    setIsProcessing(true)
    try {
      const newResults: CompressedImageResult[] = []
      for (const file of validFiles) {
        const compressed = await compressImageToTargetKB(file, targetKB, format)
        newResults.push(compressed)
      }
      setResults((prev) => [...prev, ...newResults])
    } catch (err) {
      console.error('Compression failed:', err)
    } finally {
      setIsProcessing(false)
    }
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(false)
    if (e.dataTransfer.files) {
      processFiles(e.dataTransfer.files)
    }
  }

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      processFiles(e.target.files)
    }
  }

  const removeResult = (id: string) => {
    setResults((prev) => prev.filter((r) => r.id !== id))
  }

  const clearAll = () => {
    setResults([])
    if (fileInputRef.current) {
      fileInputRef.current.value = ''
    }
  }

  const downloadSingle = (res: CompressedImageResult) => {
    const a = document.createElement('a')
    a.href = res.url
    const baseName = res.file.name.substring(0, res.file.name.lastIndexOf('.')) || res.file.name
    const ext = res.format === 'image/webp' ? 'webp' : res.format === 'image/png' ? 'png' : 'jpg'
    a.download = `${baseName}_${targetKB}kb.${ext}`
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
  }

  const downloadAll = () => {
    results.forEach((res, i) => {
      setTimeout(() => downloadSingle(res), i * 200)
    })
  }

  const totalSavedPercent =
    results.length > 0
      ? Math.round(
          ((results.reduce((acc, r) => acc + r.originalSize, 0) -
            results.reduce((acc, r) => acc + r.compressedSize, 0)) /
            results.reduce((acc, r) => acc + r.originalSize, 0)) *
            100
        )
      : 0

  return (
    <div className="text-charcoal dark:text-white transition-colors">
      {/* HERO SECTION */}
      <section className="pt-20 pb-10 px-6 text-center relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[550px] h-[300px] bg-[#FF5A00]/10 rounded-full blur-[140px] pointer-events-none" />

        <div className="max-w-4xl mx-auto space-y-4 relative z-10">
          <div className="flex items-center justify-center gap-2 text-xs font-semibold text-medium-gray dark:text-neutral-400">
            <Link href="/tools" className="hover:text-[#FF5A00] transition-colors">Tools</Link>
            <span>/</span>
            <span className="text-charcoal dark:text-white">Image Compressor</span>
          </div>

          <h1 className="text-3xl md:text-5xl lg:text-6xl font-serif font-extrabold tracking-tight text-charcoal dark:text-white leading-tight">
            {headingTitle}
          </h1>

          <p className="text-base md:text-lg text-medium-gray dark:text-neutral-400 max-w-2xl mx-auto leading-relaxed">
            {headingSubtitle}
          </p>

          <div className="flex flex-wrap items-center justify-center gap-6 text-xs text-medium-gray dark:text-neutral-400 pt-2">
            <span className="flex items-center gap-1.5 font-semibold">
              <Shield className="w-4 h-4 text-[#FF5A00]" />
              Zero Cloud Uploads (100% Private)
            </span>
            <span className="flex items-center gap-1.5 font-semibold">
              <Zap className="w-4 h-4 text-[#FF5A00]" />
              Instant Browser Processing
            </span>
            <span className="flex items-center gap-1.5 font-semibold">
              <Sparkles className="w-4 h-4 text-[#FF5A00]" />
              Exact Target KB Engine
            </span>
          </div>
        </div>
      </section>

      {/* MAIN COMPRESSOR WORKSPACE CARD */}
      <section className="py-6 px-4 md:px-8 max-w-5xl mx-auto">
        <div className="bg-white dark:bg-[#070b14] border border-border/80 dark:border-neutral-800/80 rounded-3xl p-6 md:p-8 shadow-sm space-y-6">

          {/* TARGET SIZE SELECTION BAR */}
          <div className="space-y-3">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <label className="text-xs font-bold text-charcoal dark:text-white flex items-center gap-2">
                <Sliders className="w-4 h-4 text-[#FF5A00]" />
                <span>Select Target File Size:</span>
              </label>

              {/* Format selection pill */}
              <div className="flex items-center gap-2 text-xs">
                <span className="text-medium-gray dark:text-neutral-400 font-medium">Output Format:</span>
                <select
                  value={format}
                  onChange={(e: any) => handleFormatChange(e.target.value)}
                  className="bg-neutral-100 dark:bg-neutral-900 border border-border dark:border-neutral-800 rounded-xl px-3 py-1.5 text-xs font-bold text-charcoal dark:text-white focus:outline-none focus:border-[#FF5A00]"
                >
                  <option value="image/jpeg">JPG (Standard)</option>
                  <option value="image/webp">WebP (Best Quality)</option>
                  <option value="image/png">PNG (Preserve Alpha)</option>
                </select>
              </div>
            </div>

            {/* PRESET CHIPS */}
            <div className="flex flex-wrap items-center gap-2">
              {PRESET_SIZES.map((preset) => {
                const isSelected = targetKB === preset.kb
                return (
                  <button
                    key={preset.label}
                    onClick={() => handleTargetChange(preset.kb)}
                    className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all ${
                      isSelected
                        ? 'bg-[#FF5A00] text-white shadow-sm shadow-[#FF5A00]/25'
                        : 'bg-neutral-100 dark:bg-neutral-900/90 border border-border/70 dark:border-neutral-800 text-medium-gray dark:text-neutral-300 hover:border-[#FF5A00]/40'
                    }`}
                  >
                    {preset.label}
                  </button>
                )
              })}

              {/* Custom KB Input */}
              <div className="flex items-center gap-1.5 bg-neutral-100 dark:bg-neutral-900/90 border border-border/70 dark:border-neutral-800 rounded-xl px-2.5 py-1">
                <span className="text-[11px] font-medium text-medium-gray">Custom:</span>
                <input
                  type="number"
                  min="5"
                  max="50000"
                  value={customKBInput}
                  onChange={(e) => {
                    setCustomKBInput(e.target.value)
                    const val = Number(e.target.value)
                    if (val > 0) setTargetKB(val)
                  }}
                  onBlur={() => {
                    const val = Number(customKBInput)
                    if (val > 0) handleTargetChange(val)
                  }}
                  className="w-16 px-1.5 py-1 bg-white dark:bg-neutral-800 border border-border dark:border-neutral-700 rounded-md text-xs font-mono font-bold text-[#FF5A00] focus:outline-none focus:border-[#FF5A00]"
                />
                <span className="text-[11px] font-mono text-medium-gray">KB</span>
              </div>
            </div>
          </div>

          {/* DRAG AND DROP ZONE */}
          <div
            onDragOver={(e) => {
              e.preventDefault()
              setIsDragging(true)
            }}
            onDragLeave={() => setIsDragging(false)}
            onDrop={handleDrop}
            className={`border-2 border-dashed rounded-2xl p-8 md:p-12 text-center transition-all relative cursor-pointer group ${
              isDragging
                ? 'border-[#FF5A00] bg-[#FF5A00]/5 scale-[1.005]'
                : 'border-border/80 dark:border-neutral-700/80 hover:border-[#FF5A00] bg-neutral-50/60 dark:bg-[#050811]'
            }`}
          >
            <input
              ref={fileInputRef}
              type="file"
              accept="image/jpeg,image/png,image/webp,image/bmp,image/gif"
              multiple
              onChange={handleFileInput}
              className="absolute inset-0 opacity-0 cursor-pointer w-full h-full z-10"
            />
            <div className="flex flex-col items-center space-y-3">
              <div className="w-14 h-14 rounded-2xl bg-[#FF5A00]/10 border border-[#FF5A00]/20 flex items-center justify-center group-hover:scale-110 transition-transform">
                <Upload className="w-7 h-7 text-[#FF5A00]" />
              </div>
              <div>
                <h3 className="text-base font-bold text-charcoal dark:text-white">
                  Drop images here or click to browse
                </h3>
                <p className="text-xs text-medium-gray dark:text-neutral-400 mt-0.5">
                  Supports multiple JPG, PNG, and WebP files • Compresses to under <strong className="text-[#FF5A00] font-bold">{targetKB} KB</strong>
                </p>
              </div>
              <span className="px-6 py-2.5 bg-[#FF5A00] hover:bg-[#E65100] text-white font-bold rounded-xl text-xs shadow-md shadow-[#FF5A00]/20 transition-all">
                Select Images
              </span>
            </div>
          </div>

          {/* COMPRESSION STATUS INDICATOR */}
          {isProcessing && (
            <div className="p-4 bg-[#FF5A00]/10 border border-[#FF5A00]/20 rounded-2xl flex items-center justify-center gap-3 text-xs font-bold text-[#FF5A00] animate-pulse">
              <Loader2 className="w-4 h-4 animate-spin" />
              <span>Optimizing images to under {targetKB} KB...</span>
            </div>
          )}

          {/* COMPRESSED RESULTS LIST */}
          {results.length > 0 && (
            <div className="space-y-4 pt-2">
              {/* Batch Actions Bar */}
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 bg-neutral-100 dark:bg-neutral-900/90 border border-border/80 dark:border-neutral-800 rounded-2xl p-4">
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-emerald-500" />
                  <span className="text-xs font-bold text-charcoal dark:text-white">
                    {results.length} {results.length === 1 ? 'image' : 'images'} compressed
                  </span>
                  <span className="text-xs text-emerald-600 dark:text-emerald-400 font-mono font-bold bg-emerald-500/10 px-2 py-0.5 rounded-md">
                    -{totalSavedPercent}% saved
                  </span>
                </div>

                <div className="flex items-center gap-2 w-full sm:w-auto">
                  <button
                    onClick={downloadAll}
                    className="flex-1 sm:flex-initial px-5 py-2 bg-[#FF5A00] hover:bg-[#E65100] text-white font-bold rounded-xl text-xs flex items-center justify-center gap-1.5 shadow-sm transition-all"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Download All</span>
                  </button>

                  <button
                    onClick={clearAll}
                    className="p-2 text-medium-gray hover:text-red-500 rounded-xl hover:bg-neutral-200 dark:hover:bg-neutral-800 transition-colors"
                    title="Clear all"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Image Cards Grid */}
              <div className="grid md:grid-cols-2 gap-4">
                {results.map((item) => (
                  <div
                    key={item.id}
                    className="bg-neutral-50/80 dark:bg-[#050811] border border-border/70 dark:border-neutral-800/80 rounded-2xl p-4 flex gap-3.5 items-center group hover:border-[#FF5A00]/40 transition-all shadow-xs"
                  >
                    {/* Thumbnail */}
                    <div className="w-20 h-20 rounded-xl bg-neutral-200 dark:bg-neutral-800 overflow-hidden shrink-0 relative border border-border/50 dark:border-neutral-700">
                      <img
                        src={item.url}
                        alt={item.file.name}
                        className="w-full h-full object-cover"
                      />
                      <button
                        onClick={() => setPreviewItem(item)}
                        className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center text-white transition-opacity"
                        title="Compare Before & After"
                      >
                        <Eye className="w-5 h-5" />
                      </button>
                    </div>

                    {/* Meta Details */}
                    <div className="flex-1 min-w-0 space-y-1">
                      <h4 className="text-xs font-bold text-charcoal dark:text-white truncate" title={item.file.name}>
                        {item.file.name}
                      </h4>

                      <div className="flex items-center gap-2 text-[11px] font-mono">
                        <span className="line-through text-medium-gray">{formatBytes(item.originalSize)}</span>
                        <ArrowRight className="w-3 h-3 text-medium-gray" />
                        <span className="font-bold text-[#FF5A00]">{formatBytes(item.compressedSize)}</span>
                        <span className="text-[10px] text-emerald-600 dark:text-emerald-400 font-bold bg-emerald-500/10 px-1.5 py-0.5 rounded">
                          -{item.savedPercent}%
                        </span>
                      </div>

                      <div className="text-[10px] text-medium-gray dark:text-neutral-400 font-mono">
                        <span>{item.compressedWidth}x{item.compressedHeight}px</span>
                        <span> • </span>
                        <span>Q: {item.quality}%</span>
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="flex flex-col gap-1.5 shrink-0">
                      <button
                        onClick={() => downloadSingle(item)}
                        className="p-2 bg-[#FF5A00] hover:bg-[#E65100] text-white rounded-xl shadow-xs transition-transform active:scale-95"
                        title="Download compressed image"
                      >
                        <Download className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => setPreviewItem(item)}
                        className="p-2 bg-neutral-200 dark:bg-neutral-800 text-medium-gray hover:text-charcoal dark:hover:text-white rounded-xl transition-colors"
                        title="Compare quality"
                      >
                        <Eye className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* CROSS-SELL BANNER TO WYORI SHORTENER */}
          <div className="pt-2">
            <div className="bg-gradient-to-r from-[#FF5A00]/10 via-[#FF5A00]/5 to-transparent border border-[#FF5A00]/20 rounded-2xl p-4 flex flex-col sm:flex-row items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-[#FF5A00] text-white flex items-center justify-center shrink-0">
                  <Sparkles className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-charcoal dark:text-white">
                    Need to email or share these compressed photos?
                  </h4>
                  <p className="text-[11px] text-medium-gray dark:text-neutral-400">
                    Create a branded, trackable short link with Wyori. See who views and clicks your links in real time.
                  </p>
                </div>
              </div>
              <Link
                href="/url-shortener"
                className="px-4 py-2 bg-[#FF5A00] hover:bg-[#E65100] text-white font-bold rounded-xl text-xs transition-colors shrink-0 flex items-center gap-1.5 shadow-xs"
              >
                <span>Create Short Link</span>
                <ArrowRight className="w-3 h-3" />
              </Link>
            </div>
          </div>

        </div>
      </section>

      {/* BEFORE / AFTER COMPARISON MODAL */}
      {previewItem && (
        <div className="fixed inset-0 bg-neutral-950/80 backdrop-blur-md z-50 flex items-center justify-center p-4">
          <div className="bg-white dark:bg-[#070b14] border border-border dark:border-neutral-800 max-w-3xl w-full rounded-3xl p-6 md:p-8 space-y-5 shadow-2xl relative animate-in fade-in zoom-in-95 duration-200">
            <button
              onClick={() => setPreviewItem(null)}
              className="absolute top-5 right-5 p-2 text-medium-gray hover:text-charcoal dark:hover:text-white rounded-xl hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div>
              <h3 className="text-xl font-serif font-extrabold text-charcoal dark:text-white">
                Before & After Comparison
              </h3>
              <p className="text-xs text-medium-gray dark:text-neutral-400 mt-1 font-mono">
                Original: {formatBytes(previewItem.originalSize)} ({previewItem.originalWidth}x{previewItem.originalHeight}) → Compressed: <strong className="text-[#FF5A00]">{formatBytes(previewItem.compressedSize)}</strong> ({previewItem.compressedWidth}x{previewItem.compressedHeight})
              </p>
            </div>

            {/* Split Comparison Image */}
            <div className="relative h-[320px] md:h-[420px] rounded-2xl overflow-hidden border border-border dark:border-neutral-800 bg-neutral-100 dark:bg-neutral-950 select-none">
              {/* Full Original Layer */}
              <img
                src={previewItem.originalUrl}
                alt="Original"
                className="absolute inset-0 w-full h-full object-contain pointer-events-none"
              />
              <span className="absolute top-3 left-3 bg-black/70 text-white font-mono text-[10px] font-bold px-2 py-1 rounded-md z-10">
                Original: {formatBytes(previewItem.originalSize)}
              </span>

              {/* Clipped Compressed Layer */}
              <div
                className="absolute inset-y-0 right-0 overflow-hidden pointer-events-none border-l-2 border-[#FF5A00] shadow-2xl"
                style={{ width: `${100 - sliderPos}%` }}
              >
                <img
                  src={previewItem.url}
                  alt="Compressed"
                  className="absolute inset-0 w-full h-full object-contain"
                  style={{
                    width: '100%',
                    height: '100%',
                    transform: `translateX(-${sliderPos}%)`,
                  }}
                />
                <span className="absolute top-3 right-3 bg-[#FF5A00] text-white font-mono text-[10px] font-bold px-2 py-1 rounded-md z-10">
                  Compressed: {formatBytes(previewItem.compressedSize)} (-{previewItem.savedPercent}%)
                </span>
              </div>

              {/* Slider Scrub Handle */}
              <input
                type="range"
                min="0"
                max="100"
                value={sliderPos}
                onChange={(e) => setSliderPos(Number(e.target.value))}
                className="absolute inset-x-0 bottom-4 mx-auto w-3/4 accent-[#FF5A00] z-30 cursor-ew-resize"
              />
            </div>

            <div className="flex items-center justify-between gap-4">
              <span className="text-[11px] text-medium-gray">
                Drag the bottom slider to compare pixel clarity.
              </span>
              <button
                onClick={() => downloadSingle(previewItem)}
                className="px-6 py-2.5 bg-[#FF5A00] hover:bg-[#E65100] text-white font-bold rounded-xl text-xs flex items-center gap-2 shadow-xs"
              >
                <Download className="w-4 h-4" />
                <span>Download ({formatBytes(previewItem.compressedSize)})</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* SEO CONTENT SECTION BELOW THE FOLD */}
      <div className="bg-[#fafafa] dark:bg-[#080f1a] border-t border-gray-100 dark:border-neutral-900 mt-16">
        <div className="max-w-5xl mx-auto px-6 py-20 space-y-20">

          {/* Stats Bar */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { num: '100%', label: 'Free forever' },
              { num: '0 uploads', label: '100% Client-side private' },
              { num: 'Exact KB', label: 'Binary search targeting' },
              { num: '< 1 sec', label: 'Average compress time' },
            ].map((s) => (
              <div key={s.label} className="bg-white dark:bg-neutral-900 border border-gray-100 dark:border-neutral-800 rounded-2xl p-5 text-center shadow-xs">
                <div className="text-xl font-extrabold text-[#FF5A00] mb-1">{s.num}</div>
                <div className="text-xs text-gray-500 dark:text-neutral-400">{s.label}</div>
              </div>
            ))}
          </div>

          {/* How It Works */}
          <div>
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mb-2">
              How to compress images to exact file sizes — 3 steps
            </h2>
            <p className="text-gray-500 dark:text-neutral-400 text-sm mb-8">
              Works directly in your browser. No signup, no software installation, no daily quotas.
            </p>
            <div className="grid md:grid-cols-3 gap-5">
              {[
                {
                  n: '01',
                  title: 'Select target size (KB)',
                  body: 'Choose a preset like 20KB, 50KB, 100KB, or enter any custom target KB limit in the box above.',
                },
                {
                  n: '02',
                  title: 'Drop your images',
                  body: 'Drag and drop single or multiple JPG, PNG, or WebP photos. Processing runs locally on your device.',
                },
                {
                  n: '03',
                  title: 'Download optimized files',
                  body: 'Download your compressed image guaranteed to stay under your target size. Zero watermarks, ready to submit.',
                },
              ].map((step) => (
                <div key={step.n} className="bg-white dark:bg-neutral-900 border border-gray-100 dark:border-neutral-800 rounded-2xl p-6 shadow-xs">
                  <div className="text-4xl font-black text-gray-100 dark:text-neutral-800 mb-3 leading-none">{step.n}</div>
                  <h3 className="font-bold text-gray-900 dark:text-white mb-2 text-[15px]">{step.title}</h3>
                  <p className="text-sm text-gray-500 dark:text-neutral-400 leading-relaxed">{step.body}</p>
                </div>
              ))}
            </div>
          </div>

                    {/* DEDICATED IN-DEPTH SEO GUIDE SECTION FOR RANKING #1 */}
          {overviewParagraphs.length > 0 && (
            <div className="space-y-10 border-b border-gray-100 dark:border-neutral-800/60 pb-16">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#FF5A00] bg-[#FF5A00]/10 px-3 py-1 rounded-full border border-[#FF5A00]/20 mb-2 inline-block">
                  Official Guide & Specifications
                </span>
                <h2 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mb-4">
                  {overviewTitle || `Everything You Need to Know About ${headingTitle}`}
                </h2>
                <div className="space-y-4 text-sm text-gray-600 dark:text-neutral-300 leading-relaxed max-w-4xl">
                  {overviewParagraphs.map((para, i) => (
                    <p key={i}>{para}</p>
                  ))}
                </div>
              </div>

              {/* Specification Table */}
              {specs.length > 0 && (
                <div className="space-y-3">
                  <h3 className="text-sm font-bold text-gray-900 dark:text-white flex items-center gap-2">
                    <Sliders className="w-4 h-4 text-[#FF5A00]" />
                    <span>Quick Reference & Official Requirements</span>
                  </h3>
                  <div className="overflow-x-auto border border-gray-100 dark:border-neutral-800 rounded-2xl bg-white dark:bg-neutral-900 shadow-xs">
                    <table className="w-full text-left text-xs border-collapse">
                      <thead>
                        <tr className="border-b border-gray-100 dark:border-neutral-800 bg-gray-50/50 dark:bg-neutral-800/40 text-gray-500 dark:text-neutral-400 font-bold uppercase tracking-wider text-[10px]">
                          <th className="py-3 px-4">Parameter / Specification</th>
                          <th className="py-3 px-4">Portal / Official Requirement</th>
                          <th className="py-3 px-4 text-[#FF5A00]">Wyori Guarantee</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-100 dark:divide-neutral-800/60">
                        {specs.map((s, idx) => (
                          <tr key={idx} className="hover:bg-gray-50/50 dark:hover:bg-neutral-800/30 transition-colors">
                            <td className="py-3.5 px-4 font-bold text-gray-900 dark:text-white">{s.spec}</td>
                            <td className="py-3.5 px-4 text-gray-600 dark:text-neutral-300">{s.required}</td>
                            <td className="py-3.5 px-4 font-semibold text-[#FF5A00]">{s.wyori}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {/* Troubleshooting Tips */}
              {tips.length > 0 && (
                <div className="space-y-4">
                  <h3 className="text-sm font-bold text-gray-900 dark:text-white flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-emerald-500" />
                    <span>How to Avoid Upload & Disqualification Rejections</span>
                  </h3>
                  <div className="grid md:grid-cols-3 gap-4">
                    {tips.map((t, idx) => (
                      <div key={idx} className="bg-white dark:bg-neutral-900 border border-gray-100 dark:border-neutral-800 rounded-2xl p-5 shadow-xs">
                        <div className="font-bold text-gray-900 dark:text-white text-xs mb-1.5 flex items-center gap-1.5">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#FF5A00]" />
                          <span>{t.title}</span>
                        </div>
                        <p className="text-xs text-gray-500 dark:text-neutral-400 leading-relaxed">
                          {t.desc}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Comprehensive Programmatic SEO Topic Cluster Links */}
          <div className="space-y-10">
            <div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-[#FF5A00] bg-[#FF5A00]/10 px-3 py-1 rounded-full border border-[#FF5A00]/20 mb-2 inline-block">
                SEO Cluster Directory
              </span>
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mb-2">
                Explore All Compression Targets & Formats
              </h2>
              <p className="text-gray-500 dark:text-neutral-400 text-sm">
                Instant exact-size compression tools engineered for exam portals, visas, social platforms, and web development:
              </p>
            </div>

            {/* Sub-cluster 1: By Target KB */}
            <div className="space-y-3">
              <h3 className="text-xs font-bold text-charcoal dark:text-white uppercase tracking-wider flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#FF5A00]" />
                <span>Compress by Exact File Size</span>
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-2.5">
                {[
                  { name: 'Under 10 KB', href: '/tools/compress-image-to-10kb', desc: 'Signatures' },
                  { name: 'Under 15 KB', href: '/tools/compress-image-to-15kb', desc: 'Exam portals' },
                  { name: 'Under 20 KB', href: '/tools/compress-image-to-20kb', desc: 'Passports & SSC' },
                  { name: 'Under 25 KB', href: '/tools/compress-image-to-25kb', desc: 'ID forms' },
                  { name: 'Under 30 KB', href: '/tools/compress-image-to-30kb', desc: 'Admissions' },
                  { name: 'Under 40 KB', href: '/tools/compress-image-to-40kb', desc: 'Application forms' },
                  { name: 'Under 50 KB', href: '/tools/compress-image-to-50kb', desc: 'Job CV & Visas' },
                  { name: 'Under 100 KB', href: '/tools/compress-image-to-100kb', desc: 'Web & Shopify' },
                  { name: 'Under 200 KB', href: '/tools/compress-image-to-200kb', desc: 'Banners' },
                  { name: 'Under 300 KB', href: '/tools/compress-image-to-300kb', desc: 'US & Schengen' },
                  { name: 'Under 500 KB', href: '/tools/compress-image-to-500kb', desc: 'Camera photos' },
                  { name: 'Under 1 MB', href: '/tools/compress-image-to-1mb', desc: 'Email uploads' },
                ].map((l) => (
                  <Link
                    key={l.href}
                    href={l.href}
                    className="bg-white dark:bg-neutral-900 border border-gray-100 dark:border-neutral-800 rounded-xl p-3 hover:border-[#FF5A00]/40 transition-all group"
                  >
                    <div className="font-bold text-gray-900 dark:text-white text-xs group-hover:text-[#FF5A00] transition-colors">
                      {l.name}
                    </div>
                    <div className="text-[10px] text-gray-500 dark:text-neutral-400 mt-0.5">
                      {l.desc}
                    </div>
                  </Link>
                ))}
              </div>
            </div>

            {/* Sub-cluster 2: Government Exams & Visa Portals */}
            <div className="space-y-3">
              <h3 className="text-xs font-bold text-charcoal dark:text-white uppercase tracking-wider flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-blue-500" />
                <span>Exams, Portals & Identity Documents</span>
              </h3>
              <div className="grid sm:grid-cols-2 md:grid-cols-5 gap-3">
                {[
                  { name: 'SSC Photo & Sign', href: '/tools/compress-photo-for-ssc', desc: 'CGL, CHSL, MTS (20-50KB)' },
                  { name: 'UPSC IAS / NDA', href: '/tools/compress-photo-for-upsc', desc: 'OTR portal compliant (20-300KB)' },
                  { name: 'NEET NTA Portal', href: '/tools/compress-photo-for-neet', desc: 'Passport & postcard photos' },
                  { name: 'Passport Size Photo', href: '/tools/compress-image-for-passport', desc: 'Passport Seva & US/UK Visa' },
                  { name: 'Signature Reducer', href: '/tools/compress-signature', desc: 'Crop & compress to 10KB-20KB' },
                ].map((l) => (
                  <Link
                    key={l.href}
                    href={l.href}
                    className="bg-white dark:bg-neutral-900 border border-gray-100 dark:border-neutral-800 rounded-xl p-3.5 hover:border-[#FF5A00]/40 transition-all group"
                  >
                    <div className="font-bold text-gray-900 dark:text-white text-xs group-hover:text-[#FF5A00] transition-colors mb-1">
                      {l.name} →
                    </div>
                    <div className="text-[11px] text-gray-500 dark:text-neutral-400">
                      {l.desc}
                    </div>
                  </Link>
                ))}
              </div>
            </div>

            {/* Sub-cluster 3: Formats & Social Platforms */}
            <div className="space-y-3">
              <h3 className="text-xs font-bold text-charcoal dark:text-white uppercase tracking-wider flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-500" />
                <span>Formats & Social Platforms</span>
              </h3>
              <div className="grid sm:grid-cols-2 md:grid-cols-5 gap-3">
                {[
                  { name: 'Compress JPG', href: '/tools/compress-jpg', desc: 'Lossless quality reduction in KB' },
                  { name: 'Compress PNG', href: '/tools/compress-png', desc: 'Preserve 100% transparency' },
                  { name: 'Compress WebP', href: '/tools/compress-webp', desc: 'Next-gen web performance' },
                  { name: 'Discord Compressor', href: '/tools/compress-image-for-discord', desc: 'Fit under 8MB without Nitro' },
                  { name: 'WhatsApp HD', href: '/tools/compress-image-for-whatsapp', desc: 'Send clear photos without blur' },
                ].map((l) => (
                  <Link
                    key={l.href}
                    href={l.href}
                    className="bg-white dark:bg-neutral-900 border border-gray-100 dark:border-neutral-800 rounded-xl p-3.5 hover:border-[#FF5A00]/40 transition-all group"
                  >
                    <div className="font-bold text-gray-900 dark:text-white text-xs group-hover:text-[#FF5A00] transition-colors mb-1">
                      {l.name} →
                    </div>
                    <div className="text-[11px] text-gray-500 dark:text-neutral-400">
                      {l.desc}
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>

          {/* Comparison vs Competitors */}
          <div className="bg-white dark:bg-neutral-900 border border-gray-100 dark:border-neutral-800 rounded-2xl p-8 md:p-10 shadow-xs">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
              Wyori vs TinyPNG vs iLoveIMG
            </h2>
            <div className="grid md:grid-cols-3 gap-6 text-sm">
              <div className="space-y-2 border-l-2 border-[#FF5A00] pl-4">
                <h3 className="font-bold text-[#FF5A00] text-base">Wyori Image Engine</h3>
                <ul className="text-xs text-gray-600 dark:text-neutral-300 space-y-1.5">
                  <li>✓ Exact target KB limit selection</li>
                  <li>✓ 100% private in-browser processing</li>
                  <li>✓ Unlimited files, no daily limits</li>
                  <li>✓ Zero ads or paywalls</li>
                  <li>✓ Free forever</li>
                </ul>
              </div>

              <div className="space-y-2 border-l-2 border-gray-200 dark:border-neutral-800 pl-4 opacity-75">
                <h3 className="font-bold text-gray-700 dark:text-neutral-300 text-base">TinyPNG</h3>
                <ul className="text-xs text-gray-500 dark:text-neutral-400 space-y-1.5">
                  <li>✗ Random compression (no target KB)</li>
                  <li>✗ Uploads your images to remote servers</li>
                  <li>✗ 5MB file size restriction</li>
                  <li>✗ Rate limits on free tier</li>
                </ul>
              </div>

              <div className="space-y-2 border-l-2 border-gray-200 dark:border-neutral-800 pl-4 opacity-75">
                <h3 className="font-bold text-gray-700 dark:text-neutral-300 text-base">iLoveIMG</h3>
                <ul className="text-xs text-gray-500 dark:text-neutral-400 space-y-1.5">
                  <li>✗ Aggressive ads & popups</li>
                  <li>✗ Requires account after few uses</li>
                  <li>✗ Server upload latency</li>
                  <li>✗ Paid subscription required for batch</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Frequently Asked Questions */}
          {faqList.length > 0 && (
            <div>
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mb-8">
                Frequently Asked Questions
              </h2>
              <div className="divide-y divide-gray-100 dark:divide-neutral-800 border border-gray-100 dark:border-neutral-800 rounded-2xl overflow-hidden bg-white dark:bg-neutral-900 shadow-xs">
                {faqList.map((f) => (
                  <details key={f.q} className="group">
                    <summary className="flex items-center justify-between cursor-pointer list-none gap-4 px-6 py-5 hover:bg-gray-50 dark:hover:bg-neutral-800/50 transition-colors">
                      <h3 className="text-sm font-semibold text-gray-900 dark:text-white">{f.q}</h3>
                      <ChevronDown className="w-4 h-4 text-gray-400 group-open:rotate-180 transition-transform shrink-0" />
                    </summary>
                    <div className="px-6 pb-5 text-sm text-gray-500 dark:text-neutral-400 leading-relaxed">
                      {f.a}
                    </div>
                  </details>
                ))}
              </div>
            </div>
          )}

          {/* Wyori Shortener CTA */}
          <div className="bg-gradient-to-r from-[#FF5A00] to-[#FF8C42] rounded-2xl p-8 text-center text-white shadow-lg">
            <h2 className="text-xl md:text-2xl font-bold mb-2">
              Share your compressed files with a short link
            </h2>
            <p className="text-sm text-orange-100 mb-5 max-w-lg mx-auto">
              Create a custom, branded link for your images or downloads. Track every click and view real-time audience analytics.
            </p>
            <Link
              href="/url-shortener"
              className="inline-block px-7 py-3 bg-white text-[#FF5A00] font-bold rounded-xl text-sm hover:bg-orange-50 transition-colors shadow-md"
            >
              Create a free short link →
            </Link>
          </div>

        </div>
      </div>
    </div>
  )
}
