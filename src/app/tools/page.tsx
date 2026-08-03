import type { Metadata } from 'next'
import Link from 'next/link'
import {
  FileText,
  Layers,
  Image as ImageIcon,
  FileImage,
  Lock,
  Unlock,
  Stamp,
  RotateCw,
  Trash2,
  Hash,
  ArrowRight,
  ShieldCheck,
  Zap,
  Sparkles,
  Mic,
  Scissors,
  Volume2,
  Music,
  Gauge,
  Video,
  Disc,
  FileAudio,
} from 'lucide-react'

export const metadata: Metadata = {
  title: 'Free PDF & Audio Tools Suite — Browser-Based Utilities | Wyori',
  description:
    '100% Free browser tools. PDF tools (Merge, Split, Convert) and Audio tools (Voice Recorder, Audio Trimmer, Volume Booster, Format Converter, Speed Changer). Zero file uploads, 100% private.',
}

const pdfTools = [
  { name: 'Merge PDF', desc: 'Combine multiple PDF files into one single document in seconds.', href: '/tools/merge-pdf', icon: Layers, badge: 'Popular' },
  { name: 'Split PDF', desc: 'Extract specific pages or separate a PDF into individual files.', href: '/tools/split-pdf', icon: FileText, badge: 'Popular' },
  { name: 'Image to PDF', desc: 'Convert JPG, PNG, and WebP images into a clean PDF document.', href: '/tools/image-to-pdf', icon: ImageIcon },
  { name: 'PDF to Image', desc: 'Extract pages from a PDF as downloadable PNG or JPG images.', href: '/tools/pdf-to-image', icon: FileImage },
  { name: 'Protect PDF', desc: 'Encrypt your PDF document with secure password protection.', href: '/tools/protect-pdf', icon: Lock },
  { name: 'Unlock PDF', desc: 'Remove password security and restrictions from a PDF.', href: '/tools/unlock-pdf', icon: Unlock },
  { name: 'Add Watermark', desc: 'Stamp custom text or logo watermark across all PDF pages.', href: '/tools/add-watermark', icon: Stamp },
  { name: 'Rotate PDF', desc: 'Fix upside-down or sideways pages in any PDF document.', href: '/tools/rotate-pdf', icon: RotateCw },
  { name: 'Delete PDF Pages', desc: 'Visually select and remove blank or unwanted pages from a PDF.', href: '/tools/delete-pdf-pages', icon: Trash2 },
  { name: 'Add Page Numbers', desc: 'Insert customizable page numbers into the footer of any PDF.', href: '/tools/add-page-numbers', icon: Hash },
]

const audioTools = [
  { name: 'Voice Recorder', desc: 'Record microphone audio directly in browser with waveform & save as MP3.', href: '/tools/voice-recorder', icon: Mic, badge: 'New' },
  { name: 'Audio Trimmer', desc: 'Cut out parts of a track or trim silence off the ends of audio.', href: '/tools/audio-trimmer', icon: Scissors, badge: 'New' },
  { name: 'Audio Extractor', desc: 'Upload a video file and rip the high quality MP3 audio track from it.', href: '/tools/audio-extractor', icon: Video },
  { name: 'Volume Booster', desc: 'Increase the decibel volume level of quiet audio recordings.', href: '/tools/volume-booster', icon: Volume2 },
  { name: 'Audio Speed Changer', desc: 'Slow down or speed up audio tracks without changing pitch.', href: '/tools/audio-speed-changer', icon: Gauge },
  { name: 'Format Converter', desc: 'Convert WAV, OGG, M4A, and AAC files directly into MP3.', href: '/tools/audio-trimmer', icon: Music },
]


