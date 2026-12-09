import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  // Link-shortener product page: kept reachable, but out of the index while Wyori focuses on tools
  robots: { index: false, follow: true },
  title: 'Developer API — RESTful API & TypeScript SDK',
  description: 'Integrate Wyori into your apps with our RESTful API and TypeScript SDK. Full documentation, key management, webhooks, rate limiting, and code examples.',
  alternates: { canonical: 'https://www.wyori.app/api-docs' },
  keywords: [
    'url shortener api', 'link shortener api', 'short link api',
    'url shortening api', 'link management api', 'api to shorten urls',
    'programmatic url shortener', 'url shortener sdk', 'link api documentation',
  ],
}

const endpoints = [
  { method: 'POST', path: '/api/v1/links', desc: 'Create a new short link' },
  { method: 'GET', path: '/api/v1/links/:id', desc: 'Get link details and analytics' },
  { method: 'PATCH', path: '/api/v1/links/:id', desc: 'Update link destination or settings' },
  { method: 'DELETE', path: '/api/v1/links/:id', desc: 'Delete a short link' },
  { method: 'GET', path: '/api/v1/links', desc: 'List all links with pagination' },
  { method: 'POST', path: '/api/v1/links/bulk', desc: 'Create multiple links at once' },
  { method: 'GET', path: '/api/v1/analytics/:id', desc: 'Get detailed click analytics' },
  { method: 'GET', path: '/api/v1/qr/:id', desc: 'Generate QR code for a link' },
]

export default function APIDocsPage() {
  return (
    <>
      <section className="py-24 md:py-32">
        <div className="max-w-7xl mx-auto px-6">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <p className="text-xs font-semibold text-orange uppercase tracking-widest mb-4">Developer API</p>
            <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight text-charcoal mb-5">
              Build with the<br />Wyori API
            </h1>
            <p className="text-lg text-medium-gray leading-relaxed">
              RESTful API with a TypeScript SDK. Create, manage, and track links programmatically. Full key management, webhooks, and rate limiting.
            </p>
          </div>

          {/* Code example */}
          <div className="max-w-2xl mx-auto mb-20">
            <div className="bg-charcoal rounded-2xl p-6 overflow-x-auto">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-3 h-3 rounded-full bg-[#FF5F57]"></div>
                <div className="w-3 h-3 rounded-full bg-[#FFBD2E]"></div>
                <div className="w-3 h-3 rounded-full bg-[#28CA41]"></div>
              </div>
              <pre className="text-sm text-white font-mono leading-relaxed">
                <code>{`import { Wyori } from '@wyori/sdk'

const wyori = new Wyori('your-api-key')

const link = await wyori.links.create({
  url: 'https://example.com/my-page',
  slug: 'my-launch',
  domain: 'go.mybrand.com',
})

console.log(link.shortUrl)
// → go.mybrand.com/my-launch`}</code>
              </pre>
            </div>
            <p className="text-xs text-medium-gray text-center mt-3">TypeScript SDK — also available in Python, Go, and Ruby</p>
          </div>

          {/* Endpoints */}
          <div className="mb-20">
            <h2 className="text-2xl md:text-3xl font-extrabold tracking-tight text-charcoal text-center mb-12">API endpoints</h2>
            <div className="max-w-3xl mx-auto border border-border rounded-2xl overflow-hidden">
              {endpoints.map((ep, i) => (
                <div key={ep.path + ep.method} className={`flex items-center gap-4 px-6 py-4 ${i !== endpoints.length - 1 ? 'border-b border-border' : ''}`}>
                  <span className={`text-xs font-bold px-2.5 py-1 rounded font-mono ${
                    ep.method === 'POST' ? 'bg-green-100 text-green-700' :
                    ep.method === 'GET' ? 'bg-blue-100 text-blue-700' :
                    ep.method === 'PATCH' ? 'bg-yellow-100 text-yellow-700' :
                    'bg-red-100 text-red-700'
                  }`}>{ep.method}</span>
                  <span className="text-sm font-mono text-charcoal">{ep.path}</span>
                  <span className="text-xs text-medium-gray ml-auto hidden sm:block">{ep.desc}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Features */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { title: 'API key management', desc: 'Create, rotate, and revoke API keys from the dashboard. Scoped permissions per key.' },
              { title: 'Webhooks', desc: 'Get notified when links are clicked, created, or updated. Configurable event filters.' },
              { title: 'Rate limiting', desc: 'Generous rate limits that scale with your plan. Clear headers and retry-after guidance.' },
              { title: 'TypeScript SDK', desc: 'Fully typed SDK with auto-completion. Also available for Python, Go, and Ruby.' },
              { title: 'Idempotency', desc: 'Safe retries with idempotency keys. No duplicate links from network hiccups.' },
              { title: 'Bulk operations', desc: 'Create, update, or delete up to 1000 links in a single API call.' },
            ].map((f) => (
              <div key={f.title} className="bg-light-gray rounded-2xl p-7">
                <h3 className="text-base font-bold text-charcoal mb-2">{f.title}</h3>
                <p className="text-sm text-medium-gray leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-light-gray text-center">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-2xl md:text-4xl font-extrabold tracking-tight text-charcoal mb-4">Start building today</h2>
          <p className="text-base text-medium-gray mb-8">API access included on every plan. TypeScript SDK available on npm.</p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/signup" className="inline-block px-8 py-3.5 bg-orange hover:bg-orange-hover text-white font-semibold rounded-xl transition-all">
              Get your API key
            </Link>
            <Link href="/docs" className="inline-block px-8 py-3.5 border border-border hover:bg-white text-charcoal font-medium rounded-xl transition-all">
              Read the docs
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
