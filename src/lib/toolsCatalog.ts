import {
  Scissors,
  Volume2,
  Gauge,
  Mic,
  Video,
  Music,
  Music2,
  Waves,
  Undo2,
  BellRing,
  Image as ImageIcon,
  FileImage,
  PenLine,
  Layers,
  FileText,
  Lock,
  Unlock,
  Stamp,
  RotateCw,
  Trash2,
  Hash,
  Percent,
  Tag,
  Calendar,
  Activity,
  Landmark,
  Coins,
  Receipt,
  CircleDollarSign,
  Thermometer,
  Wallet,
  Sparkles,
  ShieldCheck,
  type LucideIcon,
} from 'lucide-react'

export interface Tool {
  name: string
  desc: string
  href: string
  icon: LucideIcon
  popular?: boolean
  isNew?: boolean
}

export interface ToolCategory {
  id: 'audio' | 'pdf' | 'image' | 'calculators'
  name: string
  tagline: string
  tools: Tool[]
}

/** Single source of truth for every tool on the site (homepage, /tools hub, related links). */
export const AUDIO_TOOLS: Tool[] = [
  { name: 'Audio Cutter & Trimmer', desc: 'Cut MP3 and audio files to the exact second.', href: '/tools/audio-trimmer', icon: Scissors, popular: true },
  { name: 'Audio Speed Changer', desc: 'Speed up or slow down audio without the chipmunk effect.', href: '/tools/audio-speed-changer', icon: Gauge, popular: true },
  { name: 'Volume Booster', desc: 'Make quiet audio up to 4× louder without distortion.', href: '/tools/volume-booster', icon: Volume2, popular: true },
  { name: 'Extract Audio from Video', desc: 'Pull the MP3 soundtrack out of any MP4, WebM or MOV.', href: '/tools/audio-extractor', icon: Video, popular: true },
  { name: 'MP3 Converter', desc: 'Convert WAV, M4A, OGG, FLAC and video files to MP3.', href: '/tools/mp3-converter', icon: Music, isNew: true },
  { name: 'Pitch Changer', desc: 'Change the key of a song up or down, same speed.', href: '/tools/pitch-changer', icon: Music2, isNew: true },
  { name: 'Bass Booster', desc: 'Add punchy, clean bass to any song or recording.', href: '/tools/bass-booster', icon: Waves, isNew: true },
  { name: 'Reverse Audio', desc: 'Play any sound or voice backwards in one click.', href: '/tools/reverse-audio', icon: Undo2, isNew: true },
  { name: 'Ringtone Maker', desc: 'Cut a 30-second ringtone from any song, with fades.', href: '/tools/ringtone-maker', icon: BellRing, isNew: true },
  { name: 'Voice Recorder', desc: 'Record your microphone and save it as an audio file.', href: '/tools/voice-recorder', icon: Mic },
]

export const PDF_TOOLS: Tool[] = [
  { name: 'Merge PDF', desc: 'Combine several PDFs into one file.', href: '/tools/merge-pdf', icon: Layers, popular: true },
  { name: 'Split PDF', desc: 'Pull out pages or split a PDF into parts.', href: '/tools/split-pdf', icon: FileText },
  { name: 'PDF to Image', desc: 'Turn PDF pages into PNG or JPG images.', href: '/tools/pdf-to-image', icon: FileImage, popular: true },
  { name: 'Image to PDF', desc: 'Make a PDF from JPG, PNG or WebP photos.', href: '/tools/image-to-pdf', icon: ImageIcon },
  { name: 'Protect PDF', desc: 'Add a password to a PDF.', href: '/tools/protect-pdf', icon: Lock },
  { name: 'Unlock PDF', desc: 'Remove a PDF password you know.', href: '/tools/unlock-pdf', icon: Unlock },
  { name: 'Rotate PDF', desc: 'Fix sideways or upside-down pages.', href: '/tools/rotate-pdf', icon: RotateCw },
  { name: 'Delete PDF Pages', desc: 'Remove blank or unwanted pages.', href: '/tools/delete-pdf-pages', icon: Trash2 },
  { name: 'Add Watermark', desc: 'Stamp text across every page.', href: '/tools/add-watermark', icon: Stamp },
  { name: 'Add Page Numbers', desc: 'Number the pages of any PDF.', href: '/tools/add-page-numbers', icon: Hash },
]

