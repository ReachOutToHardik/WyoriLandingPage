import AudioToolPage, { type AudioToolContent } from '@/components/AudioToolPage'
import { toolMeta } from '@/lib/toolMeta'

const path = '/tools/reverse-audio'

export const metadata = toolMeta({
  title: 'Reverse Audio Online: Play a Song or Voice Backwards',
  description:
    'Reverse any song, voice note or sound effect so it plays backwards. Free online audio reverser, works in your browser, download as MP3 or WAV.',
  path,
})

const c: AudioToolContent = {
  path,
  name: 'Reverse Audio',
  title: 'Reverse Audio',
  subtitle: 'Flip any sound so it plays backwards. Turn the switch on, export, and listen to your reversed audio.',
  initialTab: 'reverse',
  intro: {
    heading: 'Play any audio backwards',
    paragraphs: [
      'Reversing audio is the classic way to make eerie intros, reverse-cymbal swells, “backmasking” and hidden-message tricks, or just to hear what your own name sounds like backwards. It is also a popular party game: record a phrase, reverse it, then try to say the reversed version and reverse that.',
      'Select part of a file in the Trim tab if you only want to reverse one section. You can stack effects too: reverse, then add a fade-in for a smooth reverse swell.',
    ],
  },
  steps: [
    { title: 'Add a file or record one', body: 'Drop an audio or video file above, or record a phrase with the Voice Recorder first.' },
    { title: 'Turn on Reverse', body: 'The Reverse switch is already open. Flip it on, and trim if you only want part of the file.' },
    { title: 'Export and listen', body: 'Press Export to hear your audio backwards, then download it.' },
  ],
  useCases: [
    'Play the reverse-singing challenge with friends',
    'Make a reverse cymbal or reverse reverb swell',
    'Check a song for hidden backwards messages',
    'Create spooky sound effects for videos and games',
    'Hear what your name or a word sounds like backwards',
    'Make creative transitions for edits and reels',
  ],
  faqs: [
    { q: 'How do I reverse only part of a song?', a: 'Open the Trim tab and drag the orange handles around the part you want. Only that part is exported, reversed.' },
    { q: 'Can I reverse the audio of a video?', a: 'Yes. Drop an MP4 or WebM file and the soundtrack is reversed and saved as an audio file. The video itself is not changed.' },
    { q: 'Does reversing reduce quality?', a: 'No. Reversing just plays the samples in the opposite order. Choose WAV for a lossless copy.' },
    { q: 'Is my audio uploaded?', a: 'No. It is processed on your device and never sent to a server.' },
  ],
}

export default function Page() {
  return <AudioToolPage c={c} />
}
