import AudioToolPage, { type AudioToolContent } from '@/components/AudioToolPage'
import { toolMeta } from '@/lib/toolMeta'

const path = '/tools/ringtone-maker'

export const metadata = toolMeta({
  title: 'Ringtone Maker Online: Cut Any Song into a Free Ringtone',
  description:
    'Pick the best 30 seconds of any song, add a fade in and out, and download an MP3 ringtone for Android or iPhone. Free, no upload, no app needed.',
  path,
})

const c: AudioToolContent = {
  path,
  name: 'Ringtone Maker',
  title: 'Ringtone Maker',
  subtitle: 'Cut the best part of any song, add a smooth fade, and download a ringtone in seconds. No app needed.',
  initialTab: 'trim',
  intro: {
    heading: 'Make a ringtone from any song',
    paragraphs: [
      'A good ringtone is short (about 20–30 seconds), starts on the catchy part, and fades out instead of cutting off. Drop a song above, press “First 30s” or drag the orange handles to the chorus, then open the Fade tab and add a 1–2 second fade in and out.',
      'Export as MP3 for Android. For iPhone, export the MP3 and then import it with GarageBand on the phone (Share → Ringtone) or with iTunes/Finder on a computer, because iOS needs ringtones in its own M4R format.',
    ],
  },
  steps: [
    { title: 'Add a song', body: 'Drop an MP3, M4A or a video file on the box above.' },
    { title: 'Select 20–30 seconds', body: 'Drag the orange handles to the part you want, or press “First 30s”. Then add fades in the Fade tab.' },
    { title: 'Download and set it', body: 'Export MP3, then set it as your ringtone in your phone’s sound settings.' },
  ],
  extra: {
    heading: 'Setting your ringtone',
    rows: [
      ['Android', 'Settings → Sound & vibration → Phone ringtone → tap + (or “My sounds”) and pick the MP3 you downloaded.'],
      ['iPhone', 'Open the MP3 in GarageBand → long-press the project → Share → Ringtone. Or sync it via Finder/iTunes as an M4R file.'],
      ['Best length', '20–30 seconds. iPhone ringtones are limited to 30 seconds (40 s for alert tones).'],
    ],
  },
  useCases: [
    'Turn the chorus of your favourite song into a ringtone',
    'Make a custom alarm tone that wakes you up gently',
    'Create a notification sound from a voice clip',
    'Give each contact their own ringtone',
    'Cut a meme sound for message alerts',
    'Make a short intro jingle for videos',
  ],
  faqs: [
    { q: 'How long should a ringtone be?', a: 'About 20–30 seconds. iPhones accept up to 30 seconds for ringtones; Android has no strict limit, but long files just loop less often.' },
    { q: 'Can I make an iPhone ringtone here?', a: 'You can cut and fade the MP3 here, then turn it into a ringtone on the iPhone with GarageBand (free) or on a computer with Finder/iTunes.' },
    { q: 'Do I need to install an app?', a: 'No. Everything happens in your browser, on your phone or computer.' },
    { q: 'Is the song uploaded?', a: 'No. Your song is processed on your device and never leaves it.' },
  ],
}

export default function Page() {
  return <AudioToolPage c={c} />
}
