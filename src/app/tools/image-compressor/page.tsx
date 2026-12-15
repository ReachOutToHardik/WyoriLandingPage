import type { Metadata } from 'next'
import ImageCompressorWorkspace from '@/components/ImageCompressorWorkspace'

export const metadata: Metadata = {
  title: 'Free Online Image Compressor — Compress to Exact KB or MB',
  description:
    'Compress JPG, PNG, and WebP images to exact target sizes (20KB, 50KB, 100KB, 200KB, 1MB). 100% private in your browser, zero uploads, no file limits.',
  keywords: [
    'image compressor',
    'compress image online',
    'compress image to exact kb',
    'photo compressor',
    'compress jpg free',
    'compress png online',
    'image size reducer',
    'reduce photo size in kb',
    'batch image compressor',
    'image compressor to 50kb',
    'image compressor to 20kb',
  ],
  alternates: { canonical: 'https://www.wyori.app/tools/image-compressor' },
  openGraph: {
    title: 'Free Online Image Compressor — Compress to Exact KB',
    description: 'Compress JPG, PNG, WebP to exact target sizes. 100% private in your browser.',
    url: 'https://www.wyori.app/tools/image-compressor',
    siteName: 'Wyori',
    type: 'website',
    images: [{ url: '/og?p=/tools/image-compressor', width: 1200, height: 630 }],
  },
  twitter: { card: 'summary_large_image', images: ['/og?p=/tools/image-compressor'] },
}

const masterFaq = [
  { q: 'How does Wyori Image Compressor work?', a: 'Wyori runs an intelligent binary search compression engine directly in your web browser using HTML5 Canvas. It automatically calculates the best quality and dimension settings to hit your exact target KB size without uploading your images to external servers.' },
  { q: 'What image formats can I compress?', a: 'You can compress JPG, JPEG, PNG, WebP, GIF, and BMP files. Output can be saved as high-quality JPG or modern WebP.' },
  { q: 'Is there a daily limit or watermark?', a: 'Zero limits, zero watermarks, and no sign up required. You can compress as many images as you need for free.' },
  { q: 'Are my private photos uploaded to any server?', a: 'Never. All processing happens locally on your computer or phone. Your photos never leave your device.' },
]

const masterParagraphs = [
  'Wyori Image Compressor is a modern, high-precision media optimization engine designed to solve the common issue of images being rejected by upload portals due to arbitrary file size limits. Whether you are submitting credentials for competitive government exams, uploading passport photos, optimizing e-commerce product catalogs, or sharing graphics on Discord, Wyori guarantees that your file strictly meets your required byte ceiling without unnecessary quality degradation.',
  'Unlike traditional web compressors that apply a fixed, blanket compression percentage, Wyori features a proprietary binary search algorithm running locally on your device. It analyzes image entropy, optimizes chrominance subsampling, and balances quantization matrices across multiple fast passes in milliseconds. This allows high-resolution 10MB+ photos to be reduced down to 20KB, 50KB, or 100KB while preserving razor-sharp text, clean facial contours, and natural color reproduction.',
  'Data privacy is fundamental to Wyori. All conversion and compression calculations occur inside your browser using client-side WebAssembly and HTML5 Canvas APIs. Your photos never leave your computer or smartphone, ensuring 100% security for private identification documents, biometric scans, and confidential work assets.'
]

const masterSpecs = [
  { spec: 'Supported Input Formats', required: 'Any modern image file', wyori: 'JPG, JPEG, PNG, WebP, GIF, BMP' },
  { spec: 'Output Formats', required: 'Portal compatible formats', wyori: 'High-clarity JPG, Next-gen WebP, Alpha PNG' },
  { spec: 'Compression Target Precision', required: 'Strict byte ceilings (e.g. 20KB, 50KB)', wyori: 'Exact binary-search target targeting' },
  { spec: 'Data Privacy & Storage', required: 'Must protect personal ID photos', wyori: '100% Client-side sandbox (Zero server uploads)' },
  { spec: 'Daily Upload Limits', required: 'No paywalls or subscription barriers', wyori: 'Unlimited batch usage, free forever' },
]

const masterTips = [
  { title: 'Use Exact Target Sizing', desc: 'Select from popular presets (20KB, 50KB, 100KB) or enter any custom target KB to ensure your files pass portal filters on the first try.' },
  { title: 'Interactive Before/After Comparison', desc: 'Click the Eye icon on any compressed image to inspect the split-view comparison and verify pixel clarity before downloading.' },
  { title: 'Direct Share via Wyori Short Links', desc: 'Need to share your compressed files via email or messaging? Generate a trackable Wyori short link right from the workspace.' },
]

export default function ImageCompressorMasterPage() {
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: masterFaq.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  }

  const softwareSchema = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: 'Wyori Image Compressor',
    applicationCategory: 'MultimediaApplication',
    operatingSystem: 'Any',
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'USD',
    },
  }

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareSchema) }} />
      <ImageCompressorWorkspace
        initialTargetKB={50}
        headingTitle="Free Online Image Compressor"
        headingSubtitle="Compress JPG, PNG, and WebP images to exact target file sizes in seconds. 100% private in your browser, no upload limits."
        faqList={masterFaq}
        activeSlug="image-compressor"
        overviewTitle="High-Precision Image Compression for Every Application"
        overviewParagraphs={masterParagraphs}
        specs={masterSpecs}
        tips={masterTips}
      />
    </>
  )
}
