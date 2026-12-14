'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import dynamic from 'next/dynamic'
import WyoriFunnelBanner from '@/components/WyoriFunnelBanner'
import { downloadUint8Array } from '@/lib/pdf-utils'
import { protectPdf, preloadQpdf } from '@/lib/qpdf'
import {
  Lock,
  ArrowRight,
  CheckCircle2,
  Loader2,
  Download,
  Eye,
  EyeOff,
  Shield,
  Zap,
  ArrowLeft,
} from 'lucide-react'

const PDFViewerPreview = dynamic(() => import('@/components/PDFViewerPreview'), {
  ssr: false,
})

type Step = 'upload' | 'editor' | 'loading' | 'download'

export default function ProtectPdfPage() {
  const [step, setStep] = useState<Step>('upload')
  const [file, setFile] = useState<File | null>(null)
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [isLockedPreview, setIsLockedPreview] = useState(false)
  const [protectedBytes, setProtectedBytes] = useState<Uint8Array | null>(null)
  const [errorMsg, setErrorMsg] = useState('')

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const selected = e.target.files[0]
      setFile(selected)
      setStep('editor')
      preloadQpdf()
    }
  }

  const handleLockPdf = async () => {
    if (!file) return
    if (!password || password.length < 3) {
      setErrorMsg('Please enter a password with at least 3 characters.')
      return
    }
    if (password !== confirmPassword) {
      setErrorMsg('Passwords do not match!')
      return
    }

    setIsLockedPreview(true)
    setErrorMsg('')
    setStep('loading')

    try {
      const bytes = await protectPdf(new Uint8Array(await file.arrayBuffer()), password)
      setProtectedBytes(bytes)
      setStep('download')
    } catch (err: any) {
      setStep('editor')
      setIsLockedPreview(false)
      setErrorMsg(err?.message || 'Could not protect this PDF.')
    }
  }

  const handleDownload = () => {
    if (protectedBytes && file) {
      downloadUint8Array(protectedBytes, `protected_${file.name}`)
    }
  }

  const handleStartOver = () => {
    setFile(null)
    setPassword('')
    setConfirmPassword('')
    setIsLockedPreview(false)
    setProtectedBytes(null)
    setStep('upload')
  }

  return (
    <div className="bg-bg-page text-charcoal dark:text-white min-h-screen transition-colors">
      <section className="pt-16 pb-6 px-6 border-b border-border dark:border-neutral-800/40 bg-light-gray/20 dark:bg-neutral-950/40">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2 text-xs font-semibold text-medium-gray dark:text-neutral-400">
            <Link href="/tools" className="hover:text-[#FF5A00] transition-colors">Tools</Link>
            <span>/</span>
            <span className="text-charcoal dark:text-white font-semibold">Protect PDF</span>
          </div>
          <div className="flex items-center gap-2 text-xs font-semibold text-medium-gray">
            <span className={`px-2.5 py-1 rounded-full text-[10px] uppercase font-bold ${step === 'upload' ? 'bg-[#FF5A00] text-white' : 'bg-card-bg border border-border'}`}>1. Upload</span>
            <span>&rarr;</span>
            <span className={`px-2.5 py-1 rounded-full text-[10px] uppercase font-bold ${step === 'editor' ? 'bg-[#FF5A00] text-white' : 'bg-card-bg border border-border'}`}>2. Encryption Studio</span>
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
                Protect PDF with Password
              </h1>
              <p className="text-sm md:text-base text-medium-gray dark:text-neutral-400">
                Lock a PDF with a password using AES-256 encryption. Runs in your browser, so the file is never uploaded.
              </p>
              <p className="text-sm text-medium-gray">
                New to this? Read the guide:{' '}
                <Link href="/blog/how-to-password-protect-a-pdf" className="font-semibold text-[#FF5A00] hover:underline">
                  How to password protect a PDF →
                </Link>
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
                  <Lock className="w-10 h-10 text-[#FF5A00]" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-charcoal dark:text-white mb-1">
                    Select a single PDF file to protect
                  </h3>
                  <p className="text-xs text-medium-gray dark:text-neutral-400">
                    Drop PDF here or click to browse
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
                PDF Encryption Studio
              </h2>
              <button onClick={handleStartOver} className="text-xs text-medium-gray hover:text-red-500 font-semibold flex items-center gap-1">
                <ArrowLeft className="w-3.5 h-3.5" /> Start Over
              </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              {/* Left Column: Password Inputs */}
              <div className="lg:col-span-5 space-y-4">
                <div className="bg-card-bg border border-border dark:border-neutral-800 rounded-3xl p-6 shadow-xl space-y-6">
                  <div className="border-b border-border dark:border-neutral-800 pb-4">
                    <h3 className="font-bold text-sm text-charcoal dark:text-white">Set Encryption Password</h3>
                    <p className="text-[11px] text-medium-gray">File: {file.name}</p>
                  </div>

                  <div className="space-y-4">
                    <div className="space-y-1 relative">
                      <label className="text-xs font-bold text-medium-gray block">Enter Password:</label>
                      <div className="relative">
                        <input
                          type={showPassword ? 'text' : 'password'}
                          value={password}
                          onChange={(e) => setPassword(e.target.value)}
                          placeholder="Choose password"
                          className="w-full p-3.5 bg-light-gray dark:bg-neutral-900 border border-border dark:border-neutral-800 rounded-xl text-sm text-charcoal dark:text-white focus:outline-none focus:border-[#FF5A00] pr-10"
                        />
                        <button
                          type="button"
                          onClick={() => setShowPassword(!showPassword)}
                          className="absolute right-3 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-charcoal dark:hover:text-white"
                        >
                          {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                        </button>
                      </div>
                    </div>

                    <div className="space-y-1">
                      <label className="text-xs font-bold text-medium-gray block">Confirm Password:</label>
                      <input
                        type={showPassword ? 'text' : 'password'}
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        placeholder="Confirm password"
                        className="w-full p-3.5 bg-light-gray dark:bg-neutral-900 border border-border dark:border-neutral-800 rounded-xl text-sm text-charcoal dark:text-white focus:outline-none focus:border-[#FF5A00]"
                      />
                    </div>
                  </div>

                  {errorMsg && (
                    <div className="p-3.5 bg-red-500/10 border border-red-500/30 text-red-500 text-xs font-semibold rounded-xl text-center">
                      {errorMsg}
                    </div>
                  )}

                  <button
                    onClick={handleLockPdf}
                    className="w-full py-4 px-6 bg-[#FF5A00] hover:bg-[#E65100] text-white font-bold rounded-2xl text-xs transition-all flex items-center justify-center gap-2 shadow-lg"
                  >
                    <Lock className="w-4 h-4" />
                    <span>Lock PDF Document</span>
                  </button>
                </div>
              </div>

              {/* Right Column: Dynamic Blurred Locked Canvas Preview */}
              <div className="lg:col-span-7 space-y-4">
                <div className="flex items-center justify-between px-2">
                  <h3 className="text-sm font-bold text-charcoal dark:text-white flex items-center gap-2">
                    <Eye className="w-4 h-4 text-[#FF5A00]" />
                    Document Encryption Preview
                  </h3>
                  {isLockedPreview && (
                    <span className="text-xs text-red-500 font-bold uppercase tracking-wider bg-red-500/10 px-2.5 py-0.5 rounded-full border border-red-500/20">
                      Locked & Encrypted
                    </span>
                  )}
                </div>

                <div className="relative">
                  <PDFViewerPreview file={file} />
                  {isLockedPreview && (
                    <div className="absolute inset-0 bg-neutral-950/80 backdrop-blur-md rounded-2xl flex flex-col items-center justify-center space-y-3 z-30">
                      <div className="w-16 h-16 rounded-2xl bg-red-500/20 border border-red-500/30 flex items-center justify-center animate-bounce">
                        <Lock className="w-8 h-8 text-red-500" />
                      </div>
                      <p className="text-sm font-bold text-white">Document Locked & Encrypted</p>
                      <p className="text-xs text-neutral-400">AES-256 encryption applied</p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}

        {step === 'loading' && (
          <div className="max-w-2xl mx-auto py-20 bg-card-bg border border-border dark:border-neutral-800 rounded-3xl p-12 text-center space-y-6 shadow-2xl">
            <div className="w-20 h-20 rounded-full bg-[#FF5A00]/10 border border-[#FF5A00]/20 flex items-center justify-center mx-auto animate-spin">
              <Lock className="w-10 h-10 text-[#FF5A00]" />
            </div>
            <h2 className="text-2xl font-serif font-extrabold text-charcoal dark:text-white">
              Encrypting your document...
            </h2>
          </div>
        )}

        {step === 'download' && (
          <div className="max-w-2xl mx-auto py-16 bg-card-bg border border-emerald-500/30 rounded-3xl p-10 md:p-14 text-center space-y-8 shadow-2xl">
            <div className="w-20 h-20 rounded-full bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-10 h-10 text-emerald-500" />
            </div>

            <h2 className="text-3xl font-serif font-extrabold text-charcoal dark:text-white">
              PDF Document Secured!
            </h2>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <button
                onClick={handleDownload}
                className="w-full sm:w-auto px-8 py-4 bg-[#FF5A00] hover:bg-[#E65100] text-white font-bold rounded-2xl text-sm transition-all flex items-center justify-center gap-2 shadow-lg"
              >
                <Download className="w-5 h-5" />
                <span>Download Protected PDF</span>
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
          <WyoriFunnelBanner toolName="Protect PDF" />
        </div>
      </div>
    </div>
  )
}
