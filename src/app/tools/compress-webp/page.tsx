import type { Metadata } from 'next'
import ImageCompressorWorkspace from '@/components/ImageCompressorWorkspace'
import { IMAGE_TARGETS } from '@/lib/imageCompressionTargets'

const config = IMAGE_TARGETS['compress-webp']

export const metadata: Metadata = {
  title: 'Compress WebP Images Online Free — Reduce WebP File Size Instantly | Wyori',
  description: 'Shrink WebP image file size by 50-80% online for free. Optimize WebP images for web, reduce load time. No upload, no signup, browser-based. Try free →',
  keywords: [
    'compress webp',
    'compress webp online',
    'webp compressor',
    'webp compression online',
    'webp optimizer',
    'webp image compressor',
    'compress webp image online',
    'webp image optimizer',
    'reduce webp size',
    'shrink webp',
    'compress webp images',
    'webp compress online',
    'optimize webp',
    'webp size reducer',
    'compress webp file',
    'reduce webp file size',
    'image compress webp',
    'webp compression',
    'png size reducer',
    'shrink png',
  ],
  alternates: { canonical: `https://wyori.app/tools/${config.slug}` },
  openGraph: {
    title: 'Free WebP Compressor Online — Reduce WebP File Size | Wyori',
    description: 'Compress and optimize WebP images online for free. Reduce file size by up to 80% without losing quality.',
    url: `https://wyori.app/tools/${config.slug}`,
    siteName: 'Wyori',
    type: 'website',
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'Compress WebP Online - Wyori' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Free WebP Compressor Online | Wyori',
    description: 'Shrink WebP image size by 50-80% free. Browser-based, no signup.',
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
