import type { ArtKind } from '@/components/GuideArt'

export interface BlogPost {
  title: string
  description: string
  category: string
  date: string
  readTime: string
  content: string
  /** tool this guide is about, shown as the call to action */
  tool?: { name: string; href: string }
  /** one- or two-sentence direct answer shown first; what search and AI assistants quote */
  answer?: string
  /** results we measured ourselves with the tool; original facts worth citing */
  tested?: string[]
  /** last meaningful update (ISO date) */
  updated?: string
  /** explanatory SVG diagram shown under the title */
  art?: ArtKind
}

const LEGACY_POSTS: Record<string, BlogPost> = {
  'why-branded-links-get-more-clicks': {
    title: 'Why Branded Links Get 34% More Clicks',
    description: 'Studies show branded short links dramatically outperform generic ones. Learn the data behind branded links and how to set up your own.',
    category: 'Strategy',
    date: '2025-01-15',
    readTime: '5 min read',
    content: `When someone sees a link like bit.ly/3xK9mP2, they have no idea where it leads. But when they see go.yourbrand.com/launch — that's a completely different story.

Research consistently shows that branded short links receive significantly more clicks than generic shortened URLs. The reason is simple: trust.

## The Trust Factor

People are increasingly cautious about clicking unknown links. Phishing attacks, malicious redirects, and spam have made internet users wary. A branded link immediately signals legitimacy because:

- It contains a recognizable domain name
- It suggests an established organization
- It gives context about the destination
- It looks professional and intentional

## The Data

Studies from multiple link management platforms confirm the trend:

- Branded links see 34% higher click-through rates on average
- Social media posts with branded links get 2x more engagement
- Email campaigns with branded links have 18% better open-to-click ratios

## How to Get Started

Setting up branded links with Wyori takes under 5 minutes:

1. Register a short domain (like go.yourbrand.com)
2. Add it to your Wyori dashboard
3. Point the DNS to our edge network
4. Start creating branded links immediately

Every link you create with your custom domain inherits the trust and recognition of your brand. Over time, your audience learns to associate your short domain with quality content — making them even more likely to click.

## Best Practices

- Keep your branded domain short (under 15 characters total)
- Use a subdomain of your main website for maximum trust
- Be consistent — use the same short domain everywhere
- Combine with custom slugs for extra context (go.brand.com/summer-sale)

Branded links aren't just about vanity — they're a measurable improvement to your marketing performance.`,
  },
  'complete-guide-qr-codes-2025': {
    title: 'The Complete Guide to QR Codes in 2025',
    description: 'Everything you need to know about QR codes in 2025 — creating dynamic codes, tracking scans, and optimizing placement.',
    category: 'Guide',
    date: '2025-01-10',
    readTime: '8 min read',
    content: `QR codes have evolved from a novelty to a necessity. Post-pandemic adoption has made them a standard part of the physical-to-digital bridge. Here's everything you need to know about using them effectively in 2025.

## Static vs Dynamic QR Codes

Static QR codes encode the URL directly — once printed, you can't change where they point. Dynamic QR codes point to a short URL that can be updated anytime.

Always use dynamic QR codes for:
- Printed materials (flyers, business cards, packaging)
- Anything with a lifespan longer than one day
- Content you might want to update or A/B test
- Anywhere you want scan analytics

## Tracking QR Code Performance

With Wyori's dynamic QR codes, every scan is tracked with:
- Geographic location (country, city)
- Device type (iOS, Android, model)
- Time and date
- Total vs unique scans

This data helps you understand which physical placements drive the most engagement.

## Design Best Practices

- Maintain at least 30% contrast between foreground and background
- Keep a quiet zone (white border) of at least 4 modules
- Test at the smallest size you'll print — minimum 2cm x 2cm
- Add a short CTA near the code ("Scan for menu" vs just a bare code)
- Adding a logo to the center is fine — QR codes have built-in error correction

## Where to Use QR Codes

The most effective placements in 2025:
- Product packaging (links to instructions, reviews, reorder)
- Restaurant menus (dynamic menus that update daily)
- Event materials (tickets, badges, posters)
- Business cards (vCard or portfolio link)
- Retail displays (product details, AR experiences)
- Real estate signs (virtual tours)

## Measuring ROI

Track these metrics to measure QR code ROI:
- Scan rate (scans / impressions estimate)
- Conversion rate (actions taken after scan)
- Cost per scan (material cost / total scans)
- Geographic distribution of scans

With Wyori, all scan data feeds into your link analytics dashboard alongside your other short links — one unified view of all your link performance.`,
  },
  'link-in-bio-strategy-instagram': {
    title: 'Link in Bio Strategy: Beyond the Basics',
    description: 'Learn how top creators optimize their link-in-bio pages to drive traffic, sales, and engagement beyond just listing links.',
    category: 'Strategy',
    date: '2025-01-05',
    readTime: '6 min read',
    content: `Your link in bio is the single most valuable piece of real estate in your social media presence. It's the one clickable link Instagram gives you, and it needs to work hard.

## Beyond the Link List

Most creators treat their bio page as a dump of links. The best creators treat it as a conversion funnel.

Think about your bio page visitor's journey:
1. They just watched your content
2. They're interested enough to tap your profile
3. They're curious enough to click your link
4. They land on your bio page — now what?

## Structure for Conversion

Organize your bio page with intent:

**Top section**: Your most important current CTA (new launch, sale, latest video)
**Middle section**: Evergreen links (shop, course, newsletter)
**Bottom section**: Social proof and secondary links

## Rotate Your Top Link

Your top link should change frequently:
- New YouTube video? Top link for 48 hours.
- Product launch? Top link for the launch week.
- Sale running? Top link until it ends.

The rest of your page stays stable. This trains your audience to check your bio link regularly because there's always something new.

## Track Everything

Use Wyori's bio page analytics to understand:
- Which links get the most clicks
- What time of day people visit
- Which social platform drives the most traffic
- How many unique vs returning visitors you get

## Design Tips

- Keep it clean — 5-7 links maximum visible at once
- Use clear, action-oriented link titles ("Shop the collection" not "Store")
- Match your bio page style to your brand aesthetic
- Use a custom domain for professionalism (links.yourbrand.com)

Your bio page isn't just a list of links — it's a mini landing page. Treat it like one.`,
  },
}

