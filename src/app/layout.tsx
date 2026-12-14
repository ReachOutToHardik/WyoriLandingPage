import type { Metadata } from 'next'
import { Plus_Jakarta_Sans, Bricolage_Grotesque } from 'next/font/google'
import './globals.css'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import { Analytics } from '@vercel/analytics/next'
import { SpeedInsights } from '@vercel/speed-insights/next'
import { organizationSchema, websiteSchema, softwareApplicationSchema } from '@/lib/metadata'

const sans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
})

const Bricolage = Bricolage_Grotesque({
  subsets: ['latin'],
  variable: '--font-bricolage',
  // Only the heading weight is used (font-serif + font-extrabold); one file instead of three
  weight: ['800'],
  display: 'swap',
})

export const metadata: Metadata = {
  title: {
    default: 'Wyori: Free Online Audio, PDF & Image Tools (No Upload)',
    template: '%s | Wyori',
  },
  description:
    'Free tools that run in your browser: cut and convert audio, change speed without the chipmunk effect, boost volume, merge PDFs, compress images and more. No signup, no upload.',
  metadataBase: new URL('https://www.wyori.app'),
  applicationName: 'Wyori',
  authors: [{ name: 'Wyori', url: 'https://www.wyori.app' }],
  creator: 'Wyori',
  publisher: 'Wyori',
  category: 'technology',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://www.wyori.app',
    siteName: 'Wyori',
    title: 'Wyori: Free Online Audio, PDF & Image Tools',
    description: 'Cut, convert and fix audio, PDFs and images right in your browser. Free, private, no signup.',
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'Wyori: free tools that run in your browser' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Wyori: Free Online Audio, PDF & Image Tools',
    description: 'Cut, convert and fix audio, PDFs and images right in your browser. Free, private, no signup.',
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
  other: {
    'theme-color': '#FF5A00',
    'color-scheme': 'light dark',
    'msapplication-TileColor': '#FF5A00',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${sans.variable} ${Bricolage.variable}`} suppressHydrationWarning>
      <head>
        {/* Apply the saved theme before first paint so dark-mode users never see a white flash */}
        <script dangerouslySetInnerHTML={{ __html: "try{if(localStorage.getItem('theme')==='dark')document.documentElement.classList.add('dark')}catch(e){}" }} />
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
        {/* Cookie-free page analytics and real-user Core Web Vitals (enable both in the Vercel dashboard) */}
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  )
}
