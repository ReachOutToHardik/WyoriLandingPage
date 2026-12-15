import type { Metadata } from 'next'
import { CALCULATOR_TOOLS } from '@/lib/calculatorToolsData'
import CalculatorLayout from '@/components/CalculatorLayout'
import HomeLoanEMICalculator from '@/components/HomeLoanEMICalculator'
import Link from 'next/link'
import { HOME_LOAN_AMOUNTS, emi, inr } from '@/lib/homeLoanAmounts'

const config = CALCULATOR_TOOLS['home-loan-emi-calculator']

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

export default function HomeLoanEmiCalculatorPage() {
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
        <HomeLoanEMICalculator />
        <nav aria-label="Home loan EMI by amount" className="mt-10 space-y-4">
          <h2 className="text-xl sm:text-2xl font-serif font-extrabold text-charcoal dark:text-white">
            Home Loan EMI by Loan Amount (8.5%, 20 years)
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2">
            {HOME_LOAN_AMOUNTS.map((a) => (
              <Link
                key={a.slug}
                href={`/tools/home-loan-emi-calculator/${a.slug}`}
                className="group rounded-xl border border-border dark:border-neutral-800 bg-white dark:bg-[#080809] px-3 py-2.5 hover:border-[#FF5A00] transition-colors"
              >
                <div className="text-xs font-bold text-charcoal dark:text-white group-hover:text-[#FF5A00]">{a.label} Home Loan EMI</div>
                <div className="text-[11px] text-medium-gray dark:text-neutral-400">{inr(emi(a.amount, 8.5, 20))}/month</div>
              </Link>
            ))}
          </div>
        </nav>
      </CalculatorLayout>
    </>
  )
}