const AUDIO_GUIDES: Record<string, BlogPost> = {
  'how-to-extract-audio-from-video-online-free': {
    title: 'How to Extract Audio from a Video (MP4 to MP3), Free and Without Uploading',
    description: 'Save the soundtrack of any MP4, WebM or MOV video as an MP3 in under a minute, on a phone or computer, without installing anything.',
    category: 'Audio guide',
    date: '2026-12-09',
    readTime: '4 min read',
    tool: { name: 'Audio Extractor', href: '/tools/audio-extractor' },
    content: `Most videos already contain a normal audio track. "Extracting" it just means reading that track and saving it as its own file, usually an MP3, so you can listen to a lecture on a walk, use a clip in an edit, or send a voice message without the video.

## The quickest way: in your browser

1. Open the [Audio Extractor](/tools/audio-extractor).
2. Drop your MP4, WebM or MOV file onto the box (or tap Choose file on a phone).
3. Optional: drag the orange handles to keep only part of it, or raise the volume.
4. Choose MP3 and press Export. Listen to the preview, then download.

The file is processed on your own device, so a private video never gets uploaded anywhere. A 10-minute video usually takes a few seconds.

## Which quality should I pick?

- 128 kbps: speech, lectures, meetings. About 1 MB per minute.
- 192 kbps: the best default for music. Most people cannot hear a difference from the original.
- 320 kbps: the highest MP3 quality, for music you will keep.
- WAV: lossless, but about 10 MB per minute. Use it only if you will edit the audio further.

## What about a YouTube or Instagram link?

Browser tools like this one work with files that are on your device. Saving videos from YouTube or Instagram usually breaks their terms of service, so the safe route is to use the platform's own download or offline feature where it exists, or to extract audio from videos you recorded or own.

## Troubleshooting

**"Your browser can't read this file"**

Some MOV, AVI and MKV files use codecs browsers cannot decode. Try Chrome or Edge, or re-save the video as MP4 from your phone's gallery or editor.

**The MP3 is silent**

The video may genuinely have no audio track (screen recordings often do not, unless you turned on the microphone).

**It is slow on my phone**

Very long videos use a lot of memory. Trim to the part you need first.`,
  },
  'how-to-boost-audio-volume-online': {
    title: 'How to Make Quiet Audio Louder Without Distortion',
    description: 'Why most volume boosters make audio crackle, and how to make a quiet recording, song or video louder while keeping it clean.',
    category: 'Audio guide',
    date: '2026-12-09',
    readTime: '5 min read',
    tool: { name: 'Volume Booster', href: '/tools/volume-booster' },
    content: `A quiet recording is one of the most common audio problems: a phone left on the table during a meeting, a lecture recorded from the back of the room, a song that is mastered much quieter than the rest of your playlist.

## Why simply "turning it up" sounds bad

Digital audio has a hard ceiling. When you multiply the volume, the loudest moments (a laugh, a drum hit, a plosive "p") hit that ceiling first and get flattened. That flattening is called clipping, and it is the crackle you hear from cheap boosters.

The fix is a limiter: it lets the quiet and medium parts get louder while catching only the loudest peaks just before the ceiling. Professional mastering engineers do exactly this.

## How to do it in a minute

1. Open the [Volume Booster](/tools/volume-booster) and add your file.
2. Pick 150% or 200% to start. Above 100%, the built-in limiter switches on automatically.
3. Press Export, listen to the preview, and go higher (up to 400%) only if it is still too quiet.
4. Download as MP3.

## How much should I boost?

- 150%: a clear but gentle lift (+3.5 dB).
- 200%: twice the amplitude (+6 dB), good for most quiet phone recordings.
- 300–400%: for very quiet sources. Background hiss gets louder too.

## Tips for better results

- Trim silence and noise at the start and end first, so the limiter focuses on the speech or music.
- If the voice sounds thin after boosting, add a light bass boost (+4 dB) in the Bass tab.
- Boosting cannot remove background noise; it makes everything louder. Record closer to the source next time if you can.`,
  },
  'how-to-speed-up-audio-without-changing-pitch': {
    title: 'How to Speed Up or Slow Down Audio Without the Chipmunk Effect',
    description: 'Change the speed of a podcast, lecture or song while keeping voices natural. How time-stretching works and which speeds to use.',
    category: 'Audio guide',
    date: '2026-12-09',
    readTime: '4 min read',
    tool: { name: 'Audio Speed Changer', href: '/tools/audio-speed-changer' },
    content: `If you just play a recording faster, everything goes up in pitch: voices sound like chipmunks. Played slower, they drop into a slow, deep drawl. That happens because speed and pitch are linked when you simply resample audio.

## Time-stretching keeps the pitch

A time-stretch algorithm cuts the audio into tiny overlapping slices (a few hundredths of a second each), then spaces those slices closer together to go faster, or further apart to go slower, lining up each slice with its neighbour so the joins are smooth. The waveform inside each slice is not changed, so the pitch stays where it was.

## How to do it

1. Open the [Audio Speed Changer](/tools/audio-speed-changer) and add your file.
2. Pick a preset or drag the slider anywhere from 0.25x to 4x.
3. Export, listen, and download an MP3 or WAV.

The tool tells you the new length before you export, which is handy when you need a clip to fit a time limit.

## Which speed should I use?

- 1.25x–1.5x: podcasts and audiobooks. Most people understand this easily.
- 1.75x–2x: lectures you have heard before, or long meetings you are skimming.
- 0.75x: language learning and transcription.
- 0.5x: learning a fast guitar solo or a tricky dance routine.

## Want the pitch to change too?

Sometimes you do want both, for example a "nightcore" or "slowed + reverb" edit. Set the speed, then also move the Pitch tab: +2 to +4 semitones with 1.2x speed gives a nightcore feel, while 0.85x with −2 semitones gives a slowed feel. You can also change only the key with the [Pitch Changer](/tools/pitch-changer).`,
  },
}

