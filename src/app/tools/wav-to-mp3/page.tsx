import AudioToolPage, { type AudioToolContent } from '@/components/AudioToolPage'
import { toolMeta } from '@/lib/toolMeta'

const path = '/tools/wav-to-mp3'

export const metadata = toolMeta({
  title: 'WAV to MP3 Converter: Shrink WAV Files Free Online',
  description:
    'Convert WAV to MP3 and make the file about 7 times smaller with no audible loss at 192 kbps. Free, runs in your browser, nothing is uploaded.',
  path,
})

const c: AudioToolContent = {
  path,
  name: 'WAV to MP3 Converter',
  title: 'WAV to MP3 Converter',
  subtitle: 'Turn big WAV recordings into small MP3s that are easy to send, upload and store. The conversion happens on your device.',
  initialTab: 'trim',
  defaultFormat: 'mp3',
  intro: {
    heading: 'Why convert WAV to MP3',
    paragraphs: [
      'WAV stores audio uncompressed, so a three-minute song is around 30 MB. That is perfect while you are recording or editing, but too big for email (often limited to 25 MB), WhatsApp, or most upload forms.',
      'MP3 at 192 kbps is about 1.4 MB per minute, roughly seven times smaller, and most listeners cannot hear the difference. At 320 kbps it is about 2.4 MB per minute for music you want at the highest MP3 quality.',
    ],
  },
  steps: [
    { title: 'Add the WAV file', body: 'Drop it onto the box above or tap Choose file. 16-bit, 24-bit and 32-bit float WAV files all work.' },
    { title: 'Pick a quality', body: '192 kbps for music, 128 kbps for speech, 320 kbps for the best MP3 quality.' },
    { title: 'Export MP3', body: 'Press Export MP3, listen to the result, then download.' },
  ],
  extra: {
    heading: 'WAV vs MP3 file sizes (stereo, 44.1 kHz)',
    rows: [
      ['WAV (16-bit)', '~10 MB per minute: lossless, for editing and archiving'],
      ['MP3 320 kbps', '~2.4 MB per minute: about 4× smaller'],
      ['MP3 192 kbps', '~1.4 MB per minute: about 7× smaller, the best default'],
      ['MP3 128 kbps', '~1 MB per minute: about 10× smaller, fine for voice'],
    ],
    caption: 'Keep the original WAV if you plan to edit the audio again: every MP3 export throws away some detail.',
  },
  useCases: [
    'Email a recording that is too big as a WAV',
    'Upload a song or podcast where only MP3 is accepted',
    'Free up storage after recording in a DAW or field recorder',
    'Send studio bounces to a client for review',
    'Put WAV sample packs on a phone or MP3 player',
    'Shrink voice recordings from a dictaphone',
  ],
  faqs: [
    { q: 'Will I hear a difference after converting WAV to MP3?', a: 'At 192 kbps or higher, most people cannot tell MP3 apart from the WAV in normal listening. At 128 kbps differences can be noticeable on music but not on speech.' },
    { q: 'How much smaller will my file be?', a: 'About 7 times smaller at 192 kbps and about 4 times smaller at 320 kbps, compared with a standard 16-bit stereo WAV.' },
    { q: 'Is there a file size limit?', a: 'No fixed limit. Very long recordings (over an hour) need a lot of memory, so convert those on a computer rather than a phone.' },
    { q: 'Is the WAV file uploaded?', a: 'No. Everything happens in your browser on your own device.' },
  ],
}

export default function Page() {
  return <AudioToolPage c={c} />
}
