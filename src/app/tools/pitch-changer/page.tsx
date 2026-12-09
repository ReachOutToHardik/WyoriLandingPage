import AudioToolPage, { type AudioToolContent } from '@/components/AudioToolPage'
import { toolMeta } from '@/lib/toolMeta'

const path = '/tools/pitch-changer'

export const metadata = toolMeta({
  title: 'Pitch Changer Online: Change the Key of a Song, Same Speed',
  description:
    'Shift the pitch of any song or voice up or down by up to 12 semitones without changing its speed. Free, works in your browser, exports MP3 or WAV.',
  path,
})

const c: AudioToolContent = {
  path,
  name: 'Pitch Changer',
  title: 'Pitch Changer',
  subtitle: 'Move a song up or down by semitones to match your voice or instrument. The tempo stays exactly the same.',
  initialTab: 'pitch',
  intro: {
    heading: 'Change the key without changing the tempo',
    paragraphs: [
      'If a song is too high to sing, drop it by one or two semitones. If your guitar is tuned half a step down, shift the track by −1 so you can play along. The pitch changer stretches the audio in time and then resamples it, so the key moves while the beat stays where it was.',
      'Small shifts (±1 to ±3 semitones) sound the most natural. Big jumps such as a full octave are fun for effects: +12 gives a chipmunk voice and −12 a deep, slow-sounding monster voice, both at the original speed.',
      'Everything runs on your device. Nothing is uploaded, and you can preview the result before you download.',
    ],
  },
  steps: [
    { title: 'Add a song or recording', body: 'Drop an MP3, WAV, M4A or a video file on the box above.' },
    { title: 'Choose semitones', body: 'Use the slider or a preset. −1 means one piano key lower, +2 means two keys higher.' },
    { title: 'Export and listen', body: 'Press Export, play the result in the preview, then download MP3 or WAV.' },
  ],
  extra: {
    heading: 'Semitone cheat sheet',
    rows: [
      ['−1', 'Half step down. Matches guitars tuned to E♭ (very common in rock and metal).'],
      ['−2', 'Whole step down. Matches D standard tuning; easier for lower voices.'],
      ['+1 / +2', 'Raise a song for higher voices, or match a capo on fret 1–2.'],
      ['±5 / ±7', 'A fourth or a fifth. Useful for harmony practice.'],
      ['±12', 'One octave. Mostly used for sound effects.'],
    ],
  },
  useCases: [
    'Lower a karaoke track so it fits your vocal range',
    'Play along with songs recorded in E♭ or D tuning',
    'Practise harmonies in a different key',
    'Make funny chipmunk or deep voice clips at normal speed',
    'Match the key of two samples before mixing them',
    'Transpose a backing track for a different instrument',
  ],
  faqs: [
    { q: 'Does changing the pitch change the speed?', a: 'No. The tempo and length stay the same. If you also want it faster or slower, set the Speed tab as well, and both changes are applied together.' },
    { q: 'What is a semitone?', a: 'The smallest step in Western music: the distance between two neighbouring piano keys. 12 semitones make one octave.' },
    { q: 'Why does a big pitch shift sound a bit robotic?', a: 'Every pitch shifter has to stretch the sound. Shifts within about ±4 semitones sound clean; larger ones add some artefacts. That is normal for any online tool.' },
    { q: 'Can I hear the pitch change before downloading?', a: 'Yes. After you press Export, a player appears so you can listen first. Pitch is not applied in the waveform preview, only in the exported file.' },
    { q: 'Is my song uploaded?', a: 'No. Processing happens in your browser and the file never leaves your device.' },
  ],
}

export default function Page() {
  return <AudioToolPage c={c} />
}
