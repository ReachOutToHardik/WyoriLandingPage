import type { Metadata } from 'next'

const SITE_URL = 'https://wyori.app'
const SITE_NAME = 'Wyori'
const DEFAULT_DESCRIPTION = 'The link intelligence platform for modern creators and teams. Shorten, track, and grow with branded short links, QR codes, bio pages, and real-time analytics.'

export function createMetadata({
  title,
  description,
  path = '',
  image,
  noIndex = false,
}: {
  title: string
  description?: string
  path?: string
  image?: string
  noIndex?: boolean
}): Metadata {
  const fullTitle = path === '' ? `${SITE_NAME} — ${title}` : `${title} | ${SITE_NAME}`
  const desc = description || DEFAULT_DESCRIPTION
  const url = `${SITE_URL}${path}`
  const ogImage = image || `${SITE_URL}/og-image.png`

  return {
    title: fullTitle,
    description: desc,
    metadataBase: new URL(SITE_URL),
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
    },
    robots: noIndex ? { index: false, follow: false } : { index: true, follow: true },
  }
}

export function jsonLd(data: Record<string, unknown>) {
  return {
    __html: JSON.stringify(data),
  }
}

export const organizationSchema = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'Wyori',
  url: SITE_URL,
  logo: `${SITE_URL}/logo.png`,
  description: DEFAULT_DESCRIPTION,
  sameAs: [
    'https://twitter.com/wyori',
    'https://github.com/wyori',
  ],
}

export const websiteSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: 'Wyori',
  url: SITE_URL,
  potentialAction: {
    '@type': 'SearchAction',
    target: `${SITE_URL}/search?q={search_term_string}`,
    'query-input': 'required name=search_term_string',
  },
}
