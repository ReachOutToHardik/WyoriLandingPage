import type { Metadata } from 'next'
import PricingPageContent from './page-content'

export const metadata: Metadata = {
  // Link-shortener product page: kept reachable, but out of the index while Wyori focuses on tools
  robots: { index: false, follow: true },
  title: 'Pricing — Choose Your Link Management Plan',
  description: 'Pricing plans for Wyori. Get started with 50 links per month free, or upgrade for custom domains, real-time analytics, and advanced team workspaces.',
  alternates: { canonical: 'https://www.wyori.app/pricing' },
  keywords: [
    'url shortener pricing', 'link tracker plans', 'branded link domain cost',
    'cheap url shortener', 'bitly pricing alternative', 'dub.co free plan comparison',
  ],
}

export default function PricingPage() {
  return <PricingPageContent />
}
