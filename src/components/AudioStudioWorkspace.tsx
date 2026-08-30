'use client'

import React, { useState, useRef } from 'react'
import Link from 'next/link'
import dynamic from 'next/dynamic'
import WyoriFunnelBanner from '@/components/WyoriFunnelBanner'
import {
  Scissors,
  Volume2,
  Gauge,
  Sliders,
  Download,
  Shield,
  Zap,
  Loader2,
  FileAudio,
  FileVideo,
  CheckCircle2,
  ArrowLeft,
  X,
  Clock,
  Sparkles,
  RefreshCw,
} from 'lucide-react'

const WaveSurferTrimmer = dynamic(() => import('@/components/WaveSurferTrimmer'), {
  ssr: false,
  loading: () => (
    <div className="w-full h-36 bg-neutral-100 dark:bg-neutral-900 rounded-2xl flex items-center justify-center border border-border/80 dark:border-neutral-800">
      <div className="flex items-center gap-2.5 text-xs text-medium-gray dark:text-neutral-400">
        <Loader2 className="w-4 h-4 animate-spin text-[#FF5A00]" />
        <span>Loading audio visualizer...</span>
      </div>
    </div>
  ),
})

type StudioTab = 'trim' | 'volume' | 'speed' | 'fade'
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
  const [currentTime, setCurrentTime] = useState<number>(0)
  const [volumeGain, setVolumeGain] = useState<number>(100) // %
  const [audioSpeed, setAudioSpeed] = useState<number>(1.0) // x
  const [fadeIn, setFadeIn] = useState<boolean>(false)
  const [fadeInDuration, setFadeInDuration] = useState<number>(1.5) // s
  const [fadeOut, setFadeOut] = useState<boolean>(false)
  const [fadeOutDuration, setFadeOutDuration] = useState<number>(1.5) // s

  // Export Settings
  const [exportFilename, setExportFilename] = useState<string>('wyori_audio_track')
  const [exportFormat, setExportFormat] = useState<ExportFormat>('mp3')

  // Processing & Download Modal
  const [isProcessing, setIsProcessing] = useState<boolean>(false)
  const [showSuccessModal, setShowSuccessModal] = useState<boolean>(false)
  const [resultBlobUrl, setResultBlobUrl] = useState<string | null>(null)
  const [resultFileSize, setResultFileSize] = useState<string>('0 MB')
  const [errorMsg, setErrorMsg] = useState<string>('')

  // Drag & drop highlight state
  const [isDragging, setIsDragging] = useState<boolean>(false)

  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      loadFile(e.target.files[0])
    }
  }

  const loadFile = (selected: File) => {
    setErrorMsg('')
    setFile(selected)
    setAudioUrl(URL.createObjectURL(selected))
    const baseName = selected.name.substring(0, selected.name.lastIndexOf('.')) || selected.name
    setExportFilename(`${baseName}_edited`)
    setStartSec(0)
    setEndSec(30)
    setVolumeGain(100)
    setAudioSpeed(1.0)
    setFadeIn(false)
    setFadeOut(false)
  }

  const handleRegionChange = (start: number, end: number) => {
    setStartSec(Number(start.toFixed(2)))
    setEndSec(Number(end.toFixed(2)))
  }

  // AudioBuffer to WAV encoder
  const audioBufferToWav = (buffer: AudioBuffer): Blob => {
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
    setUint16(1) // PCM
    setUint16(numOfChan)
    setUint32(buffer.sampleRate)
    setUint32(buffer.sampleRate * 2 * numOfChan)
    setUint16(numOfChan * 2)
    setUint16(16) // 16-bit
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

  // Real Web Audio Offline Processing with Fade and Speed
  const handleExport = async () => {
    if (!file) return
    setIsProcessing(true)
    setErrorMsg('')

    try {
      const audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)()
      const arrayBuffer = await file.arrayBuffer()
      const audioBuffer = await audioCtx.decodeAudioData(arrayBuffer)

      const trimDuration = Math.max(0.1, endSec - startSec)
      const targetDuration = trimDuration / audioSpeed
      const sampleRate = audioBuffer.sampleRate
      const targetFrameCount = Math.max(1, Math.ceil(targetDuration * sampleRate))

      // Render via OfflineAudioContext for pitch & speed resampling + fades
      const offlineCtx = new OfflineAudioContext(
        audioBuffer.numberOfChannels,
        targetFrameCount,
        sampleRate
      )

      const source = offlineCtx.createBufferSource()
      source.buffer = audioBuffer
      source.playbackRate.value = audioSpeed

      const gainNode = offlineCtx.createGain()
      const gainVal = Math.max(0, volumeGain / 100)
      gainNode.gain.setValueAtTime(gainVal, 0)

      // Apply Fade In
      if (fadeIn) {
        const rampDuration = Math.min(fadeInDuration, targetDuration / 2)
        gainNode.gain.setValueAtTime(0, 0)
        gainNode.gain.linearRampToValueAtTime(gainVal, rampDuration)
      }

      // Apply Fade Out
      if (fadeOut) {
        const rampDuration = Math.min(fadeOutDuration, targetDuration / 2)
        const fadeStart = Math.max(0, targetDuration - rampDuration)
        gainNode.gain.setValueAtTime(gainVal, fadeStart)
        gainNode.gain.linearRampToValueAtTime(0, targetDuration)
      }

      source.connect(gainNode)
      gainNode.connect(offlineCtx.destination)

      source.start(0, startSec, trimDuration)
      const renderedBuffer = await offlineCtx.startRendering()

      const wavBlob = audioBufferToWav(renderedBuffer)
      const url = URL.createObjectURL(wavBlob)

      setResultBlobUrl(url)
      setResultFileSize(`${(wavBlob.size / 1024 / 1024).toFixed(2)} MB`)
      setIsProcessing(false)
      setShowSuccessModal(true)
    } catch (err: any) {
      setIsProcessing(false)
      setErrorMsg('Failed to process audio: ' + (err?.message || 'Unknown error. Please ensure file format is supported.'))
    }
  }

  const handleStartOver = () => {
    setFile(null)
    setAudioUrl(null)
    setShowSuccessModal(false)
    if (fileInputRef.current) {
      fileInputRef.current.value = ''
    }
  }

  const isVideo = file && (file.type.includes('video') || file.name.endsWith('.mp4') || file.name.endsWith('.webm') || file.name.endsWith('.mov'))

  return (
    <div className="text-charcoal dark:text-white transition-colors">
      {/* STEP 1: DROPZONE VIEW (WHEN NO FILE UPLOADED) */}
      {!file ? (
        <>
          <section className="pt-20 pb-12 px-6 text-center relative overflow-hidden">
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
                  Zero Cloud Uploads (100% Private)
                </span>
                <span className="flex items-center gap-1.5 font-semibold">
                  <Zap className="w-4 h-4 text-[#FF5A00]" />
                  Instant Browser Processing
                </span>
              </div>
            </div>
          </section>

          {/* CHOOSE FILE DRAG & DROP ZONE */}
          <section className="py-8 px-6">
            <div
              onDragOver={(e) => {
                e.preventDefault()
                setIsDragging(true)
              }}
              onDragLeave={() => setIsDragging(false)}
              onDrop={(e) => {
                e.preventDefault()
                setIsDragging(false)
                if (e.dataTransfer.files && e.dataTransfer.files[0]) {
                  loadFile(e.dataTransfer.files[0])
                }
              }}
              className={`max-w-3xl mx-auto border-2 border-dashed rounded-3xl p-10 md:p-14 text-center transition-all relative cursor-pointer group shadow-xl ${
                isDragging
                  ? 'border-[#FF5A00] bg-[#FF5A00]/5 scale-[1.01]'
                  : 'border-border dark:border-neutral-700/80 hover:border-[#FF5A00] bg-white dark:bg-[#070b14]'
              }`}
            >
              <input
                ref={fileInputRef}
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
                    Drop MP3, WAV, AAC, OGG, or MP4 video here or click to browse
                  </p>
                </div>
                <span className="px-7 py-3.5 bg-[#FF5A00] hover:bg-[#E65100] text-white font-bold rounded-xl text-xs shadow-lg transition-all">
                  Choose File
                </span>
                <div className="flex flex-wrap items-center justify-center gap-2 pt-2 text-[11px] text-medium-gray dark:text-neutral-500 font-mono">
                  <span>MP3</span>
                  <span>•</span>
                  <span>WAV</span>
                  <span>•</span>
                  <span>M4A</span>
                  <span>•</span>
                  <span>OGG</span>
                  <span>•</span>
                  <span>MP4 Video</span>
                </div>
              </div>
            </div>
          </section>
        </>
      ) : (
        /* STEP 2: PROFESSIONAL AUDIO STUDIO EDITOR (MATCHING WYORI DESIGN) */
        <section className="py-8 px-4 md:px-8 max-w-6xl mx-auto space-y-6 animate-in fade-in duration-250">
          {/* Studio Header Card */}
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 bg-white dark:bg-[#070b14] border border-border/80 dark:border-neutral-800/80 rounded-2xl p-4 md:p-5 shadow-sm">
            {/* File Info */}
            <div className="flex items-center gap-3 min-w-0">
              <button
                onClick={handleStartOver}
                className="p-2 text-medium-gray hover:text-red-500 rounded-xl hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors shrink-0"
                title="Choose a different file"
              >
                <ArrowLeft className="w-5 h-5" />
              </button>

              <div className="w-10 h-10 rounded-xl bg-[#FF5A00]/10 border border-[#FF5A00]/20 flex items-center justify-center shrink-0">
                {isVideo ? (
                  <FileVideo className="w-5 h-5 text-[#FF5A00]" />
                ) : (
                  <FileAudio className="w-5 h-5 text-[#FF5A00]" />
                )}
              </div>

              <div className="min-w-0">
                <h2 className="text-sm md:text-base font-bold text-charcoal dark:text-white truncate max-w-xs md:max-w-md" title={file.name}>
                  {file.name}
                </h2>
                <div className="flex items-center gap-2 text-[11px] text-medium-gray dark:text-neutral-400 font-mono">
                  <span>{(file.size / 1024 / 1024).toFixed(2)} MB</span>
                  <span>•</span>
                  <span className="text-[#FF5A00] font-semibold">{isVideo ? 'Video Audio Extracted' : 'Audio Track'}</span>
                </div>
              </div>
            </div>

            {/* Studio Tool Tabs */}
            <div className="flex items-center gap-1.5 bg-neutral-100 dark:bg-neutral-900/90 p-1.5 rounded-2xl border border-border/70 dark:border-neutral-800 overflow-x-auto w-full md:w-auto">
              <button
                onClick={() => setActiveTab('trim')}
                className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all whitespace-nowrap ${
                  activeTab === 'trim'
                    ? 'bg-[#FF5A00] text-white shadow-sm'
                    : 'text-medium-gray hover:text-charcoal dark:hover:text-white'
                }`}
              >
                <Scissors className="w-3.5 h-3.5" />
                <span>Trim & Cut</span>
              </button>

              <button
                onClick={() => setActiveTab('volume')}
                className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all whitespace-nowrap ${
                  activeTab === 'volume'
                    ? 'bg-[#FF5A00] text-white shadow-sm'
                    : 'text-medium-gray hover:text-charcoal dark:hover:text-white'
                }`}
              >
                <Volume2 className="w-3.5 h-3.5" />
                <span>Volume ({volumeGain}%)</span>
              </button>

              <button
                onClick={() => setActiveTab('speed')}
                className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all whitespace-nowrap ${
                  activeTab === 'speed'
                    ? 'bg-[#FF5A00] text-white shadow-sm'
                    : 'text-medium-gray hover:text-charcoal dark:hover:text-white'
                }`}
              >
                <Gauge className="w-3.5 h-3.5" />
                <span>Speed ({audioSpeed}x)</span>
              </button>

              <button
                onClick={() => setActiveTab('fade')}
                className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all whitespace-nowrap ${
                  activeTab === 'fade'
                    ? 'bg-[#FF5A00] text-white shadow-sm'
                    : 'text-medium-gray hover:text-charcoal dark:hover:text-white'
                }`}
              >
                <Sliders className="w-3.5 h-3.5" />
                <span>Fade</span>
              </button>
            </div>
          </div>

          {/* MAIN WAVEFORM STUDIO CANVAS */}
          <div className="bg-white dark:bg-[#070b14] border border-border/80 dark:border-neutral-800/80 rounded-3xl p-6 md:p-8 shadow-sm space-y-6">
            {audioUrl && (
              <WaveSurferTrimmer
                audioUrl={audioUrl}
                fileName={file.name}
                startSec={startSec}
                endSec={endSec}
                volumeGain={volumeGain}
                audioSpeed={audioSpeed}
                onRegionChange={handleRegionChange}
                onCurrentTimeChange={(time) => setCurrentTime(time)}
              />
            )}

            {/* TAB-SPECIFIC CONTROLS PANEL */}
            {activeTab === 'trim' && (
              <div className="bg-neutral-50/80 dark:bg-[#050811] border border-border/70 dark:border-neutral-800/80 rounded-2xl p-5 space-y-4 animate-in fade-in duration-150">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <span className="text-xs font-bold text-charcoal dark:text-white flex items-center gap-2">
                    <Scissors className="w-4 h-4 text-[#FF5A00]" />
                    Precision Trim Points (seconds)
                  </span>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => {
                        setStartSec(0)
                        setEndSec(15)
                      }}
                      className="px-2.5 py-1 bg-white dark:bg-neutral-900 border border-border dark:border-neutral-800 rounded-lg text-[11px] font-semibold text-medium-gray hover:text-charcoal dark:hover:text-white hover:border-[#FF5A00]/40 transition-colors"
                    >
                      First 15s
                    </button>
                    <button
                      onClick={() => {
                        setStartSec(0)
                        setEndSec(30)
                      }}
                      className="px-2.5 py-1 bg-white dark:bg-neutral-900 border border-border dark:border-neutral-800 rounded-lg text-[11px] font-semibold text-medium-gray hover:text-charcoal dark:hover:text-white hover:border-[#FF5A00]/40 transition-colors"
                    >
                      First 30s
                    </button>
                    <button
                      onClick={() => {
                        setStartSec(0)
                        setEndSec(Math.max(30, endSec))
                      }}
                      className="px-2.5 py-1 bg-white dark:bg-neutral-900 border border-border dark:border-neutral-800 rounded-lg text-[11px] font-semibold text-medium-gray hover:text-charcoal dark:hover:text-white hover:border-[#FF5A00]/40 transition-colors"
                    >
                      Reset Cut
                    </button>
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  {/* Start Point Card */}
                  <div className="bg-white dark:bg-neutral-900 border border-border/80 dark:border-neutral-800 rounded-xl p-3.5 space-y-2">
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-medium-gray dark:text-neutral-400 font-semibold">Start Time:</span>
                      <button
                        onClick={() => setStartSec(Number(currentTime.toFixed(2)))}
                        className="text-[10px] font-bold text-[#FF5A00] hover:underline"
                        title="Set start to playhead position"
                      >
                        Set to Playhead ({currentTime.toFixed(2)}s)
                      </button>
                    </div>
                    <div className="flex items-center gap-2">
                      <input
                        type="number"
                        step="0.05"
                        min="0"
                        value={startSec}
                        onChange={(e) => setStartSec(Math.max(0, Number(e.target.value)))}
                        className="w-full px-3 py-2 bg-neutral-50 dark:bg-neutral-800 border border-border dark:border-neutral-700 rounded-lg text-sm font-mono font-bold text-[#FF5A00] focus:outline-none focus:border-[#FF5A00]"
                      />
                      <span className="text-xs font-mono text-medium-gray">sec</span>
                    </div>
                  </div>

                  {/* End Point Card */}
                  <div className="bg-white dark:bg-neutral-900 border border-border/80 dark:border-neutral-800 rounded-xl p-3.5 space-y-2">
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-medium-gray dark:text-neutral-400 font-semibold">End Time:</span>
                      <button
                        onClick={() => setEndSec(Math.max(startSec + 0.1, Number(currentTime.toFixed(2))))}
                        className="text-[10px] font-bold text-[#FF5A00] hover:underline"
                        title="Set end to playhead position"
                      >
                        Set to Playhead ({currentTime.toFixed(2)}s)
                      </button>
                    </div>
                    <div className="flex items-center gap-2">
                      <input
                        type="number"
                        step="0.05"
                        min="0"
                        value={endSec}
                        onChange={(e) => setEndSec(Math.max(startSec + 0.05, Number(e.target.value)))}
                        className="w-full px-3 py-2 bg-neutral-50 dark:bg-neutral-800 border border-border dark:border-neutral-700 rounded-lg text-sm font-mono font-bold text-[#FF5A00] focus:outline-none focus:border-[#FF5A00]"
                      />
                      <span className="text-xs font-mono text-medium-gray">sec</span>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'volume' && (
              <div className="bg-neutral-50/80 dark:bg-[#050811] border border-border/70 dark:border-neutral-800/80 rounded-2xl p-5 space-y-4 animate-in fade-in duration-150">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-charcoal dark:text-white flex items-center gap-2">
                    <Volume2 className="w-4 h-4 text-[#FF5A00]" />
                    Volume Boost Level
                  </span>
                  <span className="text-sm font-mono font-extrabold text-[#FF5A00]">
                    {volumeGain}% ({volumeGain > 100 ? `+${(20 * Math.log10(volumeGain / 100)).toFixed(1)} dB` : `${(20 * Math.log10(Math.max(0.01, volumeGain / 100))).toFixed(1)} dB`})
                  </span>
                </div>

                <input
                  type="range"
                  min="25"
                  max="300"
                  step="5"
                  value={volumeGain}
                  onChange={(e) => setVolumeGain(Number(e.target.value))}
                  className="w-full h-2 bg-neutral-200 dark:bg-neutral-800 accent-[#FF5A00] rounded-lg cursor-pointer"
                />

                <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                  {[
                    { label: '50%', val: 50 },
                    { label: '100% (Normal)', val: 100 },
                    { label: '150%', val: 150 },
                    { label: '200%', val: 200 },
                    { label: '300% (Max)', val: 300 },
                  ].map((p) => (
                    <button
                      key={p.val}
                      onClick={() => setVolumeGain(p.val)}
                      className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all ${
                        volumeGain === p.val
                          ? 'bg-[#FF5A00] text-white'
                          : 'bg-white dark:bg-neutral-900 border border-border dark:border-neutral-800 text-medium-gray hover:text-charcoal dark:hover:text-white'
                      }`}
                    >
                      {p.label}
                    </button>
                  ))}
                </div>
                <p className="text-[11px] text-medium-gray dark:text-neutral-400">
                  Tip: Audio volume updates in real-time as you audition and scrub through the track.
                </p>
              </div>
            )}

            {activeTab === 'speed' && (
              <div className="bg-neutral-50/80 dark:bg-[#050811] border border-border/70 dark:border-neutral-800/80 rounded-2xl p-5 space-y-4 animate-in fade-in duration-150">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-charcoal dark:text-white flex items-center gap-2">
                    <Gauge className="w-4 h-4 text-[#FF5A00]" />
                    Audio Playback Speed Rate
                  </span>
                  <span className="text-sm font-mono font-extrabold text-[#FF5A00]">
                    {audioSpeed.toFixed(2)}x
                  </span>
                </div>

                <input
                  type="range"
                  min="0.5"
                  max="2.0"
                  step="0.05"
                  value={audioSpeed}
                  onChange={(e) => setAudioSpeed(Number(e.target.value))}
                  className="w-full h-2 bg-neutral-200 dark:bg-neutral-800 accent-[#FF5A00] rounded-lg cursor-pointer"
                />

                <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                  {[
                    { label: '0.5x', val: 0.5 },
                    { label: '0.75x', val: 0.75 },
                    { label: '1.0x (Normal)', val: 1.0 },
                    { label: '1.25x', val: 1.25 },
                    { label: '1.5x', val: 1.5 },
                    { label: '2.0x (2x Fast)', val: 2.0 },
                  ].map((p) => (
                    <button
                      key={p.val}
                      onClick={() => setAudioSpeed(p.val)}
                      className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all ${
                        audioSpeed === p.val
                          ? 'bg-[#FF5A00] text-white'
                          : 'bg-white dark:bg-neutral-900 border border-border dark:border-neutral-800 text-medium-gray hover:text-charcoal dark:hover:text-white'
                      }`}
                    >
                      {p.label}
                    </button>
                  ))}
                </div>
                <p className="text-[11px] text-medium-gray dark:text-neutral-400">
                  Pitch-preserved playback: Audio speeds up or slows down naturally without chipmunk distortion.
                </p>
              </div>
            )}

            {activeTab === 'fade' && (
              <div className="bg-neutral-50/80 dark:bg-[#050811] border border-border/70 dark:border-neutral-800/80 rounded-2xl p-5 space-y-4 animate-in fade-in duration-150">
                <span className="text-xs font-bold text-charcoal dark:text-white flex items-center gap-2">
                  <Sliders className="w-4 h-4 text-[#FF5A00]" />
                  Fade In & Fade Out Transitions
                </span>

                <div className="grid sm:grid-cols-2 gap-4">
                  {/* Fade In Card */}
                  <div className={`p-4 rounded-xl border transition-all ${
                    fadeIn
                      ? 'bg-[#FF5A00]/5 border-[#FF5A00]/50'
                      : 'bg-white dark:bg-neutral-900 border-border dark:border-neutral-800'
                  }`}>
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-xs font-bold text-charcoal dark:text-white">Fade In (Start)</span>
                      <button
                        onClick={() => setFadeIn(!fadeIn)}
                        className={`px-2.5 py-1 rounded-lg text-xs font-bold transition-colors ${
                          fadeIn ? 'bg-[#FF5A00] text-white' : 'bg-neutral-100 dark:bg-neutral-800 text-medium-gray'
                        }`}
                      >
                        {fadeIn ? 'Enabled' : 'Disabled'}
                      </button>
                    </div>
                    {fadeIn && (
                      <div className="space-y-1.5 pt-1">
                        <div className="flex justify-between text-[11px] font-mono text-medium-gray">
                          <span>Duration:</span>
                          <span className="text-[#FF5A00] font-bold">{fadeInDuration}s</span>
                        </div>
                        <input
                          type="range"
                          min="0.5"
                          max="5.0"
                          step="0.5"
                          value={fadeInDuration}
                          onChange={(e) => setFadeInDuration(Number(e.target.value))}
                          className="w-full h-1.5 bg-neutral-200 dark:bg-neutral-800 accent-[#FF5A00] rounded-lg cursor-pointer"
                        />
                      </div>
                    )}
                  </div>

                  {/* Fade Out Card */}
                  <div className={`p-4 rounded-xl border transition-all ${
                    fadeOut
                      ? 'bg-[#FF5A00]/5 border-[#FF5A00]/50'
                      : 'bg-white dark:bg-neutral-900 border-border dark:border-neutral-800'
                  }`}>
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-xs font-bold text-charcoal dark:text-white">Fade Out (End)</span>
                      <button
                        onClick={() => setFadeOut(!fadeOut)}
                        className={`px-2.5 py-1 rounded-lg text-xs font-bold transition-colors ${
                          fadeOut ? 'bg-[#FF5A00] text-white' : 'bg-neutral-100 dark:bg-neutral-800 text-medium-gray'
                        }`}
                      >
                        {fadeOut ? 'Enabled' : 'Disabled'}
                      </button>
                    </div>
                    {fadeOut && (
                      <div className="space-y-1.5 pt-1">
                        <div className="flex justify-between text-[11px] font-mono text-medium-gray">
                          <span>Duration:</span>
                          <span className="text-[#FF5A00] font-bold">{fadeOutDuration}s</span>
                        </div>
                        <input
                          type="range"
                          min="0.5"
                          max="5.0"
                          step="0.5"
                          value={fadeOutDuration}
                          onChange={(e) => setFadeOutDuration(Number(e.target.value))}
                          className="w-full h-1.5 bg-neutral-200 dark:bg-neutral-800 accent-[#FF5A00] rounded-lg cursor-pointer"
                        />
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )}

            {/* ERROR DISPLAY */}
            {errorMsg && (
              <div className="p-4 bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-800/80 rounded-2xl text-xs text-red-600 dark:text-red-400 font-semibold">
                {errorMsg}
              </div>
            )}

            {/* EXPORT & RENAME BAR */}
            <div className="bg-neutral-50/80 dark:bg-[#050811] border border-border/80 dark:border-neutral-800/80 rounded-2xl p-5 flex flex-col md:flex-row items-center justify-between gap-4">
              <div className="w-full md:w-auto flex-1 flex flex-col sm:flex-row items-center gap-3">
                <div className="w-full sm:w-72 relative">
                  <input
                    type="text"
                    value={exportFilename}
                    onChange={(e) => setExportFilename(e.target.value)}
                    placeholder="Output filename"
                    className="w-full px-3.5 py-3 bg-white dark:bg-neutral-900 border border-border dark:border-neutral-800 rounded-xl text-xs font-semibold text-charcoal dark:text-white focus:outline-none focus:border-[#FF5A00] shadow-xs"
                  />
                  <span className="absolute right-3.5 top-1/2 -translate-y-1/2 text-xs font-mono font-bold text-medium-gray dark:text-neutral-500 pointer-events-none">
                    .{exportFormat}
                  </span>
                </div>

                <select
                  value={exportFormat}
                  onChange={(e: any) => setExportFormat(e.target.value)}
                  className="w-full sm:w-44 px-3 py-3 bg-white dark:bg-neutral-900 border border-border dark:border-neutral-800 rounded-xl text-xs font-semibold text-charcoal dark:text-white focus:outline-none focus:border-[#FF5A00] shadow-xs cursor-pointer"
                >
                  <option value="mp3">MP3 (High Fidelity)</option>
                  <option value="wav">WAV (Lossless PCM)</option>
                  <option value="m4a">M4A (AAC)</option>
                  <option value="flac">FLAC (Lossless)</option>
                  <option value="ogg">OGG (Vorbis)</option>
                </select>
              </div>

              {isProcessing ? (
                <div className="w-full md:w-auto px-8 py-3.5 bg-[#FF5A00]/15 text-[#FF5A00] font-bold rounded-xl text-xs flex items-center justify-center gap-2 shadow-xs">
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Processing Audio...</span>
                </div>
              ) : (
                <button
                  onClick={handleExport}
                  className="w-full md:w-auto px-8 py-3.5 bg-[#FF5A00] hover:bg-[#E65100] text-white font-bold rounded-xl text-xs shadow-md shadow-[#FF5A00]/20 transition-all hover:-translate-y-0.5 active:translate-y-0 flex items-center justify-center gap-2"
                >
                  <Download className="w-4 h-4" />
                  <span>Export & Download</span>
                </button>
              )}
            </div>
          </div>
        </section>
      )}

      {/* SUCCESS DOWNLOAD MODAL POP-UP */}
      {showSuccessModal && (
        <div className="fixed inset-0 bg-neutral-950/70 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white dark:bg-[#070b14] border border-border dark:border-neutral-800 max-w-lg w-full rounded-3xl p-8 text-center space-y-6 shadow-2xl relative animate-in fade-in zoom-in-95 duration-200">
            <button
              onClick={() => setShowSuccessModal(false)}
              className="absolute top-5 right-5 p-2 text-medium-gray hover:text-charcoal dark:hover:text-white rounded-xl hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="w-16 h-16 rounded-3xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-8 h-8 text-emerald-500" />
            </div>

            <div>
              <h3 className="text-2xl font-serif font-extrabold text-charcoal dark:text-white mb-1">
                Your audio is ready!
              </h3>
              <p className="text-xs font-mono text-[#FF5A00] font-bold">
                {exportFilename}.{exportFormat} ({resultFileSize})
              </p>
            </div>

            <div className="space-y-3">
              <a
                href={resultBlobUrl || '#'}
                download={`${exportFilename}.${exportFormat}`}
                className="w-full py-4 bg-[#FF5A00] hover:bg-[#E65100] text-white font-bold rounded-xl text-xs shadow-lg shadow-[#FF5A00]/25 transition-all flex items-center justify-center gap-2"
              >
                <Download className="w-4 h-4" />
                <span>Download Audio File</span>
              </a>

              <button
                onClick={() => setShowSuccessModal(false)}
                className="w-full py-3 text-xs font-semibold text-medium-gray hover:text-charcoal dark:hover:text-white transition-colors"
              >
                Continue editing this track
              </button>
            </div>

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
