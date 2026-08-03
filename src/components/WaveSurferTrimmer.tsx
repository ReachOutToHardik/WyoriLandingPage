'use client'

import React, { useEffect, useRef, useState } from 'react'
import WaveSurfer from 'wavesurfer.js'
import RegionsPlugin from 'wavesurfer.js/dist/plugins/regions.js'

interface WaveSurferTrimmerProps {
  audioUrl: string
  fileName?: string
  onRegionChange?: (start: number, end: number) => void
}

export default function WaveSurferTrimmer({ audioUrl, fileName = 'audio_track.mp3', onRegionChange }: WaveSurferTrimmerProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const wavesurferRef = useRef<WaveSurfer | null>(null)
  const regionsRef = useRef<any>(null)

  const [duration, setDuration] = useState(0)
  const [currentTime, setCurrentTime] = useState(0)
  const [regionStart, setRegionStart] = useState(0)
  const [regionEnd, setRegionEnd] = useState(30)

  useEffect(() => {
    if (!containerRef.current || !audioUrl) return

    // Initialize Regions Plugin
    const wsRegions = RegionsPlugin.create()
    regionsRef.current = wsRegions

    // Initialize WaveSurfer
    const ws = WaveSurfer.create({
      container: containerRef.current,
      waveColor: '#10B981', // Emerald green waveform
      progressColor: '#059669',
      cursorColor: '#FFFFFF',
      height: 120,
      barWidth: 2,
      barGap: 1,
      plugins: [wsRegions],
    })

    wavesurferRef.current = ws
    ws.load(audioUrl)

    ws.on('ready', () => {
      const dur = ws.getDuration()
      setDuration(dur)
      setRegionEnd(Math.min(30, dur))

      wsRegions.clearRegions()
      const region = wsRegions.addRegion({
        start: 0,
        end: Math.min(30, dur),
        color: 'rgba(6, 182, 212, 0.3)', // Cyan region mask
        drag: true,
        resize: true,
      })

      if (onRegionChange) {
        onRegionChange(region.start, region.end)
      }
    })

    ws.on('audioprocess', () => {
      setCurrentTime(ws.getCurrentTime())
    })

    wsRegions.on('region-updated', (region: any) => {
      setRegionStart(region.start)
      setRegionEnd(region.end)
      if (onRegionChange) {
        onRegionChange(region.start, region.end)
      }
    })

    const handleAbortError = (event: PromiseRejectionEvent) => {
      if (event?.reason?.name === 'AbortError' || event?.reason?.toString().includes('AbortError')) {
        event.preventDefault()
      }
    }
    window.addEventListener('unhandledrejection', handleAbortError)

    return () => {
      window.removeEventListener('unhandledrejection', handleAbortError)
      try {
        ws.pause()
        ws.unAll()
      } catch (err) {}
    }
  }, [audioUrl])

  const formatTime = (timeInSec: number) => {
    const mins = Math.floor(timeInSec / 60)
    const secs = Math.floor(timeInSec % 60)
    const ms = Math.floor((timeInSec % 1) * 10)
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}.${ms}`
  }

  return (
    <div className="space-y-4">
      {/* Flat Dark Blue Studio Shell */}
      <div className="p-6 bg-[#092244] border border-[#0E3666] rounded-2xl relative overflow-hidden text-cyan-400">
        
        {/* Filename Tag in Center */}
        <div className="text-center mb-2">
          <span className="text-[11px] font-mono font-bold text-cyan-300 px-3 py-1 bg-[#05172E] rounded-full border border-cyan-900/60 inline-block truncate max-w-sm">
            {fileName}
          </span>
        </div>

        {/* Floating Current Time Pill */}
        <div className="absolute top-4 right-6 px-3 py-1 bg-white text-[#092244] font-mono font-black text-xs rounded-full shadow z-20 pointer-events-none">
          {formatTime(currentTime)}
        </div>

        {/* Waveform Canvas & Native WaveSurfer Regions Drag Handles */}
        <div className="pt-6 pb-2 relative">
          {/* Waveform Canvas */}
          <div ref={containerRef} className="w-full relative z-10" />
        </div>

        {/* Bottom Flat Timestamp Telemetry */}
        <div className="flex items-center justify-between text-[11px] font-mono font-bold text-cyan-400 pt-2 border-t border-cyan-900/40">
          <span>00:00.0</span>
          <span>Selected: {formatTime(regionStart)} - {formatTime(regionEnd)}</span>
          <span>{formatTime(duration)}</span>
        </div>
      </div>
    </div>
  )
}
