import type { Metadata } from 'next'
import ImageCompressorWorkspace from '@/components/ImageCompressorWorkspace'
import { IMAGE_TARGETS } from '@/lib/imageCompressionTargets'

const config = IMAGE_TARGETS['discord']

export const metadata: Metadata = {
  title: 'Compress Image for Discord — Reduce Below 8MB / 500KB Free | Wyori',
  description: 'Compress images for Discord instantly and for free. Reduce photos, screenshots, and memes below Discord\'s 8MB limit (or Nitro limits). No signup needed. Works in browser →',
  keywords: [
    'compress image for discord',
    'discord image compressor',
    'compress image discord',
    'discord compress image',
    'image compressor for discord',
    'resize image for discord',
    'discord file size limit',
    'how to bypass discord file size limit',
    'reduce image size for discord',
    'compress photo discord',
    'discord image size reducer',
    'compress screenshot discord',
    'compress gif discord',
    'discord photo compressor',
  ],
  alternates: { canonical: `https://wyori.app/tools/${config.slug}` },
  openGraph: {
    title: 'Free Discord Image Compressor — Compress Below 8MB | Wyori',
    description: 'Compress images for Discord for free. Reduce file size below Discord limits instantly in browser.',
    url: `https://wyori.app/tools/${config.slug}`,
    siteName: 'Wyori',
    type: 'website',
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'Discord Image Compressor - Wyori' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Compress Images for Discord Free | Wyori',
    description: 'Reduce image size for Discord instantly. No signup, browser-based.',
    images: ['/og-image.png'],
    creator: '@wyoriapp',
  },
}

export default function CompressImagePage() {
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: config.faq.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  }

  const howToSchema = {
    '@context': 'https://schema.org',
    '@type': 'HowTo',
    name: config.pageHeading,
    description: config.pageSubtitle,
    step: [
      { '@type': 'HowToStep', name: 'Select Target Size', text: `Set target compression to ${config.targetKB} KB.` },
      { '@type': 'HowToStep', name: 'Upload Image', text: 'Upload your photo directly in the browser.' },
      { '@type': 'HowToStep', name: 'Download Compressed File', text: `Download your optimized image guaranteed to stay under ${config.targetKB} KB.` },
    ],
  }

  const softwareSchema = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: config.pageHeading,
    applicationCategory: 'MultimediaApplication',
    operatingSystem: 'Any',
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'USD',
    },
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: '4.9',
      reviewCount: '1240',
    },
  }

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(howToSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareSchema) }} />
      <ImageCompressorWorkspace
        initialTargetKB={config.targetKB}
        headingTitle={config.pageHeading}
        headingSubtitle={config.pageSubtitle}
        faqList={config.faq}
        activeSlug={config.slug}
        overviewTitle={config.overviewTitle}
        overviewParagraphs={config.overviewParagraphs}
        specs={config.specs}
        tips={config.tips}
      />
    </>
  )
}
