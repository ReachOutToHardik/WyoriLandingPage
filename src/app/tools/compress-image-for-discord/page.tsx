import type { Metadata } from 'next'
import ImageCompressorWorkspace from '@/components/ImageCompressorWorkspace'
import { IMAGE_TARGETS } from '@/lib/imageCompressionTargets'

const config = IMAGE_TARGETS['discord']

export const metadata: Metadata = {
  title: 'Compress Images for Discord Upload Limits',
  description: 'Shrink photos, screenshots and memes to fit Discord’s upload limit without visible quality loss. Free, in your browser, nothing uploaded.',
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
  alternates: { canonical: `https://www.wyori.app/tools/${config.slug}` },
  openGraph: {
    title: 'Free Discord Image Compressor — Compress Below 8MB',
    description: 'Compress images for Discord for free. Reduce file size below Discord limits instantly in browser.',
    url: `https://www.wyori.app/tools/${config.slug}`,
    siteName: 'Wyori',
    type: 'website',
    images: [{ url: '/og?p=/tools/compress-image-for-discord', width: 1200, height: 630, alt: 'Discord Image Compressor - Wyori' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Compress Images for Discord Free',
    description: 'Reduce image size for Discord instantly. No signup, browser-based.',
    images: ['/og?p=/tools/compress-image-for-discord'],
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
