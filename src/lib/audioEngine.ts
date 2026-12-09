'use client'

/**
 * Wyori audio engine — everything runs locally in the browser.
 *
 * Pipeline: decode -> slice (trim) -> reverse -> time-stretch (WSOLA, keeps pitch)
 *           -> resample for pitch shift -> gain / bass / limiter / fades -> encode (MP3 or WAV)
 */

export type OutputFormat = 'mp3' | 'wav'

export interface RenderOptions {
  start: number // seconds
  end: number // seconds
  speed: number // 0.25 – 4, tempo factor (pitch preserved)
  semitones: number // -12 – +12, pitch shift (tempo preserved)
  gainPercent: number // 100 = unchanged
  bassDb: number // 0 = off, low-shelf boost at 100 Hz
  reverse: boolean
  mono?: boolean // mix down to one channel
  fadeIn: number // seconds, 0 = off
  fadeOut: number // seconds, 0 = off
  format: OutputFormat
  bitrate: number // kbps, MP3 only
}

export const DEFAULT_RENDER: Omit<RenderOptions, 'start' | 'end'> = {
  speed: 1,
  semitones: 0,
  gainPercent: 100,
  bassDb: 0,
  reverse: false,
  fadeIn: 0,
  fadeOut: 0,
  format: 'mp3',
  bitrate: 192,
}

const OUTPUT_SAMPLE_RATE = 44100

type Progress = (stage: string, pct: number) => void

const nextFrame = () => new Promise<void>((r) => setTimeout(r, 0))

export async function decodeFile(file: File): Promise<AudioBuffer> {
  const Ctx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext
  const ctx = new Ctx()
  try {
    const data = await file.arrayBuffer()
    return await ctx.decodeAudioData(data)
  } finally {
    ctx.close().catch(() => {})
  }
}

/**
 * WSOLA time-stretch. rate > 1 = faster/shorter, rate < 1 = slower/longer.
 * Pitch is unchanged. Alignment is searched on a decimated mono mix to stay fast.
 */
async function timeStretch(
  channels: Float32Array[],
  rate: number,
  sampleRate: number,
  onProgress?: (pct: number) => void
): Promise<Float32Array[]> {
  if (Math.abs(rate - 1) < 1e-3) return channels

  const inLen = channels[0].length
  const Hs = Math.round(sampleRate * 0.025) // synthesis hop, 25 ms
  const N = Hs * 2 // frame length, 50 ms (50% overlap)
  const Ha = Hs * rate // analysis hop
  const tol = Math.round(sampleRate * 0.012) // ±12 ms alignment search
  const DEC = 4 // decimation for the coarse search

  // mono mix for alignment
  const mono = new Float32Array(inLen)
  for (const ch of channels) for (let i = 0; i < inLen; i++) mono[i] += ch[i] / channels.length

  const window = new Float32Array(N)
  for (let n = 0; n < N; n++) window[n] = 0.5 - 0.5 * Math.cos((2 * Math.PI * n) / N)

  const outLen = Math.ceil(inLen / rate) + N
  const out = channels.map(() => new Float32Array(outLen))
  const norm = new Float32Array(outLen)

  const frames = Math.floor((inLen - N - tol) / Ha)
  let prev = 0

  const corr = (a: number, b: number, len: number, step: number) => {
    let s = 0
    for (let i = 0; i < len; i += step) s += mono[a + i] * mono[b + i]
    return s
  }

  for (let k = 0; k <= frames; k++) {
    const outPos = k * Hs
    const nominal = Math.round(k * Ha)
    let best = nominal

    if (k > 0) {
      const target = prev + Hs // natural continuation of the previous frame
      if (target + Hs < inLen) {
        const lo = Math.max(0, nominal - tol)
        const hi = Math.min(inLen - N - 1, nominal + tol)
        let bestScore = -Infinity
        for (let c = lo; c <= hi; c += DEC) {
          const s = corr(c, target, Hs, DEC)
          if (s > bestScore) {
            bestScore = s
            best = c
          }
        }
        // refine around the coarse winner at full resolution
        const rLo = Math.max(lo, best - DEC)
        const rHi = Math.min(hi, best + DEC)
        bestScore = -Infinity
        for (let c = rLo; c <= rHi; c++) {
          const s = corr(c, target, Hs, 2)
          if (s > bestScore) {
            bestScore = s
            best = c
          }
        }
      }
    }

    if (best + N > inLen) break
    for (let c = 0; c < channels.length; c++) {
      const src = channels[c]
      const dst = out[c]
      for (let n = 0; n < N; n++) dst[outPos + n] += src[best + n] * window[n]
    }
    for (let n = 0; n < N; n++) norm[outPos + n] += window[n]
    prev = best

    if (k % 400 === 0) {
      onProgress?.(k / Math.max(1, frames))
      await nextFrame()
    }
  }

  const finalLen = Math.min(outLen, Math.round(inLen / rate))
  return out.map((ch) => {
    const res = new Float32Array(finalLen)
    for (let i = 0; i < finalLen; i++) res[i] = norm[i] > 1e-3 ? ch[i] / norm[i] : ch[i]
    return res
  })
}

