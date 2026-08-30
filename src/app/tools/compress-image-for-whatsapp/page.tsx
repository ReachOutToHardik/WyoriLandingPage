import type { Metadata } from 'next'
import ImageCompressorWorkspace from '@/components/ImageCompressorWorkspace'
import { IMAGE_TARGETS } from '@/lib/imageCompressionTargets'

const config = IMAGE_TARGETS['whatsapp']

export const metadata: Metadata = {
  title: config.metaTitle,
  description: config.metaDescription,
  keywords: config.keywords,
  alternates: { canonical: `https://wyori.app/tools/${config.slug}` },
  openGraph: {
    title: config.metaTitle,
    description: config.metaDescription,
    url: `https://wyori.app/tools/${config.slug}`,
    siteName: 'Wyori',
    type: 'website',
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
      { '@type': 'HowToStep', name: 'Select Target Size', text: `Set your target compression size to ${config.targetKB} KB.` },
      { '@type': 'HowToStep', name: 'Upload Your Image', text: 'Upload your JPG, PNG, or WebP photo into the browser tool.' },
      { '@type': 'HowToStep', name: 'Download Compressed File', text: `Download your optimized image guaranteed to stay under ${config.targetKB} KB.` },
    ],
  }

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(howToSchema) }} />
      <ImageCompressorWorkspace
        initialTargetKB={config.targetKB}
        headingTitle={config.pageHeading}
        headingSubtitle={config.pageSubtitle}
        faqList={config.faq}
        activeSlug={config.slug}
      />
    </>
  )
}
