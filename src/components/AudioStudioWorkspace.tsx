'use client'

import React, { useState, useRef, useEffect } from 'react'
import Link from 'next/link'
import dynamic from 'next/dynamic'
import {
  Scissors,
  Volume2,
  Gauge,
  Download,
  Loader2,
  FileAudio,
  FileVideo,
  CheckCircle2,
  ArrowLeft,
  X,
  Music2,
  Waves,
  Undo2,
  RotateCcw,
  Headphones,
  Square,
  Upload,
  TrendingUp,
  TrendingDown,
  Lock,
} from 'lucide-react'
import { decodeFile, renderAudio, formatBytes, preloadEncoder, type OutputFormat, type RenderOptions } from '@/lib/audioEngine'
import { AUDIO_TOOLS, GUIDE_FOR_TOOL } from '@/lib/toolsCatalog'
import { STUDIO_EN, type StudioStrings } from '@/lib/studioStrings'
import LanguageLinks from '@/components/LanguageLinks'

const WaveSurferTrimmer = dynamic(() => import('@/components/WaveSurferTrimmer'), {
  ssr: false,
  loading: () => (
    <div className="w-full h-44 rounded-xl bg-neutral-100 dark:bg-neutral-900 flex items-center justify-center text-xs text-medium-gray gap-2">
      <Loader2 className="w-4 h-4 animate-spin" /> Drawing waveform…
    </div>
  ),
})

export type StudioTab = 'trim' | 'volume' | 'speed' | 'pitch' | 'bass' | 'fade' | 'reverse'
type ControlId = Exclude<StudioTab, 'trim'>

interface AudioStudioProps {
  /** which control this page is about; it is listed first and highlighted */
  initialTab?: StudioTab
  toolTitle: string
  toolSubtitle: string
  defaultFormat?: OutputFormat
  /** current page path, used to hide this tool from the "next tool" links */
  currentPath?: string
  /** translated UI strings (defaults to English) */
  ui?: Partial<StudioStrings>
  /** breadcrumb targets for translated pages */
  homeHref?: string
  toolsHref?: string
  /** "Next" links in the result dialog (defaults to the English audio tools) */
  nextLinks?: { name: string; href: string }[]
}

const CONTROL_ORDER: ControlId[] = ['volume', 'speed', 'pitch', 'bass', 'fade', 'reverse']

function fmtTime(sec: number) {
  if (!isFinite(sec) || sec < 0) sec = 0
  const m = Math.floor(sec / 60)
  const s = sec - m * 60
  return `${m}:${s.toFixed(1).padStart(4, '0')}`
}

/** Small segmented control used for presets and export options */
function Segmented<T extends string | number>({
  options,
  value,
  onChange,
  label,
}: {
  options: { value: T; label: string }[]
  value: T
  onChange: (v: T) => void
  label: string
}) {
  return (
    <div role="radiogroup" aria-label={label} className="flex flex-wrap gap-1">
      {options.map((o) => (
        <button
          key={String(o.value)}
          type="button"
          role="radio"
          aria-checked={value === o.value}
          onClick={() => onChange(o.value)}
          className={`px-2.5 py-1 rounded-md text-[12px] font-semibold tabular-nums border transition-colors ${
            value === o.value
              ? 'bg-charcoal text-white border-charcoal dark:bg-white dark:text-black dark:border-white'
              : 'border-border dark:border-neutral-800 text-medium-gray hover:text-charcoal dark:hover:text-white hover:border-neutral-400 dark:hover:border-neutral-600'
          }`}
        >
          {o.label}
        </button>
      ))}
    </div>
  )
}

function Control({
  icon: Icon,
  label,
  value,
  changed,
  focus,
  onReset,
  children,
}: {
  icon: React.ComponentType<{ className?: string }>
  label: string
  value: string
  changed: boolean
  focus: boolean
  onReset: () => void
  children: React.ReactNode
}) {
  return (
    <div className={`px-4 py-4 border-b border-border dark:border-neutral-800 last:border-b-0 ${focus ? 'bg-[#FF5A00]/[0.04]' : ''}`}>
      <div className="flex items-center justify-between gap-3 mb-2.5">
        <span className="flex items-center gap-2 text-[13px] font-semibold text-charcoal dark:text-white">
          <Icon className={`w-4 h-4 ${changed || focus ? 'text-[#FF5A00]' : 'text-medium-gray'}`} />
          {label}
        </span>
        <span className="flex items-center gap-1.5">
          <span className={`font-mono text-[12px] tabular-nums ${changed ? 'text-[#FF5A00] font-bold' : 'text-medium-gray'}`}>{value}</span>
          {changed && (
            <button type="button" onClick={onReset} title={`Reset ${label.toLowerCase()}`} aria-label={`Reset ${label.toLowerCase()}`} className="p-1 rounded text-medium-gray hover:text-charcoal dark:hover:text-white hover:bg-neutral-100 dark:hover:bg-neutral-800">
              <RotateCcw className="w-3 h-3" />
            </button>
          )}
        </span>
      </div>
      <div className="space-y-2.5">{children}</div>
    </div>
  )
}

