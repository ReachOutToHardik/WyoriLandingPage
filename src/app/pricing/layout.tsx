import type { Metadata } from 'next'
import { pricingFaqSchema, breadcrumbSchema } from '@/lib/metadata'

export const metadata: Metadata = {
  // Link-shortener product page: kept reachable, but out of the index while Wyori focuses on tools
  robots: { index: false, follow: true },
  title: 'Pricing — Plans for Every Team Size',
  description: 'Compare Wyori pricing plans. Free tier with 50 links/month. Paid plans from ₹299/month with custom domains, analytics, QR codes, and team workspaces. No click limits.',
  alternates: { canonical: 'https://www.wyori.app/pricing' },
  keywords: [
    'wyori pricing',
    'url shortener pricing',
    'link shortener plans',
    'free url shortener',
    'branded links pricing',
    'link management pricing',
    'custom domain pricing',
    'short link plans India',
  ],
  openGraph: {
    title: 'Pricing — Plans for Every Team Size',
    description: 'Compare Wyori plans. Free tier included. Custom domains, analytics, and team workspaces from ₹299/month.',
    url: 'https://www.wyori.app/pricing',
    type: 'website',
  },
}

export default function PricingLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(pricingFaqSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            breadcrumbSchema([
              { name: 'Home', url: 'https://www.wyori.app' },
              { name: 'Pricing', url: 'https://www.wyori.app/pricing' },
            ])
          ),
        }}
      />
      {children}
    </>
  )
}
