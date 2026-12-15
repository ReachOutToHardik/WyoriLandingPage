import type { Metadata } from 'next'
import { CALCULATOR_TOOLS } from '@/lib/calculatorToolsData'
import CalculatorLayout from '@/components/CalculatorLayout'
import CGPAToPercentageCalculator from '@/components/CGPAToPercentageCalculator'

const config = CALCULATOR_TOOLS['cgpa-to-percentage-calculator']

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

export default function CgpaToPercentageCalculatorPage() {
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
    step: config.howToSteps.map((s) => ({
      '@type': 'HowToStep',
      name: s.title,
      text: s.desc,
    })),
  }

  const softwareSchema = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: config.pageHeading,
    applicationCategory: 'UtilitiesApplication',
    operatingSystem: 'Any',
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'INR',
    },
  }

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(howToSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareSchema) }} />
      <CalculatorLayout toolData={config}>
        <CGPAToPercentageCalculator />
      </CalculatorLayout>
    </>
  )
}
