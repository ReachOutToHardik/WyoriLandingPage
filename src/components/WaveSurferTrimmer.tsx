'use client'

import React, { useEffect, useRef, useState, useCallback } from 'react'
import WaveSurfer from 'wavesurfer.js'
import RegionsPlugin from 'wavesurfer.js/dist/plugins/regions.js'
import {
  Play,
  Pause,
  RotateCcw,
  Repeat,
  Volume2,
  VolumeX,
  ZoomIn,
  ZoomOut,
  Scissors,
} from 'lucide-react'

interface WaveSurferTrimmerProps {
  audioUrl: string
  fileName?: string
  startSec: number
  endSec: number
  volumeGain?: number
  audioSpeed?: number
  onRegionChange?: (start: number, end: number) => void
  onCurrentTimeChange?: (time: number) => void
}

export default function WaveSurferTrimmer({
  audioUrl,
  fileName = 'audio_track.mp3',
  startSec,
  endSec,
  volumeGain = 100,
  audioSpeed = 1.0,
  onRegionChange,
  onCurrentTimeChange,
}: WaveSurferTrimmerProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const wavesurferRef = useRef<WaveSurfer | null>(null)
  const regionsRef = useRef<any>(null)
  const activeRegionRef = useRef<any>(null)

  const [duration, setDuration] = useState<number>(0)
  const [currentTime, setCurrentTime] = useState<number>(0)
  const [isPlaying, setIsPlaying] = useState<boolean>(false)
  const [isLooping, setIsLooping] = useState<boolean>(false)
  const [isMuted, setIsMuted] = useState<boolean>(false)
  const [previewVol, setPreviewVol] = useState<number>(100)
  const [zoomLevel, setZoomLevel] = useState<number>(0)
  const [isReady, setIsReady] = useState<boolean>(false)

  const isLoopingRef = useRef<boolean>(false)
  isLoopingRef.current = isLooping

  // Format seconds to mm:ss.ms
  const formatTime = (timeInSec: number) => {
    if (isNaN(timeInSec) || timeInSec < 0) timeInSec = 0
    const mins = Math.floor(timeInSec / 60)
    const secs = Math.floor(timeInSec % 60)
    const ms = Math.floor((timeInSec % 1) * 10)
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}.${ms}`
  }

  // Initialize WaveSurfer
  useEffect(() => {
    if (!containerRef.current || !audioUrl) return

    setIsReady(false)
    setIsPlaying(false)

    const isDark = typeof document !== 'undefined' && document.documentElement.classList.contains('dark')

    const wsRegions = RegionsPlugin.create()
    regionsRef.current = wsRegions

    const ws = WaveSurfer.create({
      container: containerRef.current,
      waveColor: isDark ? '#27272a' : '#cbd5e1',
      progressColor: '#FF5A00',
      cursorColor: '#FF5A00',
      cursorWidth: 2,
      height: 120,
      barWidth: 3,
      barGap: 2,
      barRadius: 3,
      normalize: true,
      plugins: [wsRegions],
    })

    wavesurferRef.current = ws

    // Catch abort promise rejection to prevent Next.js overlay during hot reload / remount
    ws.load(audioUrl).catch((err: any) => {
      const errStr = String(err?.message || err || '')
      if (
        err?.name === 'AbortError' ||
        errStr.includes('aborted') ||
        errStr.includes('AbortError') ||
        errStr.includes('signal is aborted')
      ) {
        return
      }
      console.warn('WaveSurfer load error:', err)
    })

    ws.on('ready', () => {
      const dur = ws.getDuration()
      setDuration(dur)
      setIsReady(true)

      const initialStart = startSec > 0 ? startSec : 0
      const initialEnd = endSec > 0 && endSec <= dur ? endSec : Math.min(dur, 30)

      wsRegions.clearRegions()
      const region = wsRegions.addRegion({
        start: initialStart,
        end: initialEnd,
        color: 'rgba(255, 90, 0, 0.18)',
        drag: true,
        resize: true,
      })

      activeRegionRef.current = region

      if (onRegionChange) {
        onRegionChange(initialStart, initialEnd)
      }
    })

    ws.on('play', () => setIsPlaying(true))
    ws.on('pause', () => setIsPlaying(false))

    ws.on('timeupdate', (time) => {
      setCurrentTime(time)
      if (onCurrentTimeChange) {
        onCurrentTimeChange(time)
      }

      if (isLoopingRef.current && activeRegionRef.current) {
        if (time >= activeRegionRef.current.end) {
          ws.setTime(activeRegionRef.current.start)
        }
      }
    })

    ws.on('finish', () => {
      if (isLoopingRef.current && activeRegionRef.current) {
        ws.setTime(activeRegionRef.current.start)
        ws.play()
      } else {
        setIsPlaying(false)
      }
    })

    wsRegions.on('region-updated', (region: any) => {
      activeRegionRef.current = region
      if (onRegionChange) {
        onRegionChange(region.start, region.end)
      }
    })

    const handleAbortError = (event: PromiseRejectionEvent) => {
      const reasonStr = String(event?.reason?.message || event?.reason || '')
      if (
        event?.reason?.name === 'AbortError' ||
        reasonStr.includes('AbortError') ||
        reasonStr.includes('aborted') ||
        reasonStr.includes('signal is aborted')
      ) {
        event.preventDefault()
      }
    }
    window.addEventListener('unhandledrejection', handleAbortError)

    return () => {
      try {
        ws.pause()
        ws.unAll()
        ws.destroy()
      } catch (err) {}
      setTimeout(() => {
        window.removeEventListener('unhandledrejection', handleAbortError)
      }, 500)
    }
  }, [audioUrl])

  // Sync external startSec and endSec changes back into WaveSurfer region
  useEffect(() => {
    if (!activeRegionRef.current || !isReady) return
    const region = activeRegionRef.current
    const diffStart = Math.abs(region.start - startSec)
    const diffEnd = Math.abs(region.end - endSec)

    if (diffStart > 0.05 || diffEnd > 0.05) {
      region.setOptions({
        start: Math.max(0, startSec),
        end: Math.min(duration || 9999, endSec),
      })
    }
  }, [startSec, endSec, duration, isReady])

  // Sync volume gain and preview volume
  useEffect(() => {
    if (!wavesurferRef.current) return
    if (isMuted) {
      wavesurferRef.current.setVolume(0)
    } else {
      const vol = Math.min(1, Math.max(0, (previewVol / 100) * Math.min(1.5, volumeGain / 100)))
      wavesurferRef.current.setVolume(vol)
    }
  }, [volumeGain, previewVol, isMuted])

  // Sync playback rate
  useEffect(() => {
    if (!wavesurferRef.current) return
    try {
      wavesurferRef.current.setPlaybackRate(audioSpeed, true)
    } catch (err) {}
  }, [audioSpeed])

  // Play / Pause toggle
  const togglePlay = useCallback(() => {
    if (!wavesurferRef.current) return
    const ws = wavesurferRef.current
    if (ws.isPlaying()) {
      ws.pause()
    } else {
      const cur = ws.getCurrentTime()
      const reg = activeRegionRef.current
      if (reg) {
        if (cur >= reg.end - 0.05 || cur < reg.start - 0.05) {
          ws.setTime(reg.start)
        }
      }
      ws.play()
    }
  }, [])

  // Play selection only
  const playSelection = () => {
    if (!wavesurferRef.current || !activeRegionRef.current) return
    const ws = wavesurferRef.current
    ws.setTime(activeRegionRef.current.start)
    ws.play()
  }

  // Rewind to region start
  const rewindToStart = () => {
    if (!wavesurferRef.current) return
    const target = activeRegionRef.current ? activeRegionRef.current.start : 0
    wavesurferRef.current.setTime(target)
  }

  // Zoom control
  const handleZoom = (delta: number) => {
    if (!wavesurferRef.current) return
    const nextZoom = Math.max(0, Math.min(200, zoomLevel + delta))
    setZoomLevel(nextZoom)
    wavesurferRef.current.zoom(nextZoom)
  }

  // Global Keyboard Shortcuts (Spacebar to play/pause!)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null
      const tagName = target?.tagName?.toLowerCase()
      if (tagName === 'input' || tagName === 'textarea' || target?.isContentEditable) {
        return
      }

      if (e.code === 'Space') {
        e.preventDefault()
        togglePlay()
      } else if (e.code === 'KeyL') {
        e.preventDefault()
        setIsLooping((prev) => !prev)
      } else if (e.code === 'ArrowLeft') {
        e.preventDefault()
        if (wavesurferRef.current) {
          wavesurferRef.current.setTime(Math.max(0, wavesurferRef.current.getCurrentTime() - 1))
        }
      } else if (e.code === 'ArrowRight') {
        e.preventDefault()
        if (wavesurferRef.current) {
          wavesurferRef.current.setTime(Math.min(duration, wavesurferRef.current.getCurrentTime() + 1))
        }
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [togglePlay, duration])

  const regionLength = Math.max(0, endSec - startSec)

  return (
    <div className="space-y-4">
      {/* Outer Studio Shell - Beautiful Wyori Theme */}
      <div className="bg-neutral-50/80 dark:bg-[#050811] border border-border/80 dark:border-neutral-800/80 rounded-2xl p-5 md:p-6 transition-colors relative">
        {/* Waveform Telemetry Header */}
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4 text-xs">
          {/* Live Playhead Indicator */}
          <div className="flex items-center gap-2">
            <span className={`w-2 h-2 rounded-full ${isPlaying ? 'bg-emerald-500 animate-pulse' : 'bg-[#FF5A00]'}`} />
            <span className="font-mono font-bold text-charcoal dark:text-white text-sm">
              {formatTime(currentTime)}
            </span>
            <span className="text-medium-gray dark:text-neutral-400 font-mono text-xs">
              / {formatTime(duration)}
            </span>
          </div>

          {/* Region Duration Badge */}
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-white dark:bg-neutral-900/90 border border-border/70 dark:border-neutral-800 rounded-full font-mono text-xs font-semibold text-charcoal dark:text-white shadow-xs">
            <Scissors className="w-3 h-3 text-[#FF5A00]" />
            <span>Cut: {formatTime(startSec)} → {formatTime(endSec)}</span>
            <span className="text-[#FF5A00] font-bold">({regionLength.toFixed(2)}s)</span>
          </div>

          {/* Zoom Buttons */}
          <div className="flex items-center gap-1.5 bg-white dark:bg-neutral-900 border border-border/70 dark:border-neutral-800 rounded-xl p-1 shadow-xs">
            <button
              onClick={() => handleZoom(-20)}
              disabled={zoomLevel <= 0}
              className="p-1 rounded-lg text-medium-gray hover:text-charcoal dark:hover:text-white hover:bg-neutral-100 dark:hover:bg-neutral-800 disabled:opacity-30 transition-colors"
              title="Zoom out"
            >
              <ZoomOut className="w-3.5 h-3.5" />
            </button>
            <span className="text-[10px] font-mono font-bold text-medium-gray px-1">
              {zoomLevel > 0 ? `${zoomLevel}px` : 'Fit'}
            </span>
            <button
              onClick={() => handleZoom(20)}
              disabled={zoomLevel >= 200}
              className="p-1 rounded-lg text-medium-gray hover:text-charcoal dark:hover:text-white hover:bg-neutral-100 dark:hover:bg-neutral-800 disabled:opacity-30 transition-colors"
              title="Zoom in"
            >
              <ZoomIn className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Waveform Canvas Area */}
        <div className="bg-white dark:bg-[#070b16] border border-border/70 dark:border-neutral-800 rounded-xl p-4 relative overflow-hidden shadow-inner">
          <div ref={containerRef} className="w-full relative z-10 cursor-pointer" />
        </div>

        {/* Transport Controls Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 mt-6 pt-5 border-t border-border/60 dark:border-neutral-800/80">
          {/* Left: Secondary actions */}
          <div className="flex items-center gap-2">
            <button
              onClick={rewindToStart}
              className="px-3 py-2 bg-white dark:bg-neutral-900 hover:bg-neutral-100 dark:hover:bg-neutral-800 border border-border/70 dark:border-neutral-800 rounded-xl text-xs font-semibold text-charcoal dark:text-white flex items-center gap-1.5 transition-all active:scale-95 shadow-xs"
              title="Return to cut start"
            >
              <RotateCcw className="w-3.5 h-3.5 text-medium-gray dark:text-neutral-400" />
              <span className="hidden sm:inline">To Start</span>
            </button>

            <button
              onClick={playSelection}
              className="px-3 py-2 bg-white dark:bg-neutral-900 hover:bg-[#FF5A00]/10 hover:border-[#FF5A00]/30 border border-border/70 dark:border-neutral-800 rounded-xl text-xs font-semibold text-charcoal dark:text-white flex items-center gap-1.5 transition-all active:scale-95 shadow-xs group"
              title="Play only the selected trim cut"
            >
              <Scissors className="w-3.5 h-3.5 text-[#FF5A00]" />
              <span>Play Cut</span>
            </button>
          </div>

          {/* Center: BIG MAIN PLAY/PAUSE BUTTON */}
          <div className="flex items-center gap-3">
            <button
              onClick={togglePlay}
              className="group relative w-12 h-12 rounded-full bg-[#FF5A00] hover:bg-[#E65100] text-white flex items-center justify-center shadow-lg shadow-[#FF5A00]/25 transition-all hover:scale-105 active:scale-95"
              title={isPlaying ? 'Pause (Space)' : 'Play (Space)'}
            >
              {isPlaying ? (
                <Pause className="w-5 h-5 fill-current" />
              ) : (
                <Play className="w-5 h-5 fill-current translate-x-0.5" />
              )}
            </button>
          </div>

          {/* Right: Loop toggle & Preview Volume */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => setIsLooping(!isLooping)}
              className={`px-3 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-all active:scale-95 shadow-xs ${
                isLooping
                  ? 'bg-[#FF5A00]/15 border border-[#FF5A00] text-[#FF5A00] font-bold'
                  : 'bg-white dark:bg-neutral-900 border border-border/70 dark:border-neutral-800 text-medium-gray hover:text-charcoal dark:hover:text-white'
              }`}
              title="Toggle loop playback (L)"
            >
              <Repeat className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Loop</span>
            </button>

            <div className="flex items-center gap-2 bg-white dark:bg-neutral-900 border border-border/70 dark:border-neutral-800 rounded-xl px-2.5 py-1.5 shadow-xs">
              <button
                onClick={() => setIsMuted(!isMuted)}
                className="text-medium-gray hover:text-charcoal dark:hover:text-white transition-colors"
                title={isMuted ? 'Unmute' : 'Mute'}
              >
                {isMuted ? <VolumeX className="w-4 h-4 text-red-500" /> : <Volume2 className="w-4 h-4" />}
              </button>
              <input
                type="range"
                min="0"
                max="100"
                value={isMuted ? 0 : previewVol}
                onChange={(e) => {
                  setPreviewVol(Number(e.target.value))
                  if (isMuted) setIsMuted(false)
                }}
                className="w-16 h-1.5 bg-neutral-200 dark:bg-neutral-800 accent-[#FF5A00] rounded-lg cursor-pointer"
                title="Preview listening volume"
              />
            </div>
          </div>
        </div>

        {/* Keyboard Shortcuts Hint Pill */}
        <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1 mt-4 pt-3 border-t border-border/40 dark:border-neutral-800/40 text-[11px] text-medium-gray dark:text-neutral-400 font-medium">
          <span className="flex items-center gap-1">
            <kbd className="px-1.5 py-0.5 bg-white dark:bg-neutral-900 border border-border dark:border-neutral-800 rounded text-[10px] font-mono font-bold text-charcoal dark:text-white shadow-2xs">SPACE</kbd>
            <span>Play / Pause</span>
          </span>
          <span>•</span>
          <span className="flex items-center gap-1">
            <kbd className="px-1.5 py-0.5 bg-white dark:bg-neutral-900 border border-border dark:border-neutral-800 rounded text-[10px] font-mono font-bold text-charcoal dark:text-white shadow-2xs">L</kbd>
            <span>Loop Cut</span>
          </span>
          <span>•</span>
          <span className="flex items-center gap-1">
            <kbd className="px-1.5 py-0.5 bg-white dark:bg-neutral-900 border border-border dark:border-neutral-800 rounded text-[10px] font-mono font-bold text-charcoal dark:text-white shadow-2xs">← / →</kbd>
            <span>Seek 1s</span>
          </span>
          <span>•</span>
          <span>Drag orange handles to trim</span>
        </div>
      </div>
    </div>
  )
}
