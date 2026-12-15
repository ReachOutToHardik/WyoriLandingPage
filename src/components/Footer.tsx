import IntentLink from '@/components/IntentLink'
import Image from 'next/image'
import { AUDIO_TOOLS, PDF_TOOLS, IMAGE_TOOLS, CALCULATOR_TOOLS_LIST } from '@/lib/toolsCatalog'

const toLinks = (tools: { href: string; name: string }[]) => tools.map((t) => ({ href: t.href, label: t.name }))

const footerLinks: Record<string, { href: string; label: string }[]> = {
  'Audio tools': toLinks(AUDIO_TOOLS),
  'PDF tools': toLinks(PDF_TOOLS),
  'Image & calculators': [
    ...toLinks(IMAGE_TOOLS.slice(0, 4)),
    ...toLinks(CALCULATOR_TOOLS_LIST.slice(0, 5)),
  ],
  Wyori: [
    { href: '/tools', label: 'All free tools' },
    { href: '/blog', label: 'Guides' },
    { href: '/url-shortener', label: 'URL shortener' },
    { href: '/qr-code-generator', label: 'QR code generator' },
    { href: '/about', label: 'About' },
    { href: '/contact', label: 'Contact' },
  ],
}

export default function Footer() {
  return (
    <footer className="border-t border-border dark:border-neutral-900 bg-white dark:bg-[#030712] text-charcoal dark:text-white transition-colors">
      <div className="max-w-7xl mx-auto px-6 pt-16 pb-10">
        
        {/* Top Segment: Brand & Detailed Lists */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 mb-14">
          
          {/* Logo & Description */}
          <div className="md:col-span-4 space-y-5">
            <IntentLink href="/" className="inline-flex items-center">
              <Image
                src="/wyori-footer-logo-lightmode.png"
                alt="Wyori Logo"
                width={220}
                height={60}
                className="h-12 w-auto object-contain dark:hidden"
              />
              <Image
                src="/wyori-footer-logo-darkmode.png"
                alt="Wyori Logo"
                width={220}
                height={60}
                className="h-12 w-auto object-contain hidden dark:block"
              />
            </IntentLink>
            <p className="text-[13px] text-medium-gray dark:text-neutral-400 leading-relaxed max-w-sm">
              Free audio, PDF and image tools plus everyday calculators. Everything runs in your browser, so your files stay on your device. No signup, no watermarks.
            </p>
          </div>

          {/* Links Grid */}
          <div className="md:col-span-8 grid grid-cols-1 sm:grid-cols-4 gap-8">
            {Object.entries(footerLinks).map(([category, links]) => (
              <div key={category} className="space-y-4">
                <h4 className="text-[10px] font-bold text-[#FF5A00] uppercase tracking-widest border-b border-border dark:border-neutral-900 pb-2">
                  {category}
                </h4>
                <ul className="space-y-3.5">
                  {links.map((link) => (
                    <li key={link.href} className="group">
                      <IntentLink href={link.href} className="block text-xs font-semibold text-medium-gray dark:text-neutral-300 hover:text-[#FF5A00] dark:hover:text-[#FF5A00] transition-colors">
                        {link.label}
                      </IntentLink>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

        </div>

        {/* Bottom Segment */}
        <div className="flex flex-col sm:flex-row items-center justify-between pt-8 border-t border-border dark:border-neutral-900 text-[11px] text-medium-gray dark:text-neutral-400 gap-4">
          <div className="flex items-center gap-6">
            <span>&copy; {new Date().getFullYear()} Wyori. All rights reserved.</span>
            <IntentLink href="/privacy" className="hover:text-charcoal dark:hover:text-white transition-colors">Privacy Policy</IntentLink>
            <IntentLink href="/terms" className="hover:text-charcoal dark:hover:text-white transition-colors">Terms of Service</IntentLink>
          </div>
          <nav aria-label="Languages" className="flex items-center gap-3">
            <IntentLink href="/" hrefLang="en" className="hover:text-charcoal dark:hover:text-white transition-colors">English</IntentLink>
            <IntentLink href="/es" hrefLang="es" lang="es" className="hover:text-charcoal dark:hover:text-white transition-colors">Español</IntentLink>
            <IntentLink href="/id" hrefLang="id" lang="id" className="hover:text-charcoal dark:hover:text-white transition-colors">Bahasa Indonesia</IntentLink>
            <IntentLink href="/hi" hrefLang="hi" lang="hi" className="hover:text-charcoal dark:hover:text-white transition-colors">हिन्दी</IntentLink>
          </nav>
          <div className="flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
            <span>Built in India for the world.</span>
          </div>
        </div>

      </div>
    </footer>
  )
}
