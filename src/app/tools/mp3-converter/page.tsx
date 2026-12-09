import AudioToolPage, { type AudioToolContent } from '@/components/AudioToolPage'
import { toolMeta } from '@/lib/toolMeta'

const path = '/tools/mp3-converter'

export const metadata = toolMeta({
  title: 'MP3 Converter Online Free: WAV, M4A, OGG, FLAC & MP4 to MP3',
  description:
    'Convert WAV, M4A, AAC, OGG, FLAC, MP4 and WebM files to MP3 (or WAV) in your browser. Choose 128, 192 or 320 kbps. No upload, no signup, no watermark.',
  path,
})

const c: AudioToolContent = {
  path,
  name: 'MP3 Converter',
  title: 'MP3 Converter',
  subtitle: 'Turn WAV, M4A, OGG, FLAC or a video into an MP3 that plays on any phone, car or speaker. Your file is converted on your own device.',
  initialTab: 'trim',
  defaultFormat: 'mp3',
  intro: {
    heading: 'Convert any audio file to MP3, without uploading it',
    paragraphs: [
      'MP3 is still the format that plays everywhere: old car stereos, smart TVs, WhatsApp, every phone. If you have a WAV recording that is too big to send, an M4A voice memo from an iPhone, an OGG file from a game or a FLAC album, drop it above and download an MP3.',
      'The conversion runs inside your browser using the Web Audio API and a JavaScript MP3 encoder. Nothing is uploaded to a server, so it works for private recordings, and it keeps working even on a slow connection once the page has loaded.',
      'Before you export you can also trim the start and end, raise the volume or add a fade, all in the same step.',
    ],
  },
  steps: [
    { title: 'Add your file', body: 'Drop a WAV, M4A, AAC, OGG, FLAC, MP4 or WebM file onto the box, or tap Choose file.' },
    { title: 'Pick MP3 and a quality', body: '192 kbps is a great default. Use 320 kbps for music you care about, 128 kbps for voice and podcasts.' },
    { title: 'Export and download', body: 'Press Export MP3, listen to the result, then download it. Big files take a few seconds.' },
  ],
  extra: {
    heading: 'Which MP3 quality should I pick?',
    rows: [
      ['128 kbps', 'About 1 MB per minute. Fine for speech, lectures, voice notes and podcasts.'],
      ['192 kbps', 'About 1.4 MB per minute. Most people cannot tell it apart from the original. Best default.'],
      ['320 kbps', 'About 2.4 MB per minute. The highest MP3 quality, for music libraries and DJ sets.'],
      ['WAV', 'About 10 MB per minute. Lossless, for editing in a DAW. Not compressed.'],
    ],
    caption: 'Sizes are for stereo audio at 44.1 kHz. Converting a low-quality file to a higher bitrate makes it bigger, not better.',
  },
  useCases: [
    'Convert an iPhone voice memo (M4A) to MP3 for Windows or Android',
    'Shrink a huge WAV recording so it fits in an email or WhatsApp',
    'Turn a downloaded MP4 lecture or podcast video into MP3 audio',
    'Convert FLAC or OGG music so it plays in your car',
    'Make an MP3 copy of a WebM screen recording’s audio',
    'Prepare audio for an app or website that only accepts MP3',
  ],
  faqs: [
    { q: 'Which formats can I convert to MP3?', a: 'Anything your browser can decode: MP3, WAV, M4A, AAC, OGG, Opus, FLAC, and the audio inside MP4, M4V and WebM videos. Chrome and Edge support the most formats. Some MOV, AVI and MKV files use codecs browsers cannot read.' },
    { q: 'Is the converted MP3 a real MP3 file?', a: 'Yes. The audio is encoded with a LAME-based MP3 encoder at the bitrate you choose, so the file is a genuine MPEG-1 Layer III file that plays everywhere.' },
    { q: 'Are my files uploaded anywhere?', a: 'No. The file is read and converted on your device. You can disconnect from the internet after the page loads and the converter still works.' },
    { q: 'Is there a file size limit?', a: 'There is no fixed limit, but very long files (over about an hour) use a lot of memory. On a phone, convert shorter files or trim first.' },
    { q: 'Can I convert MP3 to WAV?', a: 'Yes. Choose WAV in the format menu before exporting.' },
    { q: 'Is it free?', a: 'Yes, completely free. No account, no watermark and no limit on how many files you convert.' },
  ],
}

export default function Page() {
  return <AudioToolPage c={c} />
}
