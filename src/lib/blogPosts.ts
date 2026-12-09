export interface BlogPost {
  title: string
  description: string
  category: string
  date: string
  readTime: string
  content: string
  /** tool this guide is about, shown as the call to action */
  tool?: { name: string; href: string }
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

export const POSTS: Record<string, BlogPost> = { ...AUDIO_GUIDES, ...LEGACY_POSTS }
export const BLOG_SLUGS = Object.keys(POSTS)