export default function ToolsHubPage() {
  return (
    <div className="bg-bg-page text-charcoal dark:text-white min-h-screen transition-colors">
      {/* Hero */}
      <section className="pt-20 pb-16 px-6 text-center border-b border-border dark:border-neutral-800/40 relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[550px] h-[320px] bg-[#FF5A00]/10 rounded-full blur-[140px] pointer-events-none" />

        <div className="max-w-4xl mx-auto space-y-5 relative z-10">
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-[11px] font-bold uppercase tracking-widest text-[#FF5A00] bg-[#FF5A00]/10 border border-[#FF5A00]/20">
            <Sparkles className="w-3.5 h-3.5" />
            100% Free Browser Tools Suite
          </span>
          <h1 className="text-4xl md:text-6xl font-serif font-extrabold tracking-tight text-charcoal dark:text-white leading-tight">
            PDF & Audio Tools for Everyone.<br />Zero Server Uploads. Total Privacy.
          </h1>
          <p className="text-base md:text-lg text-medium-gray dark:text-neutral-400 max-w-2xl mx-auto leading-relaxed">
            Manipulate PDFs and process audio tracks directly inside your web browser. Fast, secure, and completely free with no limits.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-6 text-xs text-medium-gray dark:text-neutral-400 pt-2">
            <span className="flex items-center gap-1.5 font-semibold">
              <ShieldCheck className="w-4 h-4 text-[#FF5A00]" />
              Zero Uploads (Local WebAssembly)
            </span>
            <span className="flex items-center gap-1.5 font-semibold">
              <Zap className="w-4 h-4 text-[#FF5A00]" />
              Instant Browser Processing
            </span>
          </div>
        </div>
      </section>

      {/* PDF Tools Section */}
      <section className="py-16 px-6">
        <div className="max-w-7xl mx-auto space-y-10">
          <div>
            <span className="text-[10px] font-bold uppercase tracking-widest text-[#FF5A00] bg-[#FF5A00]/10 px-3 py-1 rounded-full border border-[#FF5A00]/20 mb-2 inline-block">
              PDF Suite
            </span>
            <h2 className="text-2xl md:text-4xl font-serif font-extrabold text-charcoal dark:text-white">
              PDF Tools
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {pdfTools.map((tool) => {
              const IconComponent = tool.icon
              return (
                <Link
                  key={tool.name}
                  href={tool.href}
                  className="group relative bg-card-bg border border-border dark:border-neutral-800/80 hover:border-[#FF5A00]/40 rounded-2xl p-6 transition-all duration-300 hover:shadow-xl hover:-translate-y-1 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <div className="w-12 h-12 rounded-xl bg-light-gray dark:bg-white/[0.04] border border-border dark:border-white/[0.08] flex items-center justify-center group-hover:bg-[#FF5A00]/10 group-hover:border-[#FF5A00]/30 transition-colors">
                        <IconComponent className="w-6 h-6 text-[#FF5A00]" />
                      </div>
                      {tool.badge && (
                        <span className="text-[10px] font-bold uppercase tracking-wider text-[#FF5A00] bg-[#FF5A00]/10 border border-[#FF5A00]/20 px-2.5 py-0.5 rounded-full">
                          {tool.badge}
                        </span>
                      )}
                    </div>
                    <h3 className="text-lg font-bold text-charcoal dark:text-white mb-2 group-hover:text-[#FF5A00] transition-colors">
                      {tool.name}
                    </h3>
                    <p className="text-xs text-medium-gray dark:text-neutral-400 leading-relaxed mb-4">{tool.desc}</p>
                  </div>

                  <div className="flex items-center gap-1 text-xs font-bold text-[#FF5A00] group-hover:translate-x-1 transition-transform">
                    <span>Use tool free</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </div>
                </Link>
              )
            })}
          </div>
        </div>
      </section>

      {/* Audio Tools Section */}
      <section className="py-16 px-6 bg-light-gray/30 dark:bg-white/[0.01] border-t border-border dark:border-neutral-800/40">
        <div className="max-w-7xl mx-auto space-y-10">
          <div>
            <span className="text-[10px] font-bold uppercase tracking-widest text-[#FF5A00] bg-[#FF5A00]/10 px-3 py-1 rounded-full border border-[#FF5A00]/20 mb-2 inline-block">
              MP3 & Audio Hustle
            </span>
            <h2 className="text-2xl md:text-4xl font-serif font-extrabold text-charcoal dark:text-white">
              Audio Tools (Browser Web Audio API)
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {audioTools.map((tool) => {
              const IconComponent = tool.icon
              return (
                <Link
                  key={tool.name}
                  href={tool.href}
                  className="group relative bg-card-bg border border-border dark:border-neutral-800/80 hover:border-[#FF5A00]/40 rounded-2xl p-6 transition-all duration-300 hover:shadow-xl hover:-translate-y-1 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <div className="w-12 h-12 rounded-xl bg-light-gray dark:bg-white/[0.04] border border-border dark:border-white/[0.08] flex items-center justify-center group-hover:bg-[#FF5A00]/10 group-hover:border-[#FF5A00]/30 transition-colors">
                        <IconComponent className="w-6 h-6 text-[#FF5A00]" />
                      </div>
                      {tool.badge && (
                        <span className="text-[10px] font-bold uppercase tracking-wider text-[#FF5A00] bg-[#FF5A00]/10 border border-[#FF5A00]/20 px-2.5 py-0.5 rounded-full">
                          {tool.badge}
                        </span>
                      )}
                    </div>
                    <h3 className="text-lg font-bold text-charcoal dark:text-white mb-2 group-hover:text-[#FF5A00] transition-colors">
                      {tool.name}
                    </h3>
                    <p className="text-xs text-medium-gray dark:text-neutral-400 leading-relaxed mb-4">{tool.desc}</p>
                  </div>

                  <div className="flex items-center gap-1 text-xs font-bold text-[#FF5A00] group-hover:translate-x-1 transition-transform">
                    <span>Open audio tool</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </div>
                </Link>
              )
            })}
          </div>
        </div>
      </section>
    </div>
  )
}
