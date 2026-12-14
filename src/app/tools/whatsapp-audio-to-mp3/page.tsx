import AudioToolPage, { type AudioToolContent } from '@/components/AudioToolPage'
import { toolMeta } from '@/lib/toolMeta'

const path = '/tools/whatsapp-audio-to-mp3'

export const metadata = toolMeta({
  title: 'WhatsApp Audio to MP3: Convert Voice Notes (.opus) Free',
  description:
    'Convert WhatsApp voice notes (.opus / .ogg) to MP3 so they play on any phone, PC or car. Free, works in your browser, the voice note is never uploaded.',
  path,
})

const c: AudioToolContent = {
  path,
  name: 'WhatsApp Audio to MP3 Converter',
  title: 'WhatsApp Audio to MP3',
  subtitle: 'Turn a WhatsApp voice note into an MP3 you can play anywhere, send by email or keep as a recording. Nothing is uploaded.',
  initialTab: 'trim',
  defaultFormat: 'mp3',
  intro: {
    heading: 'Why WhatsApp voice notes need converting',
    paragraphs: [
      'WhatsApp saves voice notes in the Opus format, usually with a .opus or .ogg file name. Opus is excellent for speech at very small sizes, but many media players, older phones, car stereos, Windows apps and upload forms do not open it. MP3 plays everywhere.',
      'Drop the voice note above and export it as MP3. You can also cut out the silence at the start, raise the volume of a quiet recording, or speed up a long message before saving it, all in the same step.',
      'Voice notes are personal, so the conversion runs entirely on your device. The file is never sent to a server.',
    ],
  },
  steps: [
    { title: 'Save the voice note', body: 'Android: long-press the voice note, tap Share and save it to Files. iPhone: long-press, tap Forward, then the share icon, then Save to Files.' },
    { title: 'Add it here', body: 'Tap Choose file and pick the .opus or .ogg file. Chrome, Edge and Firefox open it directly.' },
    { title: 'Export MP3', body: '128 kbps is plenty for speech. Press Export MP3, listen, then download.' },
  ],
  extra: {
    heading: 'WhatsApp voice notes at a glance',
    rows: [
      ['File type', '.opus or .ogg (Opus audio in an Ogg container)'],
      ['Typical size', 'Very small: around 0.1–0.2 MB per minute of speech'],
      ['Plays natively on', 'WhatsApp, Chrome, Firefox, VLC, most Android phones'],
      ['Often does not play on', 'Older car stereos, some Windows apps, many website upload forms'],
      ['MP3 at 128 kbps', 'About 1 MB per minute, plays on practically everything'],
      ['Android folder', 'Internal storage → Android/media/com.whatsapp/WhatsApp/Media/WhatsApp Voice Notes (location varies by WhatsApp version)'],
    ],
    caption: 'If your browser cannot read the file (some older Safari versions), open this page in Chrome.',
  },
  useCases: [
    'Keep an important voice note from a family member as an MP3',
    'Send a voice message to someone by email or another app',
    'Play a recorded lecture or meeting note in your car',
    'Attach a voice note to a complaint, form or ticket that only accepts MP3',
    'Make a quiet voice note louder before sharing it',
    'Cut a long voice message down to the important part',
  ],
  faqs: [
    { q: 'What format are WhatsApp voice notes?', a: 'WhatsApp records voice notes in the Opus audio codec, usually saved as .opus or .ogg files. Opus is very efficient for speech, which is why voice notes are so small.' },
    { q: 'Why will my voice note not play on my computer or car?', a: 'Many players and car stereos only support MP3, AAC or WAV. Converting the voice note to MP3 makes it play on all of them.' },
    { q: 'Is my voice note uploaded anywhere?', a: 'No. The conversion runs in your browser on your own device, so the recording never leaves it.' },
    { q: 'Does converting reduce the quality?', a: 'The MP3 sounds the same as the voice note. Choosing a higher bitrate than 128 kbps only makes the file bigger, because the original speech recording is already compressed.' },
    { q: 'Can I convert several voice notes at once?', a: 'Convert them one at a time: each takes only a second or two.' },
  ],
}

export default function Page() {
  return <AudioToolPage c={c} />
}
