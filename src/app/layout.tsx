import type { Metadata } from 'next'
import { Plus_Jakarta_Sans, Bricolage_Grotesque } from 'next/font/google'
import './globals.css'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import { organizationSchema, websiteSchema, softwareApplicationSchema } from '@/lib/metadata'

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
    default: 'Wyori — Short Links, Custom Domains & Click Analytics',
    template: '%s | Wyori',
  },
  description: 'Shorten, brand, and track every link you share. Wyori gives you custom domains, real-time click analytics, QR codes, and team workspaces — all in one platform.',
  metadataBase: new URL('https://wyori.app'),
  keywords: [
    'url shortener',
    'link shortener',
    'short links',
    'branded links',
    'custom short links',
    'link management',
    'link analytics',
    'click tracking',
    'link tracking',
    'custom domain links',
    'branded short URLs',
    'QR code generator',
    'bio page builder',
    'link in bio',
    'short url',
    'free url shortener',
    'best url shortener',
    'url shortener India',
    'link management platform',
    'team link management',
    'UTM tracking',
    'campaign link tracking',
    'short link analytics',
    'custom branded links',
    'enterprise link management',
    'wyori',
    'wyori.app',
  ],
  authors: [{ name: 'Wyori', url: 'https://wyori.app' }],
  creator: 'Wyori',
  publisher: 'Wyori',
  category: 'technology',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://wyori.app',
    siteName: 'Wyori',
    title: 'Wyori — Short Links, Custom Domains & Click Analytics',
    description: 'Shorten, brand, and track every link you share. Custom domains, real-time analytics, QR codes, and team workspaces.',
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'Wyori - Link Management Platform' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Wyori — Short Links, Custom Domains & Click Analytics',
    description: 'Shorten, brand, and track every link you share. Custom domains, real-time analytics, QR codes, and team workspaces.',
    images: ['/og-image.png'],
    creator: '@wyoriapp',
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
  other: {
    'theme-color': '#FF5A00',
    'color-scheme': 'light dark',
    'msapplication-TileColor': '#FF5A00',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${sans.variable} ${Bricolage.variable}`}>
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <link rel="manifest" href="/manifest.json" />
        <meta name="theme-color" content="#FF5A00" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareApplicationSchema) }}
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
