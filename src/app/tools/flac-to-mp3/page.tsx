import AudioToolPage, { type AudioToolContent } from '@/components/AudioToolPage'
import { toolMeta } from '@/lib/toolMeta'

const path = '/tools/flac-to-mp3'

export const metadata = toolMeta({
  title: 'FLAC to MP3 Converter: Free, In Your Browser',
  description:
    'Convert FLAC to MP3 at 192 or 320 kbps so your music plays in the car, on older phones and in any app. Free, nothing is uploaded.',
  path,
})

const c: AudioToolContent = {
  path,
  name: 'FLAC to MP3 Converter',
  title: 'FLAC to MP3 Converter',
  subtitle: 'Make lossless FLAC music play everywhere by converting it to MP3. Pick 320 kbps to keep it sounding as close to the original as MP3 allows.',
  initialTab: 'trim',
  defaultFormat: 'mp3',
  intro: {
    heading: 'Why convert FLAC to MP3',
    paragraphs: [
      'FLAC is lossless: it keeps every detail of the original recording while being about half the size of a WAV. It is the format of choice for music collections and hi-res downloads, but many car stereos, older phones, smart speakers and apps do not play it.',
      'Converting to MP3 at 320 kbps keeps the music sounding excellent while cutting the size to roughly 2.4 MB per minute, so a whole album fits comfortably on a phone or USB stick.',
    ],
  },
  steps: [
    { title: 'Add the FLAC file', body: 'Drop a .flac file onto the box above. Chrome, Edge, Firefox and Safari can all read FLAC.' },
    { title: 'Choose 320 kbps', body: 'For music, 320 kbps is the best MP3 quality. 192 kbps is fine if space matters more.' },
    { title: 'Export MP3', body: 'Press Export MP3, check it in the preview, then download.' },
  ],
  extra: {
    heading: 'FLAC vs MP3',
    rows: [
      ['FLAC', 'Lossless, roughly 5–7 MB per minute for CD-quality stereo'],
      ['MP3 320 kbps', 'About 2.4 MB per minute; very hard to tell apart from FLAC'],
      ['MP3 192 kbps', 'About 1.4 MB per minute; great for phones and cars'],
      ['Hi-res FLAC (24-bit / 96 kHz)', 'Converted to standard 44.1 kHz MP3, which every device supports'],
    ],
    caption: 'Keep your FLAC originals as the master copy: you can always make new MP3s from them, but not the other way round.',
  },
  useCases: [
    'Play your FLAC music in a car that only reads MP3',
    'Fit an album on a phone with little free storage',
    'Use a song in an app or website that does not accept FLAC',
    'Make a ringtone from a lossless track',
    'Share a track with someone whose player cannot open FLAC',
    'Burn an MP3 CD or load an older MP3 player',
  ],
  faqs: [
    { q: 'Does converting FLAC to MP3 lose quality?', a: 'MP3 is lossy, so some detail is removed. At 320 kbps the difference is very hard to hear on normal speakers and headphones. Keep the FLAC if you want a perfect master copy.' },
    { q: 'Can I convert MP3 back to FLAC to restore quality?', a: 'No. Detail removed by MP3 cannot be recovered, so a FLAC made from an MP3 is just a bigger file with the same sound.' },
    { q: 'What about 24-bit or 96 kHz FLAC?', a: 'Those convert fine. The MP3 is saved at the standard 44.1 kHz sample rate that every player supports.' },
    { q: 'Is my music uploaded?', a: 'No. The conversion runs on your device, in your browser.' },
  ],
}

export default function Page() {
  return <AudioToolPage c={c} />
}