const TOOL_GUIDES: Record<string, BlogPost> = {
  'how-to-cut-mp3-online': {
    title: 'How to Cut an MP3 on Any Phone or Computer (No App Needed)',
    description: 'Trim the start and end of a song, crop out one part, or cut a voice note to the exact second, right in your browser on Android, iPhone, Windows or Mac.',
    category: 'Audio guide',
    date: '2026-12-14',
    readTime: '4 min read',
    tool: { name: 'Audio Cutter & Trimmer', href: '/tools/audio-trimmer' },
    content: `Cutting an MP3 is one of the most common audio jobs: removing silence at the start of a voice note, keeping only the chorus of a song, or trimming a recording before sending it on WhatsApp. You don't need to install an app for it.

## Cut an MP3 in four steps

1. Open the [Audio Cutter & Trimmer](/tools/audio-trimmer) and add your file. MP3, WAV, M4A, AAC, OGG and FLAC all work, and so does the audio inside an MP4 video.
2. Drag the two orange edges on the waveform around the part you want to keep. Press Space to listen.
3. For exact cuts, type the start and end times in seconds, or press "Playhead" to set a point where the playhead is now.
4. Choose MP3 and press Export. Listen to the result in the preview, then download.

Only the part inside the orange selection is saved. Everything outside it is cut.

## Tips for clean cuts

- **Zoom in** on the waveform to place the edges exactly between words or beats.
- **Add a fade.** A 0.5–1 second fade in and fade out (in the Fade section) stops the clip starting or ending with a click.
- **Use Loop** to hear the selection over and over while you adjust the edges.
- **Keep quality high:** export at 192 or 320 kbps for music. 128 kbps is fine for speech.

## Cutting on a phone

The cutter works in Chrome and Safari on Android and iPhone. On a phone, tap the waveform to move the playhead and use the "Playhead" buttons to set the start and end, which is easier than dragging small handles with a finger.

## Common questions

**Does cutting reduce the quality?**

If you export to MP3 again, the audio is re-encoded once. At 192 kbps or higher you won't hear a difference. Choose WAV if you need a lossless copy.

**Is my file uploaded?**

No. The cutting happens on your own device, so private recordings stay private.

**Can I cut out a part in the middle and keep the rest?**

The cutter keeps one continuous selection. To remove a middle section, export the first part and the second part separately.`,
  },
  'how-to-make-a-ringtone-from-any-song': {
    title: 'How to Make a Ringtone From Any Song (Android and iPhone)',
    description: 'Pick the best 30 seconds of a song, add a smooth fade, and set it as your ringtone. Step-by-step for Android and iPhone, free and without installing an app.',
    category: 'Audio guide',
    date: '2026-12-14',
    readTime: '5 min read',
    tool: { name: 'Ringtone Maker', href: '/tools/ringtone-maker' },
    content: `A custom ringtone is the easiest way to know it's your phone ringing. The trick is to pick a short, catchy part and fade it in and out so it doesn't start or stop abruptly.

## Step 1: cut the ringtone

1. Open the [Ringtone Maker](/tools/ringtone-maker) and add your song.
2. Press "30 s from playhead" after moving the playhead to the chorus, or drag the orange edges around the part you want. 20–30 seconds is ideal.
3. In the Fade section, set fade in to about 1 second and fade out to about 2 seconds.
4. Export as MP3 and download it.

## Step 2: set it on Android

The exact menu names vary by phone brand, but the path is usually:

1. Open **Settings → Sound & vibration → Phone ringtone**.
2. Tap **+**, "My sounds" or "Add ringtone".
3. Pick the MP3 you downloaded (it will be in your Downloads folder).

Samsung, Pixel, OnePlus and Xiaomi phones all support MP3 ringtones this way.

## Step 2: set it on iPhone

iPhones need ringtones in their own format, so the easiest free route is GarageBand (made by Apple):

1. Save the MP3 to the Files app.
2. Open **GarageBand**, start any new project, switch to the track view and import the MP3 from Files using the loop browser.
3. Go back to **My Songs**, long-press the project and choose **Share → Ringtone**.
4. Tap **Export**, then **Use sound as → Standard Ringtone**.

iPhone ringtones can be up to 30 seconds long, so keep your selection within that.

## Tips for a good ringtone

- Start on a strong beat or the first word of the chorus.
- Avoid long quiet intros: the first second is what you'll hear most.
- If the song is quiet, raise the volume to 150% in the Volume section before exporting.

The song never leaves your device while you make the ringtone, and there's no watermark or sign-up.`,
  },
  'how-to-change-the-key-of-a-song': {
    title: 'How to Change the Key of a Song Without Changing Its Speed',
    description: 'Lower a song to fit your voice, match a detuned guitar, or practise in a different key. How pitch shifting works and how many semitones to use.',
    category: 'Audio guide',
    date: '2026-12-14',
    readTime: '4 min read',
    tool: { name: 'Pitch Changer', href: '/tools/pitch-changer' },
    content: `Singers often find a song is just a little too high, and guitarists find a track recorded half a step down. Both problems are solved by changing the key (the pitch) while keeping the tempo the same.

## How to do it

1. Open the [Pitch Changer](/tools/pitch-changer) and add the song.
2. Choose how many semitones to move it. −1 or −2 makes it lower, +1 or +2 makes it higher.
3. Press "Hear 10 s" to check it, then Export and download the MP3.

The length of the song doesn't change, only the key.

## How many semitones?

- **Too high to sing:** try −2 first, then −3 if it's still a strain. Most people only need 1–3 semitones.
- **Guitar tuned to E♭ (half step down):** −1 makes a standard-tuned recording match your guitar. Many rock and metal songs are recorded this way.
- **Drop D or D standard:** −2.
- **Capo:** if a tutorial uses a capo on fret 2 and you don't have one, shift the song −2 and play the open shapes.

## Why big changes sound strange

Pitch shifting stretches the sound and then resamples it. Small shifts are almost invisible, but moving a voice up a full octave (+12) makes it sound like a cartoon, and −12 makes it deep and robotic. That's normal for any pitch shifter, and it's also why ±12 is fun for sound effects.

## Change speed and key together

If you want a "nightcore" or "slowed" edit, change the speed as well as the pitch. The [Audio Speed Changer](/tools/audio-speed-changer) handles both: set the speed, then open the Pitch section in the same editor.`,
  },
  'how-to-password-protect-a-pdf': {
    title: 'How to Password Protect a PDF for Free (Without Uploading It)',
    description: 'Lock a PDF with AES-256 encryption so it only opens with your password. Free, works in any browser, and the file never leaves your device.',
    category: 'PDF guide',
    date: '2026-12-14',
    readTime: '4 min read',
    tool: { name: 'Protect PDF', href: '/tools/protect-pdf' },
    content: `Bank statements, ID scans, contracts and payslips are often sent as PDFs. Adding a password means only someone who knows it can open the file, even if the email or chat gets forwarded.

## Protect a PDF in three steps

1. Open [Protect PDF](/tools/protect-pdf) and choose your file.
2. Type a password twice.
3. Press the protect button and download the locked PDF.

The file is encrypted with **AES-256**, the strongest standard PDF encryption. It opens normally in Adobe Acrobat, Chrome, Edge, Firefox and the Preview app on Mac. They all ask for the password first.

## Why it matters that the file isn't uploaded

Many online PDF tools upload your document to their server to process it. For a private document, that defeats the point of adding a password. Wyori encrypts the file inside your browser, so the unprotected version is never sent anywhere.

## Choosing a good password

- Use at least 10 characters, ideally a short phrase like "blue-river-tiger-42".
- Don't reuse your email or bank password.
- Send the password through a different channel than the file. For example, email the PDF and share the password by phone or SMS.

## If you forget the password

There is no recovery: real encryption can't be bypassed, which is the whole point. Keep an unprotected copy somewhere safe, or store the password in a password manager.

## Removing a password later

If you know the password, [Unlock PDF](/tools/unlock-pdf) removes it so the file opens without asking. It checks the password for real, so it can't be used on someone else's locked file.`,
  },
  'how-to-convert-m4a-to-mp3': {
    title: 'How to Convert M4A to MP3 (iPhone Voice Memos Included)',
    description: 'Turn M4A files, including iPhone voice memos, into MP3 that plays on any phone, PC or car stereo. Free, in your browser, no upload.',
    category: 'Audio guide',
    date: '2026-12-14',
    readTime: '3 min read',
    tool: { name: 'MP3 Converter', href: '/tools/mp3-converter' },
    content: `M4A is the format Apple uses for voice memos and many downloaded songs. It sounds great, but some Android apps, older car stereos, Windows programs and upload forms only accept MP3.

## Convert M4A to MP3

1. Open the [MP3 Converter](/tools/mp3-converter) and add the M4A file.
2. Leave the format on MP3 and pick a quality: 128 kbps for voice, 192 kbps for music.
3. Press Export MP3 and download it.

You can trim the start and end or raise the volume before exporting, in the same step.

## Getting a voice memo off your iPhone

1. Open **Voice Memos** and tap the recording.
2. Tap the **⋯** (more) button, then **Share**, then **Save to Files**.
3. In Safari, open the MP3 Converter and choose the file from the Files app.

The converted MP3 is saved to your Downloads, ready to share on WhatsApp, email or anywhere else.

## Which quality should I pick?

- **128 kbps:** about 1 MB per minute. Perfect for voice notes, lectures and interviews.
- **192 kbps:** about 1.4 MB per minute. The best default for music.
- **320 kbps:** about 2.4 MB per minute, for music you want at the highest MP3 quality.

Converting won't make a recording sound better than the original, so there's no benefit to choosing 320 kbps for a voice memo.

## Other formats

The same converter turns WAV, OGG, FLAC, AAC and the audio from MP4 or WebM videos into MP3. Nothing is uploaded: the conversion runs on your device.`,
  },
}

