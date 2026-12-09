import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  // Link-shortener product page: kept reachable, but out of the index while Wyori focuses on tools
  robots: { index: false, follow: true },
  title: 'Custom Domains — Your Brand, Your Links',
  description: 'Use your own domain for short links. Automatic SSL, DNS verification, wildcard support, and instant propagation. Connect go.yourbrand.com in minutes.',
  alternates: { canonical: 'https://www.wyori.app/custom-domains' },
  keywords: [
    'custom domain short links', 'branded short links', 'custom url shortener',
    'branded url', 'white label url shortener', 'custom domain link shortener',
    'own domain short links', 'branded links', 'custom short url domain',
    'vanity url', 'branded url shortener', 'custom link domain',
  ],
}

export default function CustomDomainsPage() {
  return (
    <>
      <section className="py-24 md:py-32">
        <div className="max-w-7xl mx-auto px-6">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <p className="text-xs font-semibold text-orange uppercase tracking-widest mb-4">Custom Domains</p>
            <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight text-charcoal mb-5">
              Your brand,<br />your domain
            </h1>
            <p className="text-lg text-medium-gray leading-relaxed">
              Stop sharing generic short links. Use your own domain to build trust, increase click-through rates, and maintain brand consistency across every touchpoint.
            </p>
          </div>

          {/* Domain examples */}
          <div className="max-w-lg mx-auto mb-20 space-y-3">
            {[
              { domain: 'go.yourcompany.com/launch', label: 'Company' },
              { domain: 'links.brand.io/summer-sale', label: 'E-commerce' },
              { domain: 's.agency.co/client-deck', label: 'Agency' },
            ].map((d) => (
              <div key={d.domain} className="flex items-center justify-between bg-white border border-border rounded-xl px-5 py-4">
                <div className="flex items-center gap-3">
                  <span className="w-2 h-2 rounded-full bg-green-500"></span>
                  <span className="text-sm font-medium text-charcoal font-mono">{d.domain}</span>
                </div>
                <span className="text-xs text-medium-gray bg-light-gray px-2.5 py-1 rounded-md">{d.label}</span>
              </div>
            ))}
          </div>

          {/* Features */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-20">
            {[
              { title: 'Automatic SSL', desc: 'Every custom domain gets a free SSL certificate provisioned automatically. HTTPS from day one.' },
              { title: 'DNS verification', desc: 'Simple CNAME setup with step-by-step instructions. Verify in under 5 minutes.' },
              { title: 'Instant propagation', desc: 'Links on your custom domain work immediately after verification. No waiting for DNS.' },
              { title: 'Wildcard support', desc: 'Use any subdomain under your root domain. No additional configuration needed.' },
              { title: 'Multiple domains', desc: 'Connect up to 20 custom domains on a single account. Different brands, one dashboard.' },
              { title: '99.99% uptime', desc: 'Your custom domain links are served from our global edge network with sub-50ms latency.' },
            ].map((f) => (
              <div key={f.title} className="bg-light-gray rounded-2xl p-7">
                <h3 className="text-base font-bold text-charcoal mb-2">{f.title}</h3>
                <p className="text-sm text-medium-gray leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>

          {/* How to set up */}
          <div className="max-w-3xl mx-auto">
            <h2 className="text-2xl md:text-3xl font-extrabold tracking-tight text-charcoal text-center mb-12">Set up in 3 steps</h2>
            <div className="space-y-8">
              {[
                { step: '1', title: 'Add your domain', desc: 'Enter your custom domain in the Wyori dashboard. We support any valid domain or subdomain.' },
                { step: '2', title: 'Update DNS', desc: 'Add a CNAME record pointing to our edge network. We provide the exact values to copy.' },
                { step: '3', title: 'Start using it', desc: 'Once verified, all new links can use your domain. Existing links can be migrated too.' },
              ].map((s) => (
                <div key={s.step} className="flex gap-5 items-start">
                  <div className="w-10 h-10 rounded-full bg-orange text-white flex items-center justify-center text-sm font-bold shrink-0">{s.step}</div>
                  <div>
                    <h3 className="text-base font-bold text-charcoal mb-1">{s.title}</h3>
                    <p className="text-sm text-medium-gray">{s.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Plan info */}
          <div className="max-w-2xl mx-auto mt-20 text-center">
            <h2 className="text-2xl font-extrabold tracking-tight text-charcoal mb-8">Custom domains by plan</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                { plan: 'Lite', count: '0' },
                { plan: 'Core', count: '1' },
                { plan: 'Plus', count: '5' },
                { plan: 'Max', count: '20' },
              ].map((p) => (
                <div key={p.plan} className="border border-border rounded-xl p-5 text-center">
                  <div className="text-xs font-semibold text-medium-gray uppercase tracking-wide mb-2">{p.plan}</div>
                  <div className="text-2xl font-extrabold text-charcoal">{p.count}</div>
                  <div className="text-xs text-medium-gray mt-1">domains</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-light-gray text-center">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-2xl md:text-4xl font-extrabold tracking-tight text-charcoal mb-4">Connect your domain today</h2>
          <p className="text-base text-medium-gray mb-8">Available from Core plan onwards. Takes under 5 minutes.</p>
          <Link href="/signup" className="inline-block px-8 py-3.5 bg-orange hover:bg-orange-hover text-white font-semibold rounded-xl transition-all">
            Get started free
          </Link>
        </div>
      </section>
    </>
  )
}
