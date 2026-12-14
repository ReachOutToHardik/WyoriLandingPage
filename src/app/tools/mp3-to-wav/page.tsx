import AudioToolPage, { type AudioToolContent } from '@/components/AudioToolPage'
import { toolMeta } from '@/lib/toolMeta'

const path = '/tools/mp3-to-wav'

export const metadata = toolMeta({
  title: 'MP3 to WAV Converter: Free Online, No Upload',
  description:
    'Convert MP3 to WAV (16-bit, 44.1 kHz) for video editors, DAWs, DJ software and apps that need WAV. Free, in your browser, nothing is uploaded.',
  path,
})

const c: AudioToolContent = {
  path,
  name: 'MP3 to WAV Converter',
  title: 'MP3 to WAV Converter',
  subtitle: 'Get a standard 16-bit, 44.1 kHz WAV from any MP3 for editing software, samplers and apps that only accept WAV.',
  initialTab: 'trim',
  defaultFormat: 'wav',
  intro: {
    heading: 'When you need WAV instead of MP3',
    paragraphs: [
      'Some software works best with, or only accepts, uncompressed WAV: older video editors, samplers and drum machines, DJ software for certain features, voice-over and telephone systems, and many school or work upload portals.',
      'Converting MP3 to WAV gives you a standard 16-bit, 44.1 kHz file that opens everywhere. It will not make the MP3 sound better (the detail MP3 removed cannot come back), but it avoids compatibility problems and further quality loss when you edit and re-export.',
    ],
  },
  steps: [
    { title: 'Add the MP3', body: 'Drop the MP3 onto the box above. You can also trim it first if you only need part of it.' },
    { title: 'Check the format', body: 'WAV is already selected. The output is 16-bit PCM at 44.1 kHz, the most compatible WAV there is.' },
    { title: 'Export WAV', body: 'Press Export WAV and download. Expect about 10 MB per minute of stereo audio.' },
  ],
  extra: {
    heading: 'What you get',
    rows: [
      ['Format', 'WAV, 16-bit PCM'],
      ['Sample rate', '44.1 kHz (CD standard)'],
      ['Channels', 'Stereo, or mono if you choose Mono before exporting'],
      ['Size', 'About 10 MB per minute in stereo, 5 MB in mono'],
      ['Sound quality', 'Identical to the MP3 you started with; converting does not add detail'],
    ],
  },
  useCases: [
    'Import a song into a video editor or DAW that prefers WAV',
    'Load samples into a hardware sampler or drum machine',
    'Upload an on-hold or IVR message to a phone system',
    'Avoid extra MP3 loss when you plan to edit and re-export',
    'Meet a school or work portal that only accepts WAV',
    'Burn an audio CD with software that needs WAV input',
  ],
  faqs: [
    { q: 'Does converting MP3 to WAV improve quality?', a: 'No. It makes a lossless copy of the MP3 as it is. The WAV sounds identical to the MP3; it is just bigger and more compatible with editing software.' },
    { q: 'What WAV settings does this use?', a: '16-bit PCM at 44.1 kHz, stereo by default. Choose Mono in the export options to halve the size for voice recordings.' },
    { q: 'Why is the WAV so much bigger?', a: 'WAV stores every sample uncompressed (about 10 MB per minute in stereo), while MP3 compresses the audio to around 1–2.4 MB per minute.' },
    { q: 'Is the MP3 uploaded?', a: 'No. Conversion happens on your device in the browser.' },
  ],
}

export default function Page() {
  return <AudioToolPage c={c} />
}
