import AudioToolPage, { type AudioToolContent } from '@/components/AudioToolPage'
import { toolMeta } from '@/lib/toolMeta'

const path = '/tools/ogg-to-mp3'

export const metadata = toolMeta({
  title: 'OGG to MP3 Converter: Free Online, No Upload',
  description:
    'Convert OGG (Vorbis or Opus) audio to MP3 so it plays on iPhone, Windows, cars and any app. Free, in your browser, nothing is uploaded.',
  path,
})

const c: AudioToolContent = {
  path,
  name: 'OGG to MP3 Converter',
  title: 'OGG to MP3 Converter',
  subtitle: 'OGG files from games, Linux apps, Telegram or WhatsApp often will not play on iPhones and car stereos. Convert them to MP3 in seconds.',
  initialTab: 'trim',
  defaultFormat: 'mp3',
  intro: {
    heading: 'What an OGG file is',
    paragraphs: [
      'OGG is a container format. Inside it is usually Vorbis audio (common in games, Linux software and some music downloads) or Opus audio (used by WhatsApp, Telegram and Discord for voice). Both sound good at small sizes, but Apple devices, many car stereos and older apps have limited support.',
      'Converting to MP3 makes the audio play everywhere. If the OGG file is a voice recording, 128 kbps MP3 is plenty; for music use 192 kbps or more.',
    ],
  },
  steps: [
    { title: 'Add the OGG file', body: 'Drop an .ogg, .oga or .opus file above. Use Chrome, Edge or Firefox for the widest OGG support.' },
    { title: 'Pick a quality', body: '128 kbps for voice, 192 kbps for music, 320 kbps for the best MP3 quality.' },
    { title: 'Export MP3', body: 'Press Export MP3, listen in the preview, then download.' },
  ],
  extra: {
    heading: 'OGG Vorbis vs OGG Opus vs MP3',
    rows: [
      ['OGG Vorbis', 'Music and game audio; open format; widely used on Linux and in games'],
      ['OGG Opus', 'Voice and calls (WhatsApp, Telegram, Discord); excellent at very low bitrates'],
      ['MP3', 'Plays on virtually every device, app and car stereo'],
    ],
    caption: 'Converting between lossy formats cannot add quality, so pick an MP3 bitrate similar to or a little above the original.',
  },
  useCases: [
    'Play OGG music on an iPhone or in iTunes / Apple Music',
    'Use game sound effects in a video editor that wants MP3',
    'Convert Telegram or Discord voice recordings',
    'Load OGG files onto a car stereo or MP3 player',
    'Upload audio to a site that does not accept OGG',
    'Share OGG recordings with Windows users',
  ],
  faqs: [
    { q: 'Why does my OGG file not play on iPhone?', a: 'Apple devices have limited support for the OGG container, especially with Vorbis audio. Converting to MP3 makes the file play in every iPhone app.' },
    { q: 'Is OGG better quality than MP3?', a: 'At the same file size, Vorbis and Opus usually sound better than MP3. But converting an OGG to MP3 cannot improve it, so choose a similar or slightly higher bitrate to keep the quality.' },
    { q: 'Can I convert WhatsApp .opus voice notes here?', a: 'Yes. There is also a dedicated WhatsApp audio to MP3 page with tips for finding the voice note on your phone.' },
    { q: 'Is anything uploaded?', a: 'No. The conversion runs entirely in your browser.' },
  ],
}

export default function Page() {
  return <AudioToolPage c={c} />
}
