'use client'

import { useState, useRef, useEffect } from 'react'
import Link from 'next/link'
import WyoriFunnelBanner from '@/components/WyoriFunnelBanner'
import { AudioWaveformVisualizer } from '@/components/AudioWaveformVisualizer'
import { Mic, Square, Play, Pause, Download, RefreshCw, Zap, Shield, HelpCircle, Lock, Loader2 } from 'lucide-react'
import { decodeFile, renderAudio, formatBytes } from '@/lib/audioEngine'

export default function VoiceRecorderClient() {
  const [recording, setRecording] = useState(false)
  const [audioUrl, setAudioUrl] = useState<string | null>(null)
  const [recordTime, setRecordTime] = useState(0)
  const [mp3, setMp3] = useState<{ url: string; size: string } | null>(null)
  const [converting, setConverting] = useState(false)
  const [micError, setMicError] = useState('')

  const mediaRecorderRef = useRef<MediaRecorder | null>(null)
  const audioChunksRef = useRef<Blob[]>([])
  const timerRef = useRef<any>(null)

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true })
      mediaRecorderRef.current = new MediaRecorder(stream)
      audioChunksRef.current = []

      mediaRecorderRef.current.ondataavailable = (e) => {
        if (e.data.size > 0) audioChunksRef.current.push(e.data)
      }

      mediaRecorderRef.current.onstop = () => {
        // The browser records WebM/Opus (or MP4 on Safari): keep it for the preview,
        // then convert it to a real MP3 for the download.
        const raw = new Blob(audioChunksRef.current, { type: mediaRecorderRef.current?.mimeType || 'audio/webm' })
        setAudioUrl(URL.createObjectURL(raw))
        setConverting(true)
        decodeFile(new File([raw], 'recording', { type: raw.type }))
          .then((buf) => renderAudio(buf, { start: 0, end: buf.duration, speed: 1, semitones: 0, gainPercent: 100, bassDb: 0, reverse: false, fadeIn: 0, fadeOut: 0, format: 'mp3', bitrate: 128 }))
          .then((blob) => setMp3({ url: URL.createObjectURL(blob), size: formatBytes(blob.size) }))
          .catch(() => setMp3(null))
          .finally(() => setConverting(false))
      }

      setMp3(null)
      setMicError('')
      mediaRecorderRef.current.start()
      setRecording(true)
      setRecordTime(0)

      timerRef.current = setInterval(() => {
        setRecordTime((t) => t + 1)
      }, 1000)
    } catch (err) {
      setMicError('Microphone access was blocked. Allow the microphone for this site in your browser settings, then try again.')
    }
  }

  const stopRecording = () => {
    if (mediaRecorderRef.current && recording) {
      mediaRecorderRef.current.stop()
      mediaRecorderRef.current.stream.getTracks().forEach((t) => t.stop())
      setRecording(false)
      clearInterval(timerRef.current)
    }
  }

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`
  }

  return (
    <div className="bg-bg-page text-charcoal dark:text-white min-h-screen transition-colors">
      <section className="pt-20 pb-14 px-6 text-center border-b border-border dark:border-neutral-800/40 relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[550px] h-[300px] bg-[#FF5A00]/10 rounded-full blur-[140px] pointer-events-none" />

        <div className="max-w-4xl mx-auto space-y-4 relative z-10">
          <div className="flex items-center justify-center gap-2 text-xs font-semibold text-medium-gray dark:text-neutral-400">
            <Link href="/tools" className="hover:text-[#FF5A00] transition-colors">Tools</Link>
            <span>/</span>
            <span className="text-charcoal dark:text-white">Voice Recorder</span>
          </div>

          <h1 className="text-4xl md:text-6xl font-serif font-extrabold tracking-tight text-charcoal dark:text-white leading-tight">
            Free Online Voice Recorder
          </h1>
          <p className="text-base md:text-lg text-medium-gray dark:text-neutral-400 max-w-2xl mx-auto leading-relaxed">
            Record your microphone in the browser and download a real MP3. Nothing is uploaded.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-6 text-xs text-medium-gray dark:text-neutral-400 pt-2">
            <span className="flex items-center gap-1.5 font-semibold">
              <Shield className="w-4 h-4 text-[#FF5A00]" />
              100% Private (No File Uploads)
            </span>
            <span className="flex items-center gap-1.5 font-semibold">
              <Zap className="w-4 h-4 text-[#FF5A00]" />
              Instant Browser Recording
            </span>
          </div>
        </div>
      </section>

      <section className="py-14 px-6">
        <div className="max-w-3xl mx-auto bg-card-bg border border-border dark:border-neutral-800 rounded-3xl p-8 md:p-12 shadow-xl text-center space-y-8">
          {/* Animated Waveform Canvas */}
          <div className="p-6 bg-light-gray/40 dark:bg-neutral-900/60 rounded-2xl border border-border dark:border-neutral-800">
            <AudioWaveformVisualizer isPlaying={recording} />
            <p className="text-3xl font-mono font-extrabold text-[#FF5A00] mt-4">{formatTime(recordTime)}</p>
          </div>

          {/* Record Controls */}
          <div className="flex items-center justify-center gap-4">
            {!recording ? (
              <button
                onClick={startRecording}
                className="group px-8 py-4 bg-[#FF5A00] hover:bg-[#E65100] text-white font-bold rounded-2xl text-sm transition-all flex items-center gap-3 shadow-[0_4px_20px_rgba(255,90,0,0.3)] hover:-translate-y-0.5"
              >
                <Mic className="w-5 h-5 group-hover:scale-110 transition-transform" />
                <span>Start Recording</span>
              </button>
            ) : (
              <button
                onClick={stopRecording}
                className="px-8 py-4 bg-red-600 hover:bg-red-700 text-white font-bold rounded-2xl text-sm transition-all flex items-center gap-3 shadow-lg animate-pulse"
              >
                <Square className="w-5 h-5 fill-current" />
                <span>Stop Recording</span>
              </button>
            )}
          </div>

          {micError && <p role="alert" className="text-sm text-red-600 dark:text-red-400">{micError}</p>}

          {/* Download & Preview */}
          {audioUrl && !recording && (
            <div className="p-6 bg-light-gray/60 dark:bg-neutral-900/80 border border-border dark:border-neutral-800 rounded-2xl space-y-4">
              <audio src={audioUrl} controls className="w-full" />
              <div className="flex justify-center gap-3">
                {converting ? (
                  <span className="px-6 py-3 rounded-xl text-xs font-bold flex items-center gap-2 text-[#FF5A00] bg-[#FF5A00]/10">
                    <Loader2 className="w-4 h-4 animate-spin" /> Making MP3…
                  </span>
                ) : mp3 ? (
                  <a
                    href={mp3.url}
                    download="voice_recording.mp3"
                    className="px-6 py-3 bg-[#FF5A00] text-white font-bold rounded-xl text-xs flex items-center gap-2 hover:bg-[#E65100] transition-colors"
                  >
                    <Download className="w-4 h-4" />
                    Download MP3 ({mp3.size})
                  </a>
                ) : (
                  <a
                    href={audioUrl}
                    download={`voice_recording.${(mediaRecorderRef.current?.mimeType || '').includes('mp4') ? 'm4a' : 'webm'}`}
                    className="px-6 py-3 bg-[#FF5A00] text-white font-bold rounded-xl text-xs flex items-center gap-2 hover:bg-[#E65100] transition-colors"
                  >
                    <Download className="w-4 h-4" />
                    Download recording
                  </a>
                )}
              </div>
            </div>
          )}
        </div>

        <div className="max-w-4xl mx-auto">
          <WyoriFunnelBanner toolName="Voice Recorder" />
        </div>
      </section>
    </div>
  )
}

