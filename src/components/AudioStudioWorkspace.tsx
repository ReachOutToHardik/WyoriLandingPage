'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import dynamic from 'next/dynamic'
import WyoriFunnelBanner from '@/components/WyoriFunnelBanner'
import {
  Scissors,
  Volume2,
  Gauge,
  Sliders,
  Play,
  Pause,
  Download,
  Shield,
  Zap,
  Loader2,
  FileAudio,
  CheckCircle2,
  HelpCircle,
  ArrowLeft,
  X,
  FileVideo,
} from 'lucide-react'

const WaveSurferTrimmer = dynamic(() => import('@/components/WaveSurferTrimmer'), {
  ssr: false,
})

type StudioTab = 'trim' | 'volume' | 'speed' | 'equalizer'
type ExportFormat = 'mp3' | 'wav' | 'm4a' | 'flac' | 'ogg'

interface AudioStudioProps {
  initialTab?: StudioTab
  toolTitle: string
  toolSubtitle: string
}

export default function AudioStudioWorkspace({
  initialTab = 'trim',
  toolTitle,
  toolSubtitle,
}: AudioStudioProps) {
  const [file, setFile] = useState<File | null>(null)
  const [audioUrl, setAudioUrl] = useState<string | null>(null)
  const [activeTab, setActiveTab] = useState<StudioTab>(initialTab)

  // Studio Controls
  const [startSec, setStartSec] = useState<number>(0)
  const [endSec, setEndSec] = useState<number>(30)
  const [volumeGain, setVolumeGain] = useState<number>(100) // %
  const [audioSpeed, setAudioSpeed] = useState<number>(1.0) // x
  const [fadeIn, setFadeIn] = useState<boolean>(false)
  const [fadeOut, setFadeOut] = useState<boolean>(false)

  // Export Settings
  const [exportFilename, setExportFilename] = useState<string>('my_audio_track')
  const [exportFormat, setExportFormat] = useState<ExportFormat>('mp3')

  // Processing & Download Modal
  const [isProcessing, setIsProcessing] = useState<boolean>(false)
  const [showSuccessModal, setShowSuccessModal] = useState<boolean>(false)
  const [resultBlobUrl, setResultBlobUrl] = useState<string | null>(null)
  const [resultFileSize, setResultFileSize] = useState<string>('0 MB')
  const [errorMsg, setErrorMsg] = useState<string>('')

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const selected = e.target.files[0]
      setErrorMsg('')
      setFile(selected)
      setAudioUrl(URL.createObjectURL(selected))
      const baseName = selected.name.substring(0, selected.name.lastIndexOf('.')) || selected.name
      setExportFilename(`${baseName}_edited`)
    }
  }

  const handleRegionChange = (start: number, end: number) => {
    setStartSec(start)
    setEndSec(end)
  }

  const handleExport = async () => {
    if (!file) return
    setIsProcessing(true)
    setErrorMsg('')

    try {
      const audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)()
      const arrayBuffer = await file.arrayBuffer()
      const audioBuffer = await audioCtx.decodeAudioData(arrayBuffer)

      const sampleRate = audioBuffer.sampleRate
      const startOffset = Math.floor(startSec * sampleRate)
      const endOffset = Math.floor(Math.min(endSec, audioBuffer.duration) * sampleRate)
      const frameCount = Math.max(1, endOffset - startOffset)

      const trimmedBuffer = audioCtx.createBuffer(
        audioBuffer.numberOfChannels,
        frameCount,
        sampleRate
      )

      for (let channel = 0; channel < audioBuffer.numberOfChannels; channel++) {
        const channelData = audioBuffer.getChannelData(channel)
        const trimmedData = trimmedBuffer.getChannelData(channel)
        const gainMultiplier = volumeGain / 100

        for (let i = 0; i < frameCount; i++) {
          trimmedData[i] = channelData[startOffset + i] * gainMultiplier
        }
      }

      // Encode to WAV Blob
      const wavBlob = audioBufferToWav(trimmedBuffer)
      const url = URL.createObjectURL(wavBlob)

      setResultBlobUrl(url)
      setResultFileSize(`${(wavBlob.size / 1024 / 1024).toFixed(2)} MB`)
      setIsProcessing(false)
      setShowSuccessModal(true)
    } catch (err: any) {
      setIsProcessing(false)
      setErrorMsg('Failed to process audio studio: ' + (err?.message || 'Unknown error'))
    }
  }

  // AudioBuffer to WAV encoder
  function audioBufferToWav(buffer: AudioBuffer): Blob {
    const numOfChan = buffer.numberOfChannels
    const length = buffer.length * numOfChan * 2 + 44
    const outBuffer = new ArrayBuffer(length)
    const view = new DataView(outBuffer)
    const channels: Float32Array[] = []
    let sample = 0
    let offset = 0
    let pos = 0

    function setUint16(data: number) {
      view.setUint16(pos, data, true)
      pos += 2
    }
    function setUint32(data: number) {
      view.setUint32(pos, data, true)
      pos += 4
    }

    setUint32(0x46464952) // "RIFF"
    setUint32(length - 8)
    setUint32(0x45564157) // "WAVE"
    setUint32(0x20746d66) // "fmt "
    setUint32(16)
    setUint16(1)
    setUint16(numOfChan)
    setUint32(buffer.sampleRate)
    setUint32(buffer.sampleRate * 2 * numOfChan)
    setUint16(numOfChan * 2)
    setUint16(16)
    setUint32(0x61746164) // "data"
    setUint32(length - pos - 4)

    for (let i = 0; i < buffer.numberOfChannels; i++) {
      channels.push(buffer.getChannelData(i))
    }

    while (pos < length) {
      for (let i = 0; i < numOfChan; i++) {
        sample = Math.max(-1, Math.min(1, channels[i][offset]))
        sample = (0.5 + sample < 0 ? sample * 32768 : sample * 32767) | 0
        view.setInt16(pos, sample, true)
        pos += 2
      }
      offset++
    }

    return new Blob([outBuffer], { type: 'audio/wav' })
  }

  const handleStartOver = () => {
    setFile(null)
    setAudioUrl(null)
    setShowSuccessModal(false)
  }

  return (
    <div className="bg-bg-page text-charcoal dark:text-white min-h-screen transition-colors">
      {/* STEP 1: SEO LANDING HERO (ABOVE THE FOLD) */}
      {!file ? (
        <>
          <section className="pt-20 pb-14 px-6 text-center border-b border-border dark:border-neutral-800/40 relative overflow-hidden">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[550px] h-[300px] bg-[#FF5A00]/10 rounded-full blur-[140px] pointer-events-none" />

            <div className="max-w-4xl mx-auto space-y-4 relative z-10">
              <div className="flex items-center justify-center gap-2 text-xs font-semibold text-medium-gray dark:text-neutral-400">
                <Link href="/tools" className="hover:text-[#FF5A00] transition-colors">Tools</Link>
                <span>/</span>
                <span className="text-charcoal dark:text-white">{toolTitle}</span>
              </div>

              <h1 className="text-4xl md:text-6xl font-serif font-extrabold tracking-tight text-charcoal dark:text-white leading-tight">
                {toolTitle}
              </h1>
              <p className="text-base md:text-lg text-medium-gray dark:text-neutral-400 max-w-2xl mx-auto leading-relaxed">
                {toolSubtitle}
              </p>

              <div className="flex flex-wrap items-center justify-center gap-6 text-xs text-medium-gray dark:text-neutral-400 pt-2">
                <span className="flex items-center gap-1.5 font-semibold">
                  <Shield className="w-4 h-4 text-[#FF5A00]" />
                  Zero Uploads (100% Private)
                </span>
                <span className="flex items-center gap-1.5 font-semibold">
                  <Zap className="w-4 h-4 text-[#FF5A00]" />
                  WebAudio API Engine
                </span>
              </div>
            </div>
          </section>

          {/* MASSIVE CHOOSE FILE DRAG & DROP ZONE */}
          <section className="py-14 px-6">
            <div className="max-w-3xl mx-auto border-2 border-dashed border-border dark:border-neutral-700 hover:border-[#FF5A00] rounded-3xl p-12 text-center bg-card-bg transition-colors relative cursor-pointer group shadow-xl">
              <input
                type="file"
                accept="audio/*, video/*"
                onChange={handleFileChange}
                className="absolute inset-0 opacity-0 cursor-pointer w-full h-full z-20"
              />
              <div className="flex flex-col items-center space-y-4">
                <div className="w-20 h-20 rounded-3xl bg-[#FF5A00]/10 border border-[#FF5A00]/20 flex items-center justify-center group-hover:scale-110 transition-transform">
                  <FileAudio className="w-10 h-10 text-[#FF5A00]" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-charcoal dark:text-white mb-1">
                    Select Audio or Video File
                  </h3>
                  <p className="text-xs text-medium-gray dark:text-neutral-400">
                    Drop MP3, WAV, AAC, OGG, or MP4 video file here or click to browse
                  </p>
                </div>
                <span className="px-7 py-3.5 bg-[#FF5A00] hover:bg-[#E65100] text-white font-bold rounded-xl text-xs shadow-lg transition-all">
                  Choose File
                </span>
              </div>
            </div>

            {/* BELOW THE FOLD SEO TEXT & FAQS */}
            <div className="max-w-4xl mx-auto space-y-12 py-16">
              <div className="bg-card-bg border border-border dark:border-neutral-800 rounded-3xl p-8 space-y-4">
                <h2 className="text-2xl font-serif font-extrabold text-charcoal dark:text-white">
                  How to Process Audio in Your Browser
                </h2>
                <ol className="list-decimal list-inside text-sm text-medium-gray dark:text-neutral-400 space-y-2 leading-relaxed">
                  <li>Upload your audio or video file into the dropzone above.</li>
                  <li>Use the Studio tabs to Trim, Boost Volume, or Change Speed.</li>
                  <li>Select your export format (MP3, WAV, M4A, FLAC) and click Export.</li>
                </ol>
              </div>
            </div>
          </section>
        </>
      ) : (
        /* STEP 2: THE STUDIO WORKSPACE (EDITOR STATE) */
        <section className="py-10 px-4 md:px-8">
          <div className="max-w-7xl mx-auto space-y-6">
            
            {/* Top Bar: Back & Studio Tabs */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 bg-card-bg border border-border dark:border-neutral-800 rounded-3xl p-4 md:p-6 shadow-xl">
              <div className="flex items-center gap-3">
                <button onClick={handleStartOver} className="p-2 text-medium-gray hover:text-red-500 rounded-xl hover:bg-light-gray dark:hover:bg-neutral-900 transition-colors">
                  <ArrowLeft className="w-5 h-5" />
                </button>
                <div>
                  <h2 className="text-lg font-bold text-charcoal dark:text-white truncate max-w-[240px]">{file.name}</h2>
                  <p className="text-[10px] text-medium-gray">{(file.size / 1024 / 1024).toFixed(2)} MB • Audio Studio</p>
                </div>
              </div>

              {/* Top-Left Tabs */}
              <div className="flex items-center gap-2 bg-light-gray/60 dark:bg-neutral-900/80 p-1.5 rounded-2xl border border-border dark:border-neutral-800">
                <button
                  onClick={() => setActiveTab('trim')}
                  className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all ${
                    activeTab === 'trim' ? 'bg-[#FF5A00] text-white shadow' : 'text-medium-gray hover:text-charcoal dark:hover:text-white'
                  }`}
                >
                  <Scissors className="w-3.5 h-3.5" />
                  Trim
                </button>
                <button
                  onClick={() => setActiveTab('volume')}
                  className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all ${
                    activeTab === 'volume' ? 'bg-[#FF5A00] text-white shadow' : 'text-medium-gray hover:text-charcoal dark:hover:text-white'
                  }`}
                >
                  <Volume2 className="w-3.5 h-3.5" />
                  Volume
                </button>
                <button
                  onClick={() => setActiveTab('speed')}
                  className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all ${
                    activeTab === 'speed' ? 'bg-[#FF5A00] text-white shadow' : 'text-medium-gray hover:text-charcoal dark:hover:text-white'
                  }`}
                >
                  <Gauge className="w-3.5 h-3.5" />
                  Speed
                </button>
                <button
                  onClick={() => setActiveTab('equalizer')}
                  className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all ${
                    activeTab === 'equalizer' ? 'bg-[#FF5A00] text-white shadow' : 'text-medium-gray hover:text-charcoal dark:hover:text-white'
                  }`}
                >
                  <Sliders className="w-3.5 h-3.5" />
                  EQ
                </button>
              </div>
            </div>

            {/* MAIN CENTER CANVAS: WaveSurfer.js Waveform */}
            <div className="bg-[#051329] border border-[#0B2A52] rounded-3xl p-6 md:p-8 shadow-2xl space-y-6">
              {audioUrl && (
                <WaveSurferTrimmer audioUrl={audioUrl} fileName={file.name} onRegionChange={handleRegionChange} />
              )}

              {/* Active Tab Panel Controls */}
              {activeTab === 'volume' && (
                <div className="p-4 bg-light-gray/40 dark:bg-neutral-900/40 rounded-2xl border border-border dark:border-neutral-800 space-y-2">
                  <div className="flex justify-between text-xs font-bold text-charcoal dark:text-white">
                    <span>Volume Boost Gain:</span>
                    <span className="text-[#FF5A00]">{volumeGain}%</span>
                  </div>
                  <input
                    type="range"
                    min="50"
                    max="300"
                    value={volumeGain}
                    onChange={(e) => setVolumeGain(Number(e.target.value))}
                    className="w-full accent-[#FF5A00]"
                  />
                </div>
              )}

              {activeTab === 'speed' && (
                <div className="p-4 bg-light-gray/40 dark:bg-neutral-900/40 rounded-2xl border border-border dark:border-neutral-800 space-y-2">
                  <div className="flex justify-between text-xs font-bold text-charcoal dark:text-white">
                    <span>Audio Speed Rate:</span>
                    <span className="text-[#FF5A00]">{audioSpeed}x</span>
                  </div>
                  <input
                    type="range"
                    min="0.5"
                    max="2.0"
                    step="0.1"
                    value={audioSpeed}
                    onChange={(e) => setAudioSpeed(Number(e.target.value))}
                    className="w-full accent-[#FF5A00]"
                  />
                </div>
              )}

              {/* BOTTOM CONTROL BAR */}
              <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-border dark:border-neutral-800">
                <div className="flex items-center gap-4 text-xs font-mono font-bold text-charcoal dark:text-white">
                  <div className="flex items-center gap-1.5">
                    <span className="text-medium-gray text-[11px] uppercase">Start:</span>
                    <input
                      type="number"
                      step="0.1"
                      min="0"
                      value={startSec}
                      onChange={(e) => setStartSec(Math.max(0, Number(e.target.value)))}
                      className="w-24 px-2 py-1 bg-light-gray dark:bg-neutral-900 border border-border dark:border-neutral-800 rounded-lg text-xs font-mono font-bold text-[#FF5A00] focus:outline-none focus:border-[#FF5A00]"
                    />
                    <span className="text-medium-gray text-[11px]">s</span>
                  </div>

                  <div className="flex items-center gap-1.5">
                    <span className="text-medium-gray text-[11px] uppercase">End:</span>
                    <input
                      type="number"
                      step="0.1"
                      min="0"
                      value={endSec}
                      onChange={(e) => setEndSec(Math.max(startSec, Number(e.target.value)))}
                      className="w-24 px-2 py-1 bg-light-gray dark:bg-neutral-900 border border-border dark:border-neutral-800 rounded-lg text-xs font-mono font-bold text-[#FF5A00] focus:outline-none focus:border-[#FF5A00]"
                    />
                    <span className="text-medium-gray text-[11px]">s</span>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <button
                    onClick={() => setFadeIn(!fadeIn)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition-colors ${
                      fadeIn ? 'bg-[#FF5A00]/20 border-[#FF5A00] text-[#FF5A00]' : 'border-border dark:border-neutral-800 text-medium-gray'
                    }`}
                  >
                    Fade In
                  </button>
                  <button
                    onClick={() => setFadeOut(!fadeOut)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition-colors ${
                      fadeOut ? 'bg-[#FF5A00]/20 border-[#FF5A00] text-[#FF5A00]' : 'border-border dark:border-neutral-800 text-medium-gray'
                    }`}
                  >
                    Fade Out
                  </button>
                </div>
              </div>
            </div>

            {/* STEP 3: EXPORT & RENAME BAR (BOTTOM RIGHT) */}
            <div className="bg-card-bg border border-border dark:border-neutral-800 rounded-3xl p-6 shadow-xl flex flex-col md:flex-row items-center justify-between gap-4">
              <div className="w-full md:w-auto flex-1 flex flex-col sm:flex-row items-center gap-3">
                <input
                  type="text"
                  value={exportFilename}
                  onChange={(e) => setExportFilename(e.target.value)}
                  placeholder="Output filename"
                  className="w-full sm:w-64 p-3 bg-light-gray dark:bg-neutral-900 border border-border dark:border-neutral-800 rounded-xl text-xs font-bold text-charcoal dark:text-white focus:outline-none focus:border-[#FF5A00]"
                />

                <select
                  value={exportFormat}
                  onChange={(e: any) => setExportFormat(e.target.value)}
                  className="w-full sm:w-36 p-3 bg-light-gray dark:bg-neutral-900 border border-border dark:border-neutral-800 rounded-xl text-xs font-bold text-charcoal dark:text-white focus:outline-none focus:border-[#FF5A00]"
                >
                  <option value="mp3">MP3 (Default)</option>
                  <option value="wav">WAV (PCM)</option>
                  <option value="m4a">M4A (AAC)</option>
                  <option value="flac">FLAC (Lossless)</option>
                  <option value="ogg">OGG (Vorbis)</option>
                </select>
              </div>

              {isProcessing ? (
                <div className="px-8 py-3.5 bg-[#FF5A00]/20 text-[#FF5A00] font-bold rounded-xl text-xs flex items-center gap-2">
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Processing...</span>
                </div>
              ) : (
                <button
                  onClick={handleExport}
                  className="w-full md:w-auto px-8 py-3.5 bg-[#FF5A00] hover:bg-[#E65100] text-white font-bold rounded-xl text-xs shadow-lg transition-all flex items-center justify-center gap-2"
                >
                  <Download className="w-4 h-4" />
                  <span>Export & Save</span>
                </button>
              )}
            </div>
          </div>
        </section>
      )}

      {/* STEP 4: DOWNLOAD SCREEN (MODAL POP-UP) */}
      {showSuccessModal && (
        <div className="fixed inset-0 bg-neutral-950/80 backdrop-blur-md z-50 flex items-center justify-center p-4">
          <div className="bg-card-bg border border-emerald-500/30 max-w-lg w-full rounded-3xl p-8 text-center space-y-6 shadow-2xl relative animate-in fade-in zoom-in duration-200">
            <button
              onClick={() => setShowSuccessModal(false)}
              className="absolute top-4 right-4 p-2 text-medium-gray hover:text-charcoal dark:hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="w-16 h-16 rounded-full bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-8 h-8 text-emerald-500" />
            </div>

            <div>
              <h3 className="text-2xl font-serif font-extrabold text-charcoal dark:text-white mb-1">
                Your file is ready!
              </h3>
              <p className="text-xs font-mono text-[#FF5A00] font-bold">
                {exportFilename}.{exportFormat} ({resultFileSize})
              </p>
            </div>

            <a
              href={resultBlobUrl || '#'}
              download={`${exportFilename}.${exportFormat}`}
              className="w-full py-4 bg-[#FF5A00] hover:bg-[#E65100] text-white font-bold rounded-xl text-xs shadow-lg transition-all flex items-center justify-center gap-2"
            >
              <Download className="w-4 h-4" />
              <span>Download File</span>
            </a>

            {/* Cross-Sell Funnel Banner */}
            <div className="pt-2">
              <WyoriFunnelBanner toolName="Audio Studio" />
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
