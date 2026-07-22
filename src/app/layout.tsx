import type { Metadata } from 'next'
import { Plus_Jakarta_Sans, Bricolage_Grotesque } from 'next/font/google'
import './globals.css'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import { organizationSchema, websiteSchema } from '@/lib/metadata'

const sans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-sans',
})

const Bricolage = Bricolage_Grotesque({
  subsets: ['latin'],
  variable: '--font-bricolage',
  weight: ['400', '600', '800'],
})

export const metadata: Metadata = {
  title: {
    default: 'Wyori — The Link Intelligence Platform for Modern Creators & Teams',
    template: '%s | Wyori',
  },
  description: 'Shorten, track, and grow with branded short links, dynamic QR codes, bio pages, and real-time analytics. The link management platform built for modern teams.',
  metadataBase: new URL('https://wyori.app'),
  keywords: [
    'url shortener',
    'link shortener',
    'short links',
    'branded links',
    'link management',
    'link analytics',
    'QR code generator',
    'bio page builder',
    'custom short links',
    'link tracking',
    'click analytics',
    'link management platform',
    'team link management',
    'branded short URLs',
    'custom domain links',
    'link intelligence',
    'url shortener free',
    'best url shortener',
    'link in bio',
    'short url',
  ],
  authors: [{ name: 'Wyori' }],
  creator: 'Wyori',
  publisher: 'Wyori',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://wyori.app',
    siteName: 'Wyori',
    title: 'Wyori — The Link Intelligence Platform',
    description: 'Shorten, track, and grow with branded short links, dynamic QR codes, bio pages, and real-time analytics.',
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'Wyori - Link Intelligence Platform' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Wyori — The Link Intelligence Platform',
    description: 'Shorten, track, and grow with branded short links, dynamic QR codes, bio pages, and real-time analytics.',
    images: ['/og-image.png'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    google: 'your-google-verification-code',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${sans.variable} ${Bricolage.variable}`}>
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <link rel="manifest" href="/manifest.json" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
        />
      </head>
      <body className="font-sans text-[15px] md:text-[16px] leading-relaxed">
        <Header />
        <main className="pt-16">{children}</main>
        <Footer />
      </body>
    </html>
  )
}