const slider = 'w-full h-1.5 accent-[#FF5A00] cursor-pointer'

export default function AudioStudioWorkspace({
  initialTab = 'trim',
  toolTitle,
  toolSubtitle,
  defaultFormat = 'mp3',
  currentPath,
  ui,
  homeHref = '/',
  toolsHref = '/tools#audio',
  nextLinks,
}: AudioStudioProps) {
  const S: StudioStrings = { ...STUDIO_EN, ...ui }
  const [file, setFile] = useState<File | null>(null)
  const [audioUrl, setAudioUrl] = useState<string | null>(null)
  const [decoded, setDecoded] = useState<AudioBuffer | null>(null)

  // edits
  const [startSec, setStartSec] = useState(0)
  const [endSec, setEndSec] = useState(0)
  const [currentTime, setCurrentTime] = useState(0)
  const [volumeGain, setVolumeGain] = useState(100)
  const [audioSpeed, setAudioSpeed] = useState(1)
  const [semitones, setSemitones] = useState(0)
  const [bassDb, setBassDb] = useState(0)
  const [reverse, setReverse] = useState(false)
  const [fadeIn, setFadeIn] = useState(0)
  const [fadeOut, setFadeOut] = useState(0)

  // export
  const [exportFilename, setExportFilename] = useState('wyori_audio')
  const [exportFormat, setExportFormat] = useState<OutputFormat>(defaultFormat)
  const [bitrate, setBitrate] = useState(192)
  const [mono, setMono] = useState(false)

  // status
  const [isProcessing, setIsProcessing] = useState(false)
  const [progress, setProgress] = useState<{ stage: string; pct: number }>({ stage: '', pct: 0 })
  const [result, setResult] = useState<{ url: string; size: string; name: string } | null>(null)
  const [errorMsg, setErrorMsg] = useState('')
  const [isDragging, setIsDragging] = useState(false)
  const [previewState, setPreviewState] = useState<'idle' | 'rendering' | 'playing'>('idle')

  const fileInputRef = useRef<HTMLInputElement>(null)
  const previewRef = useRef<{ audio: HTMLAudioElement; url: string } | null>(null)

  useEffect(() => () => { if (audioUrl) URL.revokeObjectURL(audioUrl) }, [audioUrl])
  useEffect(() => () => { if (result) URL.revokeObjectURL(result.url) }, [result])
  useEffect(() => () => stopPreview(), [])

  // Download the waveform editor while the visitor is still reading, so it opens instantly
  useEffect(() => {
    const warm = () => { import('@/components/WaveSurferTrimmer').catch(() => {}) }
    const w = window as Window & { requestIdleCallback?: (cb: () => void) => number }
    if (w.requestIdleCallback) w.requestIdleCallback(warm)
    else setTimeout(warm, 1500)
  }, [])

  const duration = decoded?.duration ?? 0
  const effectiveEnd = endSec > 0 ? endSec : duration

  const resetEdits = () => {
    setStartSec(0)
    setEndSec(duration)
    setVolumeGain(100)
    setAudioSpeed(1)
    setSemitones(0)
    setBassDb(0)
    setReverse(false)
    setFadeIn(0)
    setFadeOut(0)
  }

  const loadFile = async (selected: File) => {
    stopPreview()
    setErrorMsg('')
    setResult(null)
    setDecoded(null)
    setFile(selected)
    setAudioUrl(URL.createObjectURL(selected))
    preloadEncoder()
    const baseName = selected.name.substring(0, selected.name.lastIndexOf('.')) || selected.name
    setExportFilename(`${baseName}_wyori`)
    setStartSec(0)
    setEndSec(0) // 0 = whole track until we know the duration
    setVolumeGain(100)
    setAudioSpeed(1)
    setSemitones(0)
    setBassDb(0)
    setReverse(false)
    setFadeIn(0)
    setFadeOut(0)
    try {
      const buf = await decodeFile(selected)
      setDecoded(buf)
      setEndSec((e) => (e > 0 ? e : buf.duration))
    } catch {
      setErrorMsg(
        S.unreadable
      )
    }
  }

  const handleRegionChange = (start: number, end: number) => {
    setStartSec(Number(start.toFixed(2)))
    setEndSec(Number(end.toFixed(2)))
  }

  const buildOptions = (overrides: Partial<RenderOptions> = {}): RenderOptions => ({
    start: startSec,
    end: effectiveEnd,
    speed: audioSpeed,
    semitones,
    gainPercent: volumeGain,
    bassDb,
    reverse,
    mono,
    fadeIn,
    fadeOut,
    format: exportFormat,
    bitrate,
    ...overrides,
  })

  function stopPreview() {
    const p = previewRef.current
    if (p) {
      p.audio.pause()
      URL.revokeObjectURL(p.url)
      previewRef.current = null
    }
    setPreviewState('idle')
  }

  const playPreview = async () => {
    if (!decoded) return
    if (previewState !== 'idle') return stopPreview()
    setPreviewState('rendering')
    try {
      // 10 seconds of the selection, starting at the playhead if it is inside the selection
      const from = currentTime >= startSec && currentTime < effectiveEnd - 0.5 ? currentTime : startSec
      const to = Math.min(effectiveEnd, from + 10 * audioSpeed)
      const blob = await renderAudio(decoded, buildOptions({ start: from, end: to, format: 'wav', fadeIn: from === startSec ? fadeIn : 0, fadeOut: 0 }))
      const url = URL.createObjectURL(blob)
      const audio = new Audio(url)
      previewRef.current = { audio, url }
      audio.onended = () => stopPreview()
      await audio.play()
      setPreviewState('playing')
    } catch {
      stopPreview()
    }
  }

  const handleExport = async () => {
    if (!file) return
    stopPreview()
    setIsProcessing(true)
    setErrorMsg('')
    setProgress({ stage: 'Reading file', pct: 0.01 })
    try {
      const buf = decoded ?? (await decodeFile(file))
      if (!decoded) setDecoded(buf)
      const blob = await renderAudio(buf, buildOptions({ end: endSec > 0 ? endSec : buf.duration }), (stage, pct) => setProgress({ stage, pct }))
      if (result) URL.revokeObjectURL(result.url)
      setResult({ url: URL.createObjectURL(blob), size: formatBytes(blob.size), name: `${exportFilename.trim() || 'wyori_audio'}.${exportFormat}` })
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err)
      setErrorMsg(`${S.processFail}: ${msg}. ${S.tryOther}`)
    } finally {
      setIsProcessing(false)
    }
  }

  const handleStartOver = () => {
    stopPreview()
    setFile(null)
    setAudioUrl(null)
    setDecoded(null)
    setResult(null)
    setErrorMsg('')
    if (fileInputRef.current) fileInputRef.current.value = ''
  }

  const isVideo = !!file && (file.type.includes('video') || /\.(mp4|webm|mov|mkv|avi|m4v)$/i.test(file.name))
  const selLen = Math.max(0, effectiveEnd - startSec)
  const outLen = selLen / audioSpeed
  const outChannels = mono ? 1 : Math.min(2, decoded?.numberOfChannels ?? 2)
  const estBytes = exportFormat === 'mp3' ? (bitrate * 1000 * outLen) / 8 : 44100 * 2 * outChannels * outLen

  const isTrimmed = duration > 0 && (startSec > 0.05 || effectiveEnd < duration - 0.05)
  const edits: string[] = []
  if (isTrimmed) edits.push(`${S.cut} ${fmtTime(startSec)}–${fmtTime(effectiveEnd)}`)
  if (volumeGain !== 100) edits.push(`${S.volume} ${volumeGain}%`)
  if (audioSpeed !== 1) edits.push(`${S.speed} ${audioSpeed}×`)
  if (semitones !== 0) edits.push(`${S.pitch} ${semitones > 0 ? '+' : ''}${semitones}`)
  if (bassDb > 0) edits.push(`${S.bass} +${bassDb} dB`)
  if (fadeIn > 0) edits.push(`${S.fadeIn} ${fadeIn}s`)
  if (fadeOut > 0) edits.push(`${S.fadeOut} ${fadeOut}s`)
  if (reverse) edits.push(S.reversed)
  if (mono) edits.push(S.mono)

  const focusId: ControlId | null = initialTab === 'trim' ? null : initialTab
  const controls = focusId ? [focusId, ...CONTROL_ORDER.filter((c) => c !== focusId)] : CONTROL_ORDER
  const nextTools: { name: string; href: string; icon?: React.ComponentType<{ className?: string }> }[] = (nextLinks ?? AUDIO_TOOLS).filter((t) => t.href !== currentPath).slice(0, 4)
  const dbText = (pct: number) => `${pct >= 100 ? '+' : ''}${(20 * Math.log10(Math.max(0.01, pct / 100))).toFixed(1)} dB`

  const renderControl = (id: ControlId) => {
    const focus = id === focusId
    switch (id) {
      case 'volume':
        return (
          <Control key={id} icon={Volume2} label={S.volume} value={`${volumeGain}% · ${dbText(volumeGain)}`} changed={volumeGain !== 100} focus={focus} onReset={() => setVolumeGain(100)}>
            <input type="range" min="10" max="400" step="5" value={volumeGain} onChange={(e) => setVolumeGain(Number(e.target.value))} className={slider} aria-label="Volume percent" />
            <Segmented label="Volume presets" value={volumeGain} onChange={setVolumeGain} options={[50, 100, 150, 200, 300, 400].map((v) => ({ value: v, label: `${v}%` }))} />
            {volumeGain > 100 && <p className="text-[11px] text-medium-gray">{S.limiterOn}</p>}
          </Control>
        )
      case 'speed':
        return (
          <Control key={id} icon={Gauge} label={S.speed} value={`${audioSpeed.toFixed(2)}× · ${fmtTime(outLen)}`} changed={audioSpeed !== 1} focus={focus} onReset={() => setAudioSpeed(1)}>
            <input type="range" min="0.25" max="4" step="0.05" value={audioSpeed} onChange={(e) => setAudioSpeed(Number(e.target.value))} className={slider} aria-label="Speed" />
            <Segmented label="Speed presets" value={audioSpeed} onChange={setAudioSpeed} options={[0.5, 0.75, 1, 1.25, 1.5, 2, 3].map((v) => ({ value: v, label: `${v}×` }))} />
            <p className="text-[11px] text-medium-gray">{S.speedHint}</p>
          </Control>
        )
      case 'pitch':
        return (
          <Control key={id} icon={Music2} label={S.pitch} value={`${semitones > 0 ? '+' : ''}${semitones} ${S.semitones}`} changed={semitones !== 0} focus={focus} onReset={() => setSemitones(0)}>
            <input type="range" min="-12" max="12" step="1" value={semitones} onChange={(e) => setSemitones(Number(e.target.value))} className={slider} aria-label="Pitch in semitones" />
            <Segmented label="Pitch presets" value={semitones} onChange={setSemitones} options={[-12, -5, -2, -1, 0, 1, 2, 5, 12].map((v) => ({ value: v, label: v > 0 ? `+${v}` : `${v}` }))} />
            <p className="text-[11px] text-medium-gray">{S.pitchHint}</p>
          </Control>
        )
      case 'bass':
        return (
          <Control key={id} icon={Waves} label={S.bass} value={bassDb === 0 ? S.off : `+${bassDb} dB`} changed={bassDb > 0} focus={focus} onReset={() => setBassDb(0)}>
            <input type="range" min="0" max="18" step="1" value={bassDb} onChange={(e) => setBassDb(Number(e.target.value))} className={slider} aria-label="Bass boost in decibels" />
            <Segmented label="Bass presets" value={bassDb} onChange={setBassDb} options={[{ value: 0, label: S.off }, { value: 4, label: S.light }, { value: 8, label: S.punchy }, { value: 12, label: S.heavy }, { value: 18, label: S.max }]} />
          </Control>
        )
      case 'fade':
        return (
          <Control key={id} icon={TrendingUp} label={S.fade} value={fadeIn || fadeOut ? `${fadeIn}s / ${fadeOut}s` : S.off} changed={fadeIn > 0 || fadeOut > 0} focus={focus} onReset={() => { setFadeIn(0); setFadeOut(0) }}>
            <label className="flex items-center gap-3 text-[12px] text-medium-gray">
              <TrendingUp className="w-3.5 h-3.5 shrink-0" />
              <span className="w-8">{S.in}</span>
              <input type="range" min="0" max="10" step="0.5" value={fadeIn} onChange={(e) => setFadeIn(Number(e.target.value))} className={slider} aria-label="Fade in seconds" />
              <span className="font-mono w-9 text-right tabular-nums">{fadeIn}s</span>
            </label>
            <label className="flex items-center gap-3 text-[12px] text-medium-gray">
              <TrendingDown className="w-3.5 h-3.5 shrink-0" />
              <span className="w-8">{S.out}</span>
              <input type="range" min="0" max="10" step="0.5" value={fadeOut} onChange={(e) => setFadeOut(Number(e.target.value))} className={slider} aria-label="Fade out seconds" />
              <span className="font-mono w-9 text-right tabular-nums">{fadeOut}s</span>
            </label>
          </Control>
        )
      case 'reverse':
        return (
          <Control key={id} icon={Undo2} label={S.reverse} value={reverse ? S.on : S.off} changed={reverse} focus={focus} onReset={() => setReverse(false)}>
            <label className="flex items-center justify-between gap-3 cursor-pointer">
              <span className="text-[12px] text-medium-gray">{S.reverseHint}</span>
              <button
                type="button"
                role="switch"
                aria-checked={reverse}
                aria-label="Reverse audio"
                onClick={() => setReverse(!reverse)}
                className={`relative w-10 h-6 rounded-full transition-colors shrink-0 ${reverse ? 'bg-[#FF5A00]' : 'bg-neutral-300 dark:bg-neutral-700'}`}
              >
                <span className={`absolute top-1 left-1 w-4 h-4 rounded-full bg-white shadow transition-transform ${reverse ? 'translate-x-4' : ''}`} />
              </button>
            </label>
          </Control>
        )
    }
  }

  /* ───────────────────────── Empty state ───────────────────────── */
  if (!file) {
    return (
      <div className="text-charcoal dark:text-white">
        <section className="px-6 pt-12 md:pt-16 pb-6">
          <div className="max-w-3xl mx-auto text-center">
            <nav aria-label="Breadcrumb" className="flex items-center justify-center gap-1.5 text-xs text-medium-gray mb-5">
              <Link href={homeHref} className="hover:text-charcoal dark:hover:text-white">{S.home}</Link>
              <span aria-hidden>›</span>
              <Link href={toolsHref} className="hover:text-charcoal dark:hover:text-white">{S.audioTools}</Link>
              <span aria-hidden>›</span>
              <span className="text-charcoal dark:text-white">{toolTitle}</span>
            </nav>
            <h1 className="text-[34px] md:text-5xl font-serif font-extrabold tracking-tight leading-tight mb-3">{toolTitle}</h1>
            <p className="text-[15px] md:text-base text-medium-gray max-w-xl mx-auto leading-relaxed">{toolSubtitle}</p>
          </div>
        </section>

        <section className="px-6 pb-14">
          <label
            onDragOver={(e) => { e.preventDefault(); setIsDragging(true) }}
            onDragLeave={() => setIsDragging(false)}
            onDrop={(e) => {
              e.preventDefault()
              setIsDragging(false)
              if (e.dataTransfer.files?.[0]) loadFile(e.dataTransfer.files[0])
            }}
            className={`block max-w-3xl mx-auto rounded-2xl border-2 border-dashed px-6 py-12 md:py-16 text-center cursor-pointer transition-colors ${
              isDragging ? 'border-[#FF5A00] bg-[#FF5A00]/5' : 'border-neutral-300 dark:border-neutral-700 hover:border-[#FF5A00] bg-white dark:bg-neutral-950'
            }`}
          >
            <input
              ref={fileInputRef}
              type="file"
              accept="audio/*,video/*,.mp3,.wav,.m4a,.aac,.ogg,.oga,.opus,.flac,.mp4,.m4v,.webm,.mov"
              onChange={(e) => e.target.files?.[0] && loadFile(e.target.files[0])}
              className="sr-only"
            />
            <Upload className="w-8 h-8 mx-auto text-[#FF5A00] mb-4" />
            <span className="block text-lg font-bold mb-1">{S.drop}</span>
            <span className="block text-sm text-medium-gray mb-6">MP3, WAV, M4A, AAC, OGG, FLAC, MP4, WebM</span>
            <span className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#FF5A00] hover:bg-[#E65100] text-white text-sm font-bold transition-colors">
              {S.choose}
            </span>
            <span className="block text-xs text-medium-gray mt-6">
              <Lock className="inline w-3.5 h-3.5 mr-1 -mt-0.5" />{S.private}
            </span>
          </label>
          {currentPath && <LanguageLinks path={currentPath} label={S.alsoIn} />}
          {currentPath && GUIDE_FOR_TOOL[currentPath] && (
            <p className="max-w-3xl mx-auto mt-4 text-center text-sm text-medium-gray">
              {S.guideLead}{' '}
              <Link href={`/blog/${GUIDE_FOR_TOOL[currentPath].slug}`} className="font-semibold text-[#FF5A00] hover:underline">
                {GUIDE_FOR_TOOL[currentPath].title} →
              </Link>
            </p>
          )}
        </section>
      </div>
    )
  }

  /* ───────────────────────── Editor ───────────────────────── */
  return (
    <div className="text-charcoal dark:text-white">
      <h1 className="sr-only">{toolTitle}</h1>
      <section className="px-4 md:px-6 pt-6 pb-12 max-w-7xl mx-auto">
        {/* Top bar */}
        <div className="flex flex-wrap items-center gap-3 mb-4">
          <button onClick={handleStartOver} className="flex items-center gap-1.5 px-2.5 py-2 rounded-lg text-sm text-medium-gray hover:text-charcoal dark:hover:text-white hover:bg-neutral-100 dark:hover:bg-neutral-900" aria-label={S.chooseOther}>
            <ArrowLeft className="w-4 h-4" />
          </button>
          <div className="w-9 h-9 rounded-lg bg-neutral-100 dark:bg-neutral-900 flex items-center justify-center shrink-0">
            {isVideo ? <FileVideo className="w-4.5 h-4.5 text-medium-gray" /> : <FileAudio className="w-4.5 h-4.5 text-medium-gray" />}
          </div>
          <div className="min-w-0 flex-1">
            <div className="text-sm font-bold truncate" title={file.name}>{file.name}</div>
            <div className="text-[12px] text-medium-gray font-mono tabular-nums flex flex-wrap gap-x-2">
              <span>{formatBytes(file.size)}</span>
              {duration > 0 && <span>· {fmtTime(duration)}</span>}
              {decoded && <span>· {decoded.numberOfChannels > 1 ? S.stereo : S.mono} · {(decoded.sampleRate / 1000).toFixed(1)} kHz</span>}
              {!decoded && !errorMsg && <span className="text-[#FF5A00]">· {S.reading}</span>}
            </div>
          </div>
          <span className="hidden md:inline text-sm font-semibold text-medium-gray">{toolTitle}</span>
        </div>

        {errorMsg && (
          <div role="alert" className="mb-4 p-4 rounded-xl border border-red-200 dark:border-red-900 bg-red-50 dark:bg-red-950/40 text-sm text-red-700 dark:text-red-300">{errorMsg}</div>
        )}

        <div className="grid lg:grid-cols-[minmax(0,1fr)_360px] lg:grid-rows-[auto_auto_1fr] gap-4 items-start">
            {/* waveform */}
            <div className="relative min-w-0 lg:col-start-1 lg:row-start-1 rounded-2xl border border-border dark:border-neutral-800 bg-white dark:bg-neutral-950 p-4 md:p-5">
              {!decoded && !errorMsg && (
                <div className="absolute inset-0 z-20 rounded-2xl bg-white/85 dark:bg-neutral-950/85 flex flex-col items-center justify-center gap-3">
                  <Loader2 className="w-8 h-8 animate-spin text-[#FF5A00]" />
                  <span className="text-sm font-semibold">{S.readingFile}</span>
                  <span className="text-xs text-medium-gray">{S.largeFiles}</span>
                </div>
              )}
              {audioUrl && (
                <WaveSurferTrimmer
                  audioUrl={audioUrl}
                  fileName={file.name}
                  startSec={startSec}
                  endSec={endSec}
                  volumeGain={volumeGain}
                  audioSpeed={audioSpeed}
                  onRegionChange={handleRegionChange}
                  onCurrentTimeChange={(t) => setCurrentTime(t)}
                  labels={{ toStart: S.toStart, playCut: S.playCut, loop: S.loop, cut: S.cutLabel, fit: S.fit, keysHint: S.keysHint }}
                />
              )}
            </div>

            <div className={`min-w-0 lg:col-start-1 lg:row-start-2 rounded-2xl border border-border dark:border-neutral-800 bg-white dark:bg-neutral-950 ${initialTab === 'trim' ? 'ring-1 ring-[#FF5A00]/30' : ''}`}>
              <div className="flex items-center justify-between px-4 py-3 border-b border-border dark:border-neutral-800">
                <span className="flex items-center gap-2 text-[13px] font-semibold">
                  <Scissors className={`w-4 h-4 ${isTrimmed || initialTab === 'trim' ? 'text-[#FF5A00]' : 'text-medium-gray'}`} /> {S.selection}
                </span>
                <span className="font-mono text-[12px] text-medium-gray tabular-nums">{fmtTime(selLen)} {S.selected}</span>
              </div>
              <div className="p-4 grid sm:grid-cols-2 gap-3">
                {([
                  { label: S.start, value: startSec, set: (v: number) => setStartSec(Math.max(0, Math.min(v, effectiveEnd - 0.1))) },
                  { label: S.end, value: effectiveEnd, set: (v: number) => setEndSec(Math.min(duration || v, Math.max(startSec + 0.1, v))) },
                ] as const).map((p) => (
                  <div key={p.label} className="flex items-center gap-2">
                    <label className="text-[12px] font-semibold text-medium-gray w-9">{p.label}</label>
                    <div className="relative flex-1">
                      <input
                        type="number"
                        step="0.1"
                        min="0"
                        value={Number(p.value.toFixed(2))}
                        onChange={(e) => p.set(Number(e.target.value))}
                        aria-label={`${p.label} time in seconds`}
                        className="w-full pl-3 pr-9 py-2 rounded-lg border border-border dark:border-neutral-800 bg-transparent font-mono text-sm tabular-nums focus:outline-none focus:border-[#FF5A00]"
                      />
                      <span className="absolute right-3 top-1/2 -translate-y-1/2 text-[11px] text-medium-gray">{S.sec}</span>
                    </div>
                    <button type="button" onClick={() => p.set(Number(currentTime.toFixed(2)))} title={`Set ${p.label.toLowerCase()} to playhead (${fmtTime(currentTime)})`} className="px-2.5 py-2 rounded-lg border border-border dark:border-neutral-800 text-[12px] font-semibold text-medium-gray hover:text-charcoal dark:hover:text-white whitespace-nowrap">
                      ⇤ {S.playhead}
                    </button>
                  </div>
                ))}
              </div>
              <div className="px-4 pb-4 flex flex-wrap gap-1.5">
                <button type="button" onClick={() => { setStartSec(0); setEndSec(duration) }} className="px-2.5 py-1 rounded-md border border-border dark:border-neutral-800 text-[12px] font-semibold text-medium-gray hover:text-charcoal dark:hover:text-white">{S.wholeTrack}</button>
                <button type="button" onClick={() => { setStartSec(0); setEndSec(Math.min(duration, 30)) }} className="px-2.5 py-1 rounded-md border border-border dark:border-neutral-800 text-[12px] font-semibold text-medium-gray hover:text-charcoal dark:hover:text-white">{S.first30}</button>
                <button type="button" onClick={() => { const s = Number(currentTime.toFixed(2)); setStartSec(s); setEndSec(Math.min(duration, s + 30)) }} className="px-2.5 py-1 rounded-md border border-border dark:border-neutral-800 text-[12px] font-semibold text-medium-gray hover:text-charcoal dark:hover:text-white">{S.from30}</button>
              </div>
            </div>

          {/* adjustments */}
            <div className="lg:col-start-2 lg:row-start-1 lg:row-span-3 rounded-2xl border border-border dark:border-neutral-800 bg-white dark:bg-neutral-950 overflow-hidden">
              <div className="flex items-center justify-between px-4 py-3 border-b border-border dark:border-neutral-800">
                <span className="text-[13px] font-bold">{S.adjust}</span>
                {edits.length > 0 && (
                  <button type="button" onClick={resetEdits} className="text-[12px] font-semibold text-medium-gray hover:text-charcoal dark:hover:text-white flex items-center gap-1">
                    <RotateCcw className="w-3 h-3" /> {S.resetAll}
                  </button>
                )}
              </div>
              <div>{controls.map(renderControl)}</div>
            </div>

            {/* export */}
            <div className="min-w-0 lg:col-start-1 lg:row-start-3 rounded-2xl border border-border dark:border-neutral-800 bg-white dark:bg-neutral-950 p-4 space-y-3.5">
              <div className="flex items-center justify-between">
                <span className="text-[13px] font-bold">{S.export}</span>
                <span className="text-[12px] text-medium-gray font-mono tabular-nums">≈ {formatBytes(estBytes)} · {fmtTime(outLen)}</span>
              </div>
              <div className="flex flex-wrap items-center gap-x-5 gap-y-2.5 text-[12px]">
                <div className="flex items-center gap-2">
                  <span className="text-medium-gray font-semibold w-16 sm:w-auto">{S.format}</span>
                  <Segmented label="Format" value={exportFormat} onChange={setExportFormat} options={[{ value: 'mp3', label: 'MP3' }, { value: 'wav', label: 'WAV' }]} />
                </div>
                {exportFormat === 'mp3' && (
                  <div className="flex items-center gap-2">
                    <span className="text-medium-gray font-semibold w-16 sm:w-auto">{S.quality}</span>
                    <Segmented label="MP3 quality" value={bitrate} onChange={setBitrate} options={[{ value: 128, label: '128k' }, { value: 192, label: '192k' }, { value: 320, label: '320k' }]} />
                  </div>
                )}
                <div className="flex items-center gap-2">
                  <span className="text-medium-gray font-semibold w-16 sm:w-auto">{S.channels}</span>
                  <Segmented label="Channels" value={mono ? 'mono' : 'stereo'} onChange={(v) => setMono(v === 'mono')} options={[{ value: 'stereo', label: S.stereo }, { value: 'mono', label: S.mono }]} />
                </div>
              </div>
              <div className="flex flex-col sm:flex-row gap-2">
              <div className="relative flex-1 min-w-0">
                <input type="text" value={exportFilename} onChange={(e) => setExportFilename(e.target.value)} aria-label="Output file name" className="w-full pl-3 pr-12 py-2 rounded-lg border border-border dark:border-neutral-800 bg-transparent text-sm focus:outline-none focus:border-[#FF5A00]" />
                <span className="absolute right-3 top-1/2 -translate-y-1/2 text-[12px] font-mono text-medium-gray">.{exportFormat}</span>
              </div>
              {(
                <div className="grid grid-cols-[auto_1fr] sm:flex gap-2">
                  <button
                    type="button"
                    onClick={playPreview}
                    disabled={!decoded}
                    title={S.hearTitle}
                    className="flex items-center gap-1.5 px-3 py-2 rounded-lg border border-border dark:border-neutral-800 text-[13px] font-semibold hover:bg-neutral-50 dark:hover:bg-neutral-900 disabled:opacity-50 whitespace-nowrap"
                  >
                    {previewState === 'rendering' ? <Loader2 className="w-4 h-4 animate-spin" /> : previewState === 'playing' ? <Square className="w-3.5 h-3.5 fill-current" /> : <Headphones className="w-4 h-4" />}
                    {previewState === 'playing' ? S.stop : S.hear}
                  </button>
                  <button
                    type="button"
                    onClick={handleExport}
                    disabled={!decoded || isProcessing}
                    className="flex items-center justify-center gap-2 px-5 py-2 rounded-lg bg-[#FF5A00] hover:bg-[#E65100] text-white text-[14px] font-bold transition-colors disabled:opacity-50 whitespace-nowrap"
                  >
                    <Download className="w-4 h-4" /> {S.export} {exportFormat.toUpperCase()}
                  </button>
                </div>
              )}
              </div>
              {edits.length > 0 && (
                <p className="text-[12px] text-medium-gray leading-relaxed">
                  <span className="font-semibold text-charcoal dark:text-white">{S.changes} </span>
                  {edits.join(' · ')}
                </p>
              )}

            </div>
        </div>
      </section>

      {/* Centered progress while exporting */}
      {isProcessing && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-[2px] flex items-center justify-center p-4" role="status" aria-live="polite">
          <div className="w-full max-w-sm rounded-2xl bg-white dark:bg-neutral-950 border border-border dark:border-neutral-800 shadow-2xl p-7 text-center">
            <div className="relative w-24 h-24 mx-auto mb-5">
              <svg viewBox="0 0 100 100" className="w-24 h-24 -rotate-90">
                <circle cx="50" cy="50" r="44" fill="none" strokeWidth="8" className="stroke-neutral-200 dark:stroke-neutral-800" />
                <circle
                  cx="50"
                  cy="50"
                  r="44"
                  fill="none"
                  strokeWidth="8"
                  strokeLinecap="round"
                  stroke="#FF5A00"
                  strokeDasharray={2 * Math.PI * 44}
                  strokeDashoffset={2 * Math.PI * 44 * (1 - Math.max(0.03, progress.pct))}
                  style={{ transition: 'stroke-dashoffset 200ms linear' }}
                />
              </svg>
              <span className="absolute inset-0 flex items-center justify-center font-mono text-xl font-bold tabular-nums">{Math.round(progress.pct * 100)}%</span>
            </div>
            <p className="font-bold mb-1">{(S as Record<string, string>)[progress.stage] ?? progress.stage ?? S.working}…</p>
            <p className="text-[13px] text-medium-gray">{S.processingPre} {fmtTime(outLen)} {S.processingPost}</p>
          </div>
        </div>
      )}

      {/* Result */}
      {result && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-[2px] flex items-center justify-center p-4" role="dialog" aria-modal="true" aria-labelledby="result-title">
          <div className="w-full max-w-md rounded-2xl bg-white dark:bg-neutral-950 border border-border dark:border-neutral-800 shadow-2xl">
            <div className="flex items-start justify-between gap-3 p-5 border-b border-border dark:border-neutral-800">
              <div className="flex items-start gap-3 min-w-0">
                <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
                <div className="min-w-0">
                  <h3 id="result-title" className="font-bold">{S.done}</h3>
                  <p className="text-[12px] text-medium-gray font-mono truncate">{result.name} · {result.size}</p>
                </div>
              </div>
              <button onClick={() => setResult(null)} className="p-1.5 rounded-lg text-medium-gray hover:text-charcoal dark:hover:text-white hover:bg-neutral-100 dark:hover:bg-neutral-900" aria-label={S.close}>
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-5 space-y-3">
              <audio controls src={result.url} className="w-full" preload="auto" />
              <a href={result.url} download={result.name} className="flex items-center justify-center gap-2 w-full py-3 rounded-xl bg-[#FF5A00] hover:bg-[#E65100] text-white text-sm font-bold">
                <Download className="w-4 h-4" /> {S.download} {result.name.split('.').pop()?.toUpperCase()}
              </a>
              <button onClick={() => setResult(null)} className="w-full py-2 text-[13px] font-semibold text-medium-gray hover:text-charcoal dark:hover:text-white">{S.back}</button>
            </div>
            {nextTools.length > 0 && (
              <div className="px-5 pb-5">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-medium-gray mb-2">{S.next}</p>
                <div className="grid grid-cols-2 gap-1.5">
                  {nextTools.map((t) => (
                    <Link key={t.href} href={t.href} className="flex items-center gap-2 px-3 py-2 rounded-lg border border-border dark:border-neutral-800 text-[12px] font-semibold hover:border-[#FF5A00]/50 hover:text-[#FF5A00]">
                      {t.icon && <t.icon className="w-3.5 h-3.5 shrink-0" />} <span className="truncate">{t.name}</span>
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
