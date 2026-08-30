import type { Metadata } from 'next'
import ImageCompressorWorkspace from '@/components/ImageCompressorWorkspace'

export const metadata: Metadata = {
  title: 'Free Online Image Compressor — Compress to Exact KB or MB | Wyori',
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
  alternates: { canonical: 'https://wyori.app/tools/image-compressor' },
  openGraph: {
    title: 'Free Online Image Compressor — Compress to Exact KB | Wyori',
    description: 'Compress JPG, PNG, WebP to exact target sizes. 100% private in your browser.',
    url: 'https://wyori.app/tools/image-compressor',
    siteName: 'Wyori',
    type: 'website',
  },
}

const masterFaq = [
  { q: 'How does Wyori Image Compressor work?', a: 'Wyori runs an intelligent binary search compression engine directly in your web browser using HTML5 Canvas. It automatically calculates the best quality and dimension settings to hit your exact target KB size without uploading your images to external servers.' },
  { q: 'What image formats can I compress?', a: 'You can compress JPG, JPEG, PNG, WebP, GIF, and BMP files. Output can be saved as high-quality JPG or modern WebP.' },
  { q: 'Is there a daily limit or watermark?', a: 'Zero limits, zero watermarks, and no sign up required. You can compress as many images as you need for free.' },
  { q: 'Are my private photos uploaded to any server?', a: 'Never. All processing happens locally on your computer or phone. Your photos never leave your device.' },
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

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <ImageCompressorWorkspace
        initialTargetKB={50}
        headingTitle="Free Online Image Compressor"
        headingSubtitle="Compress JPG, PNG, and WebP images to exact target file sizes in seconds. 100% private in your browser, no upload limits."
        faqList={masterFaq}
        activeSlug="image-compressor"
      />
    </>
  )
}