function encodeWav(channels: Float32Array[], sampleRate: number): Blob {
  const numCh = channels.length
  const len = channels[0].length
  const buffer = new ArrayBuffer(44 + len * numCh * 2)
  const view = new DataView(buffer)
  const writeStr = (o: number, s: string) => {
    for (let i = 0; i < s.length; i++) view.setUint8(o + i, s.charCodeAt(i))
  }
  writeStr(0, 'RIFF')
  view.setUint32(4, 36 + len * numCh * 2, true)
  writeStr(8, 'WAVE')
  writeStr(12, 'fmt ')
  view.setUint32(16, 16, true)
  view.setUint16(20, 1, true)
  view.setUint16(22, numCh, true)
  view.setUint32(24, sampleRate, true)
  view.setUint32(28, sampleRate * numCh * 2, true)
  view.setUint16(32, numCh * 2, true)
  view.setUint16(34, 16, true)
  writeStr(36, 'data')
  view.setUint32(40, len * numCh * 2, true)
  let pos = 44
  for (let i = 0; i < len; i++) {
    for (let c = 0; c < numCh; c++) {
      const s = Math.max(-1, Math.min(1, channels[c][i]))
      view.setInt16(pos, s < 0 ? s * 0x8000 : s * 0x7fff, true)
      pos += 2
    }
  }
  return new Blob([buffer], { type: 'audio/wav' })
}

function toInt16(src: Float32Array): Int16Array {
  const out = new Int16Array(src.length)
  for (let i = 0; i < src.length; i++) {
    const s = Math.max(-1, Math.min(1, src[i]))
    out[i] = s < 0 ? s * 0x8000 : s * 0x7fff
  }
  return out
}

async function encodeMp3(
  channels: Float32Array[],
  sampleRate: number,
  kbps: number,
  onProgress?: (pct: number) => void
): Promise<Blob> {
  const { Mp3Encoder } = await import('@breezystack/lamejs')
  const stereo = channels.length > 1
  const encoder = new Mp3Encoder(stereo ? 2 : 1, sampleRate, kbps)
  const left = toInt16(channels[0])
  const right = stereo ? toInt16(channels[1]) : undefined
  const chunks: Uint8Array[] = []
  const block = 1152 * 20
  for (let i = 0; i < left.length; i += block) {
    const l = left.subarray(i, i + block)
    const buf = right ? encoder.encodeBuffer(l, right.subarray(i, i + block)) : encoder.encodeBuffer(l)
    if (buf.length) chunks.push(new Uint8Array(buf))
    if ((i / block) % 25 === 0) {
      onProgress?.(i / left.length)
      await nextFrame()
    }
  }
  const end = encoder.flush()
  if (end.length) chunks.push(new Uint8Array(end))
  return new Blob(chunks as BlobPart[], { type: 'audio/mpeg' })
}

