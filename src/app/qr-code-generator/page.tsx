import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  // Marketing page for the paused link-shortener product (dynamic QR codes need its backend): kept reachable, not indexed
  robots: { index: false, follow: true },
  title: 'Dynamic QR Codes for Wyori Short Links',
  description: 'Dynamic QR codes linked to Wyori short links, part of the Wyori link management product.',
  alternates: { canonical: 'https://www.wyori.app/qr-code-generator' },
  openGraph: {
    title: 'Free QR Code Generator with Analytics — Dynamic QR Codes',
    description: 'Create dynamic QR codes with real-time analytics. Update destinations anytime. Free, no signup needed.',
    url: 'https://www.wyori.app/qr-code-generator',
    type: 'website',
    siteName: 'Wyori',
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'Free QR Code Generator with Analytics - Wyori' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Free QR Code Generator with Analytics',
    description: 'Dynamic QR codes with scan analytics. Custom logos, colors. Free.',
    images: ['/og-image.png'],
    creator: '@wyoriapp',
  },
  keywords: [
    'qr code generator with analytics',
    'free qr code generator with analytics',
    'qr code generator with analytics free',
    'free qr code with analytics',
    'qr generator with analytics',
    'qr code generator',
    'free qr code generator',
    'dynamic qr code',
    'qr code with analytics',
    'qr code maker',
    'qr code creator',
    'custom qr code',
    'branded qr code',
    'qr code tracking',
    'qr code with logo',
    'qr code for business',
    'qr code scanner analytics',
    'qr code scan tracker',
  ],
}

const features = [
  { title: 'Dynamic destinations', desc: 'Change where your QR code points anytime — no need to reprint materials.' },
  { title: 'Scan analytics', desc: 'Track every scan with geo, device, and time data. See which QR codes perform best.' },
  { title: 'Custom branding', desc: 'Add your logo, change colors, adjust shapes. Make QR codes that match your brand.' },
  { title: 'Multiple formats', desc: 'Download in SVG, PNG, or PDF at any resolution. Perfect for print and digital.' },
  { title: 'Bulk generation', desc: 'Create hundreds of unique QR codes at once via CSV upload or API.' },
  { title: 'Link integration', desc: 'Every QR code is backed by a Wyori short link with full analytics and management.' },
]

export default function QRCodePage() {
  return (
    <>
      <section className="py-24 md:py-32">
        <div className="max-w-7xl mx-auto px-6">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <p className="text-xs font-semibold text-orange uppercase tracking-widest mb-4">QR Code Generator</p>
            <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight text-charcoal mb-5">
              QR codes that<br />you can update
            </h1>
            <p className="text-lg text-medium-gray leading-relaxed">
              Generate dynamic QR codes linked to your Wyori short links. Change the destination anytime, track every scan, and customize the design to match your brand.
            </p>
          </div>

          {/* Visual */}
          <div className="max-w-md mx-auto mb-20 text-center">
            <div className="bg-white border border-border rounded-2xl p-8 shadow-[0_24px_48px_rgba(0,0,0,0.06)] inline-block">
              <div className="w-48 h-48 bg-light-gray rounded-xl flex items-center justify-center mx-auto mb-4">
                <div className="grid grid-cols-5 gap-1">
                  {Array.from({ length: 25 }).map((_, i) => (
                    <div key={i} className={`w-6 h-6 rounded-sm ${[0,1,2,4,5,6,8,10,12,14,16,18,19,20,22,23,24].includes(i) ? 'bg-charcoal' : 'bg-white'}`} />
                  ))}
                </div>
              </div>
              <p className="text-xs text-medium-gray">Scan to visit wyori.app</p>
            </div>
          </div>

          {/* Features */}
          <div className="mb-20">
            <h2 className="text-2xl md:text-3xl font-extrabold tracking-tight text-charcoal text-center mb-12">Dynamic QR codes, full control</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {features.map((f) => (
                <div key={f.title} className="bg-light-gray rounded-2xl p-7">
                  <h3 className="text-base font-bold text-charcoal mb-2">{f.title}</h3>
                  <p className="text-sm text-medium-gray leading-relaxed">{f.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Use cases */}
          <div className="max-w-3xl mx-auto">
            <h2 className="text-2xl md:text-3xl font-extrabold tracking-tight text-charcoal text-center mb-12">Where to use QR codes</h2>
            <div className="grid sm:grid-cols-2 gap-4">
              {[
                'Product packaging',
                'Business cards',
                'Restaurant menus',
                'Event tickets & posters',
                'Retail store signage',
                'Print advertisements',
                'Shipping labels',
                'Real estate listings',
              ].map((item) => (
                <div key={item} className="flex items-center gap-3 border border-border rounded-xl px-5 py-4">
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="#FF5A00"><path d="M6.5 11.5L3 8l1-1 2.5 2.5L11 5l1 1-5.5 5.5z" /></svg>
                  <span className="text-sm font-medium text-charcoal">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-light-gray text-center">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-2xl md:text-4xl font-extrabold tracking-tight text-charcoal mb-4">Create your first QR code</h2>
          <p className="text-base text-medium-gray mb-8">Free plan includes 10 dynamic QR codes with full analytics.</p>
          <Link href="/signup" className="inline-block px-8 py-3.5 bg-orange hover:bg-orange-hover text-white font-semibold rounded-xl transition-all">
            Get started free
          </Link>
        </div>
      </section>
    </>
  )
}
