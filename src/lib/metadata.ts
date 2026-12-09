import type { Metadata } from 'next'

const SITE_URL = 'https://www.wyori.app'
const SITE_NAME = 'Wyori'
const DEFAULT_DESCRIPTION = 'Free online audio, PDF and image tools plus everyday calculators. Everything runs in your browser, so your files never leave your device.'

export function createMetadata({
  title,
  description,
  path = '',
  image,
  noIndex = false,
  keywords = [],
}: {
  title: string
  description?: string
  path?: string
  image?: string
  noIndex?: boolean
  keywords?: string[]
}): Metadata {
  const fullTitle = path === '' ? `${SITE_NAME} — ${title}` : `${title} | ${SITE_NAME}`
  const desc = description || DEFAULT_DESCRIPTION
  const url = `${SITE_URL}${path}`
  const ogImage = image || `${SITE_URL}/og-image.png`

  return {
    title: fullTitle,
    description: desc,
    metadataBase: new URL(SITE_URL),
    keywords: keywords.length > 0 ? keywords : undefined,
    alternates: {
      canonical: url,
    },
    openGraph: {
      title: fullTitle,
      description: desc,
      url,
      siteName: SITE_NAME,
      images: [{ url: ogImage, width: 1200, height: 630, alt: fullTitle }],
      locale: 'en_US',
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title: fullTitle,
      description: desc,
      images: [ogImage],
      creator: '@wyoriapp',
    },
    robots: noIndex ? { index: false, follow: false } : { index: true, follow: true },
  }
}

export function jsonLd(data: Record<string, unknown>) {
  return {
    __html: JSON.stringify(data),
  }
}

// ─── Organization Schema ───
export const organizationSchema = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'Wyori',
  url: SITE_URL,
  logo: `${SITE_URL}/wyori-logo-lightmode.png`,
  description: DEFAULT_DESCRIPTION,
  foundingDate: '2025',
  sameAs: [
    'https://twitter.com/wyoriapp',
    'https://github.com/ReachOutToHardik/WyoriLandingPage',
    'https://linkedin.com/company/wyori',
  ],
  contactPoint: {
    '@type': 'ContactPoint',
    email: 'hello@wyori.app',
    contactType: 'customer support',
    availableLanguage: ['English'],
  },
}

// ─── Website Schema (with SearchAction for sitelinks search box) ───
export const websiteSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: 'Wyori',
  url: SITE_URL,
  description: DEFAULT_DESCRIPTION,
}

// ─── SoftwareApplication Schema (for rich results) ───
export const softwareApplicationSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebApplication',
  name: 'Wyori',
  applicationCategory: 'MultimediaApplication',
  operatingSystem: 'Any (runs in the browser)',
  url: SITE_URL,
  description: 'Free online tools that run in your browser: audio cutter, speed changer, volume booster, MP3 converter, PDF tools, image compressor and calculators. Files never leave your device.',
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
  featureList: [
    'Audio cutter and trimmer',
    'Audio speed changer that keeps pitch',
    'Volume booster with limiter',
    'MP3 converter',
    'Pitch changer',
    'Bass booster',
    'Extract audio from video',
    'Merge, split and convert PDF',
    'Image compressor to exact KB',
    'Everyday calculators',
  ],
}

// ─── WebApplication Schema — for audio & image tool pages ───
export function webAppToolSchema({
  name,
  url,
  description,
}: {
  name: string
  url: string
  description: string
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name,
    url,
    description,
    applicationCategory: 'MultimediaApplication',
    operatingSystem: 'Any',
    browserRequirements: 'Requires JavaScript and a modern browser (Chrome, Firefox, Safari, Edge)',
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'USD',
    },
  }
}

// ─── FAQ Schema (reusable for pricing page) ───
export const pricingFaqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'What happens when I hit my link limit?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'You cannot create new links until the next month resets, but all existing links keep working. Clicks are never blocked.',
      },
    },
    {
      '@type': 'Question',
      name: 'Can I switch plans at any time?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Yes. Upgrades take effect immediately (pro-rated). Downgrades take effect at the end of your current billing period.',
      },
    },
    {
      '@type': 'Question',
      name: 'Do links stop working if I downgrade?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Never. Every link you create on Wyori works forever, even if you downgrade to Lite.',
      },
    },
    {
      '@type': 'Question',
      name: 'Is there a click limit on any plan?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'No. Clicks are unlimited on every plan, including free. We do not charge per click.',
      },
    },
    {
      '@type': 'Question',
      name: 'What payment methods do you accept?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'UPI, credit/debit cards (Visa, Mastercard, RuPay), net banking, and wallets. International cards accepted.',
      },
    },
    {
      '@type': 'Question',
      name: 'Is there a student or nonprofit discount?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Yes. Students with a valid .edu email get 50% off. Registered nonprofits get 30% off.',
      },
    },
    {
      '@type': 'Question',
      name: 'Do you offer annual billing?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'Yes. Pay yearly and get 2 months free on any plan. That is roughly 17% savings.',
      },
    },
  ],
}

// ─── BreadcrumbList Schema Helper ───
export function breadcrumbSchema(items: { name: string; url: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  }
}