const EXTRAS: Record<string, Pick<BlogPost, 'answer' | 'tested' | 'updated' | 'art'>> = {
  'how-to-cut-mp3-online': {
    art: 'cut',
    answer:
      'Open a free browser-based audio cutter such as Wyori, drop in the MP3, drag the two edges around the part you want to keep (or type exact start and end times), then export as MP3. Nothing needs to be installed and the file stays on your device.',
    updated: '2026-12-14',
  },
  'how-to-make-a-ringtone-from-any-song': {
    art: 'ringtone',
    answer:
      'Cut a 20–30 second part of the song (usually the chorus), add a 1-second fade in and a 2-second fade out, and export it as MP3. On Android, pick it under Settings → Sound → Phone ringtone; on iPhone, import it into GarageBand and use Share → Ringtone.',
    updated: '2026-12-14',
  },
  'how-to-change-the-key-of-a-song': {
    art: 'pitch',
    answer:
      'Use a pitch changer that keeps the tempo fixed and move the song by semitones: −1 to −3 to make it easier to sing, −1 to match a guitar tuned to E♭, −2 for D tuning. One semitone is one piano key, and 12 semitones is an octave.',
    tested: [
      'Shifting a 20-second 440 Hz test tone by +12 semitones produced 880 Hz (exactly one octave up), and the length stayed at 20.00 seconds.',
    ],
    updated: '2026-12-14',
  },
  'how-to-password-protect-a-pdf': {
    art: 'pdf-lock',
    answer:
      'Use a PDF tool that applies AES-256 encryption, set a password of 10+ characters, and send the password separately from the file. Wyori encrypts the PDF inside your browser, so the unprotected file is never uploaded. A forgotten password cannot be recovered.',
    tested: [
      'A PDF protected with Wyori is saved with the PDF standard security handler revision 6 (V5/R6, AESV3), which is AES-256.',
      'The original text no longer appears anywhere in the encrypted file. Opening it with a wrong password was rejected, and the correct password restored the full content.',
    ],
    updated: '2026-12-14',
  },
  'how-to-convert-m4a-to-mp3': {
    art: 'convert',
    answer:
      'Open a browser-based MP3 converter, add the M4A file, choose 128 kbps for voice or 192 kbps for music, and export. For iPhone voice memos, first use Share → Save to Files, then pick the file from the Files app.',
    tested: [
      'An MP3 exported at 320 kbps measured 6.1 MB for 160 seconds of stereo audio, which matches the expected ~2.4 MB per minute.',
      'Converted files start with a genuine MPEG-1 Layer III frame header, so they play on any MP3 player rather than being renamed WAV files.',
    ],
    updated: '2026-12-14',
  },
  'how-to-extract-audio-from-video-online-free': {
    art: 'extract',
    answer:
      'Drop the video (MP4, WebM or MOV) into a browser-based audio extractor, optionally trim it, and export as MP3: 128 kbps for speech or 192 kbps for music. The audio track is read and saved on your device without uploading the video.',
    updated: '2026-12-14',
  },
  'how-to-boost-audio-volume-online': {
    art: 'volume',
    answer:
      'Raise the gain to 150–200% with a volume booster that includes a limiter, so loud peaks are held back instead of clipping. Going above 300% only helps very quiet recordings, and it also makes background noise louder.',
    tested: [
      'A test file boosted to 400% with Wyori had zero clipped samples: the peak level stayed at 0.98 of full scale.',
    ],
    updated: '2026-12-14',
  },
  'how-to-speed-up-audio-without-changing-pitch': {
    art: 'speed',
    answer:
      'Use a speed changer that time-stretches the audio (instead of simply playing it faster): 1.25×–1.5× for podcasts, 1.75×–2× for lectures, 0.75× for learning languages. Time-stretching keeps voices at their normal pitch.',
    tested: [
      'A 20-second 440 Hz test tone exported at 2× speed came out 10.03 seconds long and still measured 440 Hz, so the pitch did not change.',
      'A 4-minute stereo song exported at 1.5× speed came out exactly 2:40 long.',
    ],
    updated: '2026-12-14',
  },
}

const BASE_POSTS: Record<string, BlogPost> = { ...TOOL_GUIDES, ...AUDIO_GUIDES, ...LEGACY_POSTS }

export const POSTS: Record<string, BlogPost> = Object.fromEntries(
  Object.entries(BASE_POSTS).map(([slug, post]) => [slug, { ...post, ...(EXTRAS[slug] ?? {}) }])
)

/** Question/answer pairs written in a post as a bold question line followed by its answer. */
export function extractFaqs(content: string): { q: string; a: string }[] {
  const blocks = content.split('\n\n')
  const out: { q: string; a: string }[] = []
  for (let i = 0; i < blocks.length - 1; i++) {
    const m = blocks[i].match(/^\*\*(.+\?)\*\*$/)
    if (m) out.push({ q: m[1], a: blocks[i + 1].replace(/\*\*/g, '').replace(/\[([^\]]+)\]\([^)]+\)/g, '$1') })
  }
  return out
}
export const BLOG_SLUGS = Object.keys(POSTS)