export async function renderAudio(source: AudioBuffer, opts: RenderOptions, onProgress?: Progress): Promise<Blob> {
  const sr = source.sampleRate
  const start = Math.max(0, Math.min(opts.start, source.duration))
  const end = Math.max(start + 0.05, Math.min(opts.end || source.duration, source.duration))
  const s0 = Math.floor(start * sr)
  const s1 = Math.floor(end * sr)

  // 1. Trim (copy so we never mutate the decoded source)
  onProgress?.('Preparing audio', 0.02)
  let channels: Float32Array[] = []
  const numCh = Math.min(2, source.numberOfChannels)
  for (let c = 0; c < numCh; c++) channels.push(source.getChannelData(c).slice(s0, s1))

  // 2. Mono mix-down
  if (opts.mono && channels.length > 1) {
    const m = new Float32Array(channels[0].length)
    for (let i = 0; i < m.length; i++) m[i] = (channels[0][i] + channels[1][i]) / 2
    channels = [m]
  }

  // 3. Reverse
  if (opts.reverse) channels.forEach((ch) => ch.reverse())

  // 3. Tempo + pitch. Stretch so that, after resampling by `pitchRatio`, the tempo is `speed`.
  const pitchRatio = Math.pow(2, opts.semitones / 12)
  const stretchRate = opts.speed / pitchRatio
  if (Math.abs(stretchRate - 1) > 1e-3) {
    onProgress?.('Changing tempo', 0.05)
    channels = await timeStretch(channels, stretchRate, sr, (p) => onProgress?.('Changing tempo', 0.05 + p * 0.4))
  }

  // 4. Offline render: pitch resample + gain + bass + limiter + fades, at 44.1 kHz
  onProgress?.('Applying effects', 0.47)
  await nextFrame()
  const inBuffer = new AudioBuffer({ numberOfChannels: channels.length, length: channels[0].length, sampleRate: sr })
  channels.forEach((ch, i) => inBuffer.copyToChannel(ch as Float32Array<ArrayBuffer>, i))

  const outDuration = inBuffer.duration / pitchRatio
  const outFrames = Math.max(1, Math.ceil(outDuration * OUTPUT_SAMPLE_RATE))
  const ctx = new OfflineAudioContext(channels.length, outFrames, OUTPUT_SAMPLE_RATE)
  const src = ctx.createBufferSource()
  src.buffer = inBuffer
  src.playbackRate.value = pitchRatio

  let node: AudioNode = src

  if (opts.bassDb > 0) {
    const bass = ctx.createBiquadFilter()
    bass.type = 'lowshelf'
    bass.frequency.value = 110
    bass.gain.value = opts.bassDb
    node.connect(bass)
    node = bass
  }

  const gain = ctx.createGain()
  const g = Math.max(0, opts.gainPercent / 100)
  gain.gain.setValueAtTime(g, 0)
  if (opts.fadeIn > 0) {
    const d = Math.min(opts.fadeIn, outDuration / 2)
    gain.gain.setValueAtTime(0, 0)
    gain.gain.linearRampToValueAtTime(g, d)
  }
  if (opts.fadeOut > 0) {
    const d = Math.min(opts.fadeOut, outDuration / 2)
    gain.gain.setValueAtTime(g, Math.max(0, outDuration - d))
    gain.gain.linearRampToValueAtTime(0, outDuration)
  }
  node.connect(gain)
  node = gain

  // Boosting volume or bass can clip: a fast limiter keeps it loud but clean.
  if (g > 1 || opts.bassDb > 0) {
    const limiter = ctx.createDynamicsCompressor()
    limiter.threshold.value = -1.5
    limiter.knee.value = 0
    limiter.ratio.value = 20
    limiter.attack.value = 0.002
    limiter.release.value = 0.12
    node.connect(limiter)
    node = limiter
  }

  node.connect(ctx.destination)
  src.start(0)
  const rendered = await ctx.startRendering()
  const outChannels: Float32Array[] = []
  for (let c = 0; c < rendered.numberOfChannels; c++) outChannels.push(rendered.getChannelData(c))

  // Safety net: if anything still peaks above full scale (limiter attack, makeup gain), scale it down
  // so the exported file never clips.
  if (g > 1 || opts.bassDb > 0 || Math.abs(pitchRatio - 1) > 1e-3 || Math.abs(stretchRate - 1) > 1e-3) {
    let peak = 0
    for (const ch of outChannels) for (let i = 0; i < ch.length; i++) { const a = Math.abs(ch[i]); if (a > peak) peak = a }
    const ceiling = 0.98
    if (peak > ceiling) {
      const k = ceiling / peak
      for (const ch of outChannels) for (let i = 0; i < ch.length; i++) ch[i] *= k
    }
  }

  // 5. Encode
  if (opts.format === 'wav') {
    onProgress?.('Saving WAV', 0.95)
    await nextFrame()
    return encodeWav(outChannels, OUTPUT_SAMPLE_RATE)
  }
  onProgress?.('Encoding MP3', 0.55)
  return encodeMp3(outChannels, OUTPUT_SAMPLE_RATE, opts.bitrate, (p) => onProgress?.('Encoding MP3', 0.55 + p * 0.44))
}

/** Warm the MP3 encoder chunk so Export starts instantly. */
export const preloadEncoder = () => import('@breezystack/lamejs').catch(() => {})

export function formatBytes(bytes: number): string {
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(0)} KB`
  return `${(bytes / 1024 / 1024).toFixed(2)} MB`
}