export const IMAGE_TOOLS: Tool[] = [
  { name: 'Image Compressor', desc: 'Shrink JPG, PNG and WebP to any size you need.', href: '/tools/image-compressor', icon: ImageIcon, popular: true },
  { name: 'Compress to 20KB', desc: 'For exam and government form uploads.', href: '/tools/compress-image-to-20kb', icon: FileImage },
  { name: 'Compress to 50KB', desc: 'For job, visa and application forms.', href: '/tools/compress-image-to-50kb', icon: FileImage },
  { name: 'Compress to 100KB', desc: 'Small, sharp images for web and email.', href: '/tools/compress-image-to-100kb', icon: FileImage },
  { name: 'Passport Photo Size', desc: 'Hit passport and visa photo limits.', href: '/tools/compress-image-for-passport', icon: FileImage },
  { name: 'Compress Signature', desc: 'Signature scans for online forms.', href: '/tools/compress-signature', icon: PenLine },
  { name: 'Compress JPG', desc: 'Smaller JPEGs, same look.', href: '/tools/compress-jpg', icon: ImageIcon },
  { name: 'Compress PNG', desc: 'Smaller PNGs, transparency kept.', href: '/tools/compress-png', icon: ImageIcon },
]

export const CALCULATOR_TOOLS_LIST: Tool[] = [
  { name: 'Percentage Calculator', desc: 'Percent of, percent change and more.', href: '/tools/percentage-calculator', icon: Percent, popular: true },
  { name: 'Discount Calculator', desc: 'Sale price and how much you save.', href: '/tools/discount-calculator', icon: Tag, popular: true },
  { name: 'Age Calculator', desc: 'Exact age in years, months and days.', href: '/tools/age-calculator', icon: Calendar },
  { name: 'BMI Calculator', desc: 'Body mass index, metric or imperial.', href: '/tools/bmi-calculator', icon: Activity },
  { name: 'Compound Interest', desc: 'Growth with daily to yearly compounding.', href: '/tools/compound-interest-calculator', icon: Sparkles },
  { name: 'Simple Interest', desc: 'Interest from principal, rate and time.', href: '/tools/simple-interest-calculator', icon: Percent },
  { name: 'Tip Calculator', desc: 'Tip and bill split for any group.', href: '/tools/tip-calculator', icon: Coins },
  { name: 'Currency Converter', desc: 'Convert between 35+ currencies.', href: '/tools/currency-converter', icon: CircleDollarSign },
  { name: 'Temperature Converter', desc: '°C, °F and Kelvin, instantly.', href: '/tools/temperature-converter', icon: Thermometer },
  { name: 'Salary Calculator', desc: 'Hourly, monthly and yearly pay.', href: '/tools/salary-calculator', icon: Wallet },
  { name: 'EMI Calculator', desc: 'Monthly loan payment and interest.', href: '/tools/emi-calculator', icon: Landmark },
  { name: 'GST Calculator', desc: 'Add or remove GST at any rate.', href: '/tools/gst-calculator', icon: Receipt },
  { name: 'SIP Calculator', desc: 'Mutual fund SIP returns.', href: '/tools/sip-calculator', icon: Coins },
  { name: 'FD Calculator', desc: 'Fixed deposit maturity value.', href: '/tools/fd-calculator', icon: Landmark },
  { name: 'RD Calculator', desc: 'Recurring deposit maturity.', href: '/tools/rd-calculator', icon: Receipt },
  { name: 'PPF Calculator', desc: '15-year PPF maturity.', href: '/tools/ppf-calculator', icon: ShieldCheck },
  { name: 'Home Loan EMI', desc: 'Housing loan EMI and interest.', href: '/tools/home-loan-emi-calculator', icon: Landmark },
  { name: 'Car Loan EMI', desc: 'Auto loan EMI with down payment.', href: '/tools/car-loan-emi-calculator', icon: Landmark },
  { name: 'Personal Loan EMI', desc: 'Personal loan EMI and interest.', href: '/tools/personal-loan-emi-calculator', icon: Landmark },
  { name: 'Gratuity Calculator', desc: 'Gratuity under the 1972 Act.', href: '/tools/gratuity-calculator', icon: Wallet },
  { name: 'Marks Percentage', desc: 'Exam marks to percentage.', href: '/tools/marks-percentage-calculator', icon: Percent },
  { name: 'CGPA to Percentage', desc: 'CGPA × 9.5 and other formulas.', href: '/tools/cgpa-to-percentage-calculator', icon: Percent },
]

