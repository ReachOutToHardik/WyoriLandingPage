import AudioToolPage, { type AudioToolContent } from '@/components/AudioToolPage'
import { toolMeta } from '@/lib/toolMeta'

const path = '/tools/bass-booster'

export const metadata = toolMeta({
  title: 'Bass Booster Online: Boost Bass in MP3 Songs Free',
  description:
    'Add up to +18 dB of bass to any song or recording, with a built-in limiter so it stays clean. Free online bass booster, no upload, download MP3 or WAV.',
  path,
})

const c: AudioToolContent = {
  path,
  name: 'Bass Booster',
  title: 'Bass Booster',
  subtitle: 'Make kick drums and bass lines hit harder. Pick a level, export, and download a bass-boosted MP3.',
  initialTab: 'bass',
  intro: {
    heading: 'Bass boost that stays clean',
    paragraphs: [
      'Cheap bass boosters just turn everything up until it crackles. This one uses a low-shelf filter that only lifts frequencies below about 110 Hz (the range of kick drums, 808s and bass guitar) and then runs the result through a fast limiter, so the loud parts are held back instead of clipping.',
      'Start with +4 to +8 dB for headphones and laptop speakers. +12 dB and above is for car systems and subwoofers, or when you want an exaggerated, bass-heavy sound.',
    ],
  },
  steps: [
    { title: 'Add a song', body: 'Drop an MP3, WAV, M4A or a video file on the box above.' },
    { title: 'Choose a bass level', body: 'Pick a preset such as Punchy +8 dB, or drag the slider from 0 to +18 dB.' },
    { title: 'Export and download', body: 'Press Export, listen in the preview, then download your bass-boosted MP3.' },
  ],
  extra: {
    heading: 'Which level should I use?',
    rows: [
      ['+4 dB (Light)', 'A subtle lift. Good for podcasts and thin-sounding phone recordings.'],
      ['+8 dB (Punchy)', 'Clearly more bass on headphones and laptop speakers. Best all-round choice.'],
      ['+12 dB (Heavy)', 'For car stereos, gym playlists and EDM or hip-hop.'],
      ['+18 dB (Extreme)', 'Maximum effect. Can sound boomy on small speakers.'],
    ],
  },
  useCases: [
    'Add more bass to songs for the car or gym',
    'Fix thin-sounding phone or laptop recordings',
    'Make beats and 808s hit harder before sharing',
    'Get more bass out of small Bluetooth speakers',
    'Warm up a voice recording or podcast intro',
    'Create “bass boosted” edits of a track',
  ],
  faqs: [
    { q: 'Will boosting the bass make my song distort?', a: 'A built-in limiter keeps the peaks under 0 dB, so the file itself does not clip. Very high settings can still sound boomy on small speakers, so preview before downloading.' },
    { q: 'Can I boost the volume at the same time?', a: 'Yes. Use the Volume tab as well. Both are applied together with the limiter on top.' },
    { q: 'Which formats are supported?', a: 'MP3, WAV, M4A, AAC, OGG, FLAC, and the audio from MP4 and WebM videos. You can export MP3 or WAV.' },
    { q: 'Is it free and private?', a: 'Yes. No account, no watermark, and the audio is processed on your device without being uploaded.' },
  ],
}

export default function Page() {
  return <AudioToolPage c={c} />
}
