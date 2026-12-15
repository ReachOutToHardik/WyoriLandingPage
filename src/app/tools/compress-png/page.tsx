import type { Metadata } from 'next'
import ImageCompressorWorkspace from '@/components/ImageCompressorWorkspace'
import { IMAGE_TARGETS } from '@/lib/imageCompressionTargets'

const config = IMAGE_TARGETS['compress-png']

export const metadata: Metadata = {
  title: config.metaTitle,
  description: config.metaDescription,
  keywords: config.keywords,
  alternates: { canonical: `https://www.wyori.app/tools/${config.slug}` },
  openGraph: {
    title: config.metaTitle,
    description: config.metaDescription,
    url: `https://www.wyori.app/tools/${config.slug}`,
    siteName: 'Wyori',
    type: 'website',
    images: [{ url: `/og?p=/tools/${config.slug}`, width: 1200, height: 630 }],
  },
  twitter: { card: 'summary_large_image', images: [`/og?p=/tools/${config.slug}`] },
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