export const TOOL_CATEGORIES: ToolCategory[] = [
  { id: 'audio', name: 'Audio tools', tagline: 'Cut, speed up, boost and convert audio, right in your browser.', tools: AUDIO_TOOLS },
  { id: 'pdf', name: 'PDF tools', tagline: 'Merge, split, convert and protect PDFs without uploading them.', tools: PDF_TOOLS },
  { id: 'image', name: 'Image tools', tagline: 'Compress photos to the exact size a form or app needs.', tools: IMAGE_TOOLS },
  { id: 'calculators', name: 'Calculators', tagline: 'Quick answers for money, school, health and everyday maths.', tools: CALCULATOR_TOOLS_LIST },
]

export const ALL_TOOLS: Tool[] = TOOL_CATEGORIES.flatMap((c) => c.tools)

/** Exact-size and per-site image compressor pages (real, distinct searches). Linked from /tools. */
export const IMAGE_SIZE_PAGES: { name: string; href: string }[] = [
  ['10kb', '10KB'], ['15kb', '15KB'], ['25kb', '25KB'], ['30kb', '30KB'], ['40kb', '40KB'], ['200kb', '200KB'],
  ['300kb', '300KB'], ['500kb', '500KB'], ['1mb', '1MB'], ['2mb', '2MB'], ['3mb', '3MB'], ['5mb', '5MB'],
].map(([slug, label]) => ({ name: `Compress to ${label}`, href: `/tools/compress-image-to-${slug}` }))
  .concat([
    { name: 'Compress WebP', href: '/tools/compress-webp' },
    { name: 'For Discord', href: '/tools/compress-image-for-discord' },
    { name: 'For WhatsApp', href: '/tools/compress-image-for-whatsapp' },
    { name: 'For email', href: '/tools/compress-image-for-email' },
    { name: 'For Instagram', href: '/tools/compress-image-for-instagram' },
    { name: 'SSC photo & sign', href: '/tools/compress-photo-for-ssc' },
    { name: 'UPSC photo & sign', href: '/tools/compress-photo-for-upsc' },
    { name: 'NEET photo', href: '/tools/compress-photo-for-neet' },
  ])

/** Guide that explains each tool (tool ↔ guide links build a topic cluster). Kept small for client bundles. */
export const GUIDE_FOR_TOOL: Record<string, { slug: string; title: string }> = {
  '/tools/audio-trimmer': { slug: 'how-to-cut-mp3-online', title: 'How to cut an MP3 on any phone or computer' },
  '/tools/ringtone-maker': { slug: 'how-to-make-a-ringtone-from-any-song', title: 'How to make a ringtone from any song' },
  '/tools/pitch-changer': { slug: 'how-to-change-the-key-of-a-song', title: 'How to change the key of a song' },
  '/tools/mp3-converter': { slug: 'how-to-convert-m4a-to-mp3', title: 'How to convert M4A to MP3' },
  '/tools/audio-extractor': { slug: 'how-to-extract-audio-from-video-online-free', title: 'How to extract audio from a video' },
  '/tools/volume-booster': { slug: 'how-to-boost-audio-volume-online', title: 'How to make quiet audio louder without distortion' },
  '/tools/audio-speed-changer': { slug: 'how-to-speed-up-audio-without-changing-pitch', title: 'How to speed up audio without the chipmunk effect' },
  '/tools/protect-pdf': { slug: 'how-to-password-protect-a-pdf', title: 'How to password protect a PDF' },
}

/** Format-specific converter pages (each targets a distinct search, with its own format facts). */
export const FORMAT_PAGES: { name: string; href: string }[] = [
  { name: 'WhatsApp audio to MP3', href: '/tools/whatsapp-audio-to-mp3' },
  { name: 'WAV to MP3', href: '/tools/wav-to-mp3' },
  { name: 'FLAC to MP3', href: '/tools/flac-to-mp3' },
  { name: 'OGG to MP3', href: '/tools/ogg-to-mp3' },
  { name: 'MP3 to WAV', href: '/tools/mp3-to-wav' },
  { name: 'M4A to MP3', href: '/tools/mp3-converter' },
  { name: 'MP4 to MP3', href: '/tools/audio-extractor' },
]
