import type { Metadata } from 'next'
import Link from 'next/link'
import { CheckCircle, X, ChevronDown, Star, BarChart2, Globe, Lock, Zap, Link2, Users } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Free URL Shortener  - Shorten, Brand & Track Links',
  description: 'The best free URL shortener with custom domains, branded links, real-time click analytics, and QR codes. Better than Bitly. No account needed for first 5 links.',
  alternates: { canonical: 'https://www.wyori.app/url-shortener' },
  keywords: [
    'url shortener', 'free url shortener', 'best url shortener 2025',
    'link shortener', 'shorten url free', 'short link generator',
    'branded url shortener', 'custom domain url shortener',
    'url shortener with analytics', 'bitly alternative free',
    'tinyurl alternative', 'short url maker', 'link tracker',
    'free link shortener with analytics', 'click tracking url shortener',
    'url shortener india', 'custom short links', 'short url free',
  ],
  openGraph: {
    title: 'Free URL Shortener  - Shorten, Brand & Track Links',
    description: 'Better than Bitly. Free URL shortener with custom domains, click analytics, QR codes, and team workspaces.',
    url: 'https://www.wyori.app/url-shortener',
    images: [{ url: '/og?p=/url-shortener', width: 1200, height: 630 }],
  },
}

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    { '@type': 'Question', name: 'Is Wyori URL shortener free?', acceptedAnswer: { '@type': 'Answer', text: 'Yes. Wyori is completely free. You can shorten your first 5 links without even creating an account. The free plan includes click tracking, custom slugs, and QR code generation.' } },
    { '@type': 'Question', name: 'Can I use a custom domain with Wyori?', acceptedAnswer: { '@type': 'Answer', text: 'Yes. Wyori supports custom branded domains so your short links use your own domain instead of wyori.app. For example: go.yourbrand.com/promo.' } },
    { '@type': 'Question', name: 'How is Wyori different from Bitly?', acceptedAnswer: { '@type': 'Answer', text: 'Wyori offers more features on the free plan than Bitly, including custom slugs, real-time click analytics, QR code generation, and unlimited clicks. Bitly limits free users to 10 links/month and restricts analytics.' } },
    { '@type': 'Question', name: 'Do Wyori short links expire?', acceptedAnswer: { '@type': 'Answer', text: 'No. Links created on Wyori never expire. They stay active as long as your account is active, and free links are kept indefinitely.' } },
    { '@type': 'Question', name: 'Can I track who clicks my links?', acceptedAnswer: { '@type': 'Answer', text: 'Yes. Every Wyori link comes with real-time click analytics including geographic location, device type (mobile vs desktop), browser, referrer source, and timestamp.' } },
    { '@type': 'Question', name: 'Is there a bulk URL shortener?', acceptedAnswer: { '@type': 'Answer', text: 'Yes. Wyori supports bulk link creation via CSV upload and through the REST API, making it easy to shorten hundreds of links at once.' } },
  ],
}

const softwareAppSchema = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: 'Wyori URL Shortener',
  applicationCategory: 'UtilitiesApplication',
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
  operatingSystem: 'Web',
  description: 'Free URL shortener with custom domains, branded links, real-time click analytics, QR codes, and team workspaces.',
  url: 'https://www.wyori.app/url-shortener',
}

const comparison = [
  { feature: 'Free plan link limit', wyori: 'Unlimited', bitly: '10/month', tinyurl: 'Unlimited' },
  { feature: 'Custom slugs on free plan', wyori: true, bitly: false, tinyurl: false },
  { feature: 'Click analytics', wyori: true, bitly: 'Paid only', tinyurl: false },
  { feature: 'Custom branded domain', wyori: true, bitly: 'Paid only', tinyurl: 'Paid only' },
  { feature: 'QR code generation', wyori: true, bitly: 'Paid only', tinyurl: true },
  { feature: 'Link expiration', wyori: 'Never', bitly: '30 days (free)', tinyurl: 'Never' },
  { feature: 'Password-protected links', wyori: true, bitly: 'Paid only', tinyurl: false },
  { feature: 'API access', wyori: true, bitly: 'Paid only', tinyurl: 'Paid only' },
]

const features = [
  { icon: BarChart2, title: 'Real-time click analytics', desc: 'See geo, device, browser, referrer, and time data for every click on every link you create.' },
  { icon: Globe, title: 'Custom branded domains', desc: 'Use your own domain  - go.yourbrand.com  - instead of a generic short URL service domain.' },
  { icon: Link2, title: 'Custom slugs', desc: 'Choose exactly what appears after the slash. wyori.app/launch, wyori.app/insta, wyori.app/sale.' },
  { icon: Zap, title: 'Instant QR codes', desc: 'Every short link automatically generates a high-resolution QR code ready to use in print, slides, or ads.' },
  { icon: Lock, title: 'Password-protected links', desc: 'Gate sensitive destinations behind a password. Only people with the code can access the link.' },
  { icon: Users, title: 'Team workspaces', desc: 'Organize links by campaign, share access with team members, and manage everything from one dashboard.' },
]

const faqs = [
  { q: 'Is Wyori URL shortener free?', a: 'Yes. Wyori is completely free. You can shorten your first 5 links without even creating an account. The free plan includes click tracking, custom slugs, and QR code generation.' },
  { q: 'Can I use a custom domain with Wyori?', a: 'Yes. Wyori supports custom branded domains so your short links use your own domain. For example: go.yourbrand.com/promo instead of wyori.app/promo.' },
  { q: 'How is Wyori different from Bitly?', a: 'Wyori offers more on the free plan than Bitly  - custom slugs, real-time analytics, QR codes, and unlimited clicks. Bitly limits free users to 10 links/month and locks analytics behind a paid plan.' },
  { q: 'Do Wyori short links ever expire?', a: 'No. Links on Wyori never expire. They stay active as long as your account is active. Free links are kept indefinitely.' },
  { q: 'Can I track who clicks my links?', a: 'Yes. Every Wyori link includes real-time analytics  - country, city, device (mobile vs desktop), browser, referrer source, and timestamp of each click.' },
  { q: 'Is there a bulk URL shortener option?', a: 'Yes. Wyori supports bulk link creation via CSV upload and through the REST API, so you can shorten hundreds of links at once.' },
]

export default function URLShortenerPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareAppSchema) }} />

      {/* HERO */}
      <section className="py-24 md:py-32 bg-white dark:bg-[#030712]">
        <div className="max-w-5xl mx-auto px-6 text-center">
          <div className="inline-flex items-center gap-2 bg-[#FF5A00]/10 text-[#FF5A00] text-xs font-bold px-4 py-1.5 rounded-full mb-6 border border-[#FF5A00]/20">
            <Star className="w-3.5 h-3.5" /> Free URL Shortener  - No Signup Required
          </div>
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-gray-900 dark:text-white mb-5 leading-tight">
            Shorten links. Track every click.<br />
            <span className="text-[#FF5A00]">Brand every URL.</span>
          </h1>
          <p className="text-lg text-gray-600 dark:text-neutral-400 max-w-2xl mx-auto mb-10 leading-relaxed">
            Free URL shortener with custom domains, real-time click analytics, QR codes, and team collaboration. 
            Works better than Bitly  - and it&apos;s free.
          </p>

          {/* Demo shortener */}
          <div className="max-w-2xl mx-auto bg-white dark:bg-white/[0.03] border border-gray-200 dark:border-white/[0.08] rounded-2xl p-6 shadow-xl mb-6">
            <div className="flex items-center gap-3 bg-gray-50 dark:bg-white/[0.04] border border-gray-100 dark:border-white/[0.04] rounded-xl px-5 py-3.5 mb-4">
              <span className="flex-1 text-sm text-gray-400 dark:text-neutral-400 font-mono text-left truncate">https://example.com/very-long-product-page-url?ref=instagram&utm_campaign=launch</span>
              <Link href="/signup" className="shrink-0 bg-[#FF5A00] hover:bg-[#E65100] text-white px-5 py-2.5 rounded-lg text-xs font-bold cursor-pointer transition-colors">Shorten</Link>
            </div>
            <div className="flex items-center justify-between px-5 py-4 border border-gray-100 dark:border-white/[0.06] rounded-xl">
              <span className="text-sm font-bold text-[#FF5A00]">wyori.app/my-launch</span>
              <div className="flex items-center gap-4 text-xs text-gray-500 dark:text-neutral-400">
                <span className="flex items-center gap-1"><BarChart2 className="w-3.5 h-3.5" /> 0 clicks</span>
                <span className="px-2 py-1 bg-gray-100 dark:bg-neutral-800 rounded-md font-mono">QR</span>
              </div>
            </div>
            <p className="text-xs text-gray-400 dark:text-neutral-500 text-center mt-4">Free to use. No credit card. No signup for your first 5 links.</p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4 text-xs text-gray-500 dark:text-neutral-400">
            {['No credit card required','Custom slugs on free plan','Links never expire','Real-time analytics'].map((t) => (
              <span key={t} className="flex items-center gap-1.5"><CheckCircle className="w-3.5 h-3.5 text-green-500" />{t}</span>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-14 bg-[#fafafa] dark:bg-[#08111f] border-y border-gray-100 dark:border-neutral-900">
        <div className="max-w-5xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            {[
              { num: 'Unlimited', label: 'Free links per month' },
              { num: '< 1ms', label: 'Average redirect speed' },
              { num: '99.9%', label: 'Uptime SLA' },
              { num: '0', label: 'Links that expire' },
            ].map((s) => (
              <div key={s.label}>
                <div className="text-2xl md:text-3xl font-black text-[#FF5A00] mb-1">{s.num}</div>
                <div className="text-xs text-gray-500 dark:text-neutral-400">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-20 bg-white dark:bg-[#030712]">
        <div className="max-w-5xl mx-auto px-6">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mb-2">How to shorten a URL  - 3 steps</h2>
          <p className="text-gray-500 dark:text-neutral-400 text-sm mb-10">Takes less than 30 seconds. No account needed for your first 5 links.</p>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { n: '01', title: 'Paste your long URL', body: 'Drop any web address into Wyori  - product pages, blog posts, social links, affiliate URLs, anything.' },
              { n: '02', title: 'Customize your short link', body: 'Pick a custom slug (wyori.app/your-word), choose a branded domain, add tags, and set an optional password or expiration.' },
              { n: '03', title: 'Share and track clicks', body: 'Share your short link anywhere. Real-time click analytics show you who clicked, from where, on which device, and when.' },
            ].map((step) => (
              <div key={step.n} className="border border-gray-100 dark:border-neutral-800 rounded-2xl p-7 bg-gray-50 dark:bg-neutral-900/50">
                <div className="text-5xl font-black text-gray-100 dark:text-neutral-800 mb-4 leading-none">{step.n}</div>
                <h3 className="font-bold text-gray-900 dark:text-white mb-2">{step.title}</h3>
                <p className="text-sm text-gray-500 dark:text-neutral-400 leading-relaxed">{step.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 bg-[#fafafa] dark:bg-[#08111f] border-y border-gray-100 dark:border-neutral-900">
        <div className="max-w-5xl mx-auto px-6">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mb-2">Everything included. Free.</h2>
          <p className="text-gray-500 dark:text-neutral-400 text-sm mb-10">No feature gating on the free plan. You get everything.</p>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {features.map((f) => (
              <div key={f.title} className="bg-white dark:bg-neutral-900 border border-gray-100 dark:border-neutral-800 rounded-2xl p-6">
                <f.icon className="w-5 h-5 text-[#FF5A00] mb-4" />
                <h3 className="font-bold text-gray-900 dark:text-white mb-2 text-[15px]">{f.title}</h3>
                <p className="text-sm text-gray-500 dark:text-neutral-400 leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Comparison table */}
      <section className="py-20 bg-white dark:bg-[#030712]">
        <div className="max-w-5xl mx-auto px-6">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mb-2">Wyori vs Bitly vs TinyURL</h2>
          <p className="text-gray-500 dark:text-neutral-400 text-sm mb-10">Why switch to Wyori? Here&apos;s what you get vs the competition.</p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm border border-gray-100 dark:border-neutral-800 rounded-2xl overflow-hidden">
              <thead>
                <tr className="bg-gray-50 dark:bg-neutral-900">
                  <th className="text-left px-6 py-4 font-bold text-gray-700 dark:text-neutral-300">Feature</th>
                  <th className="px-6 py-4 font-bold text-[#FF5A00] text-center">Wyori ✓</th>
                  <th className="px-6 py-4 font-bold text-gray-500 dark:text-neutral-400 text-center">Bitly</th>
                  <th className="px-6 py-4 font-bold text-gray-500 dark:text-neutral-400 text-center">TinyURL</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 dark:divide-neutral-800">
                {comparison.map((row) => (
                  <tr key={row.feature} className="bg-white dark:bg-neutral-900/50 hover:bg-gray-50 dark:hover:bg-neutral-900 transition-colors">
                    <td className="px-6 py-4 font-medium text-gray-800 dark:text-neutral-200">{row.feature}</td>
                    <td className="px-6 py-4 text-center">
                      {row.wyori === true ? <CheckCircle className="w-5 h-5 text-green-500 mx-auto" /> : <span className="font-semibold text-[#FF5A00]">{row.wyori}</span>}
                    </td>
                    <td className="px-6 py-4 text-center text-gray-500 dark:text-neutral-400">
                      {row.bitly === false ? <X className="w-4 h-4 text-red-400 mx-auto" /> : row.bitly === true ? <CheckCircle className="w-5 h-5 text-green-500 mx-auto" /> : <span>{row.bitly}</span>}
                    </td>
                    <td className="px-6 py-4 text-center text-gray-500 dark:text-neutral-400">
                      {row.tinyurl === false ? <X className="w-4 h-4 text-red-400 mx-auto" /> : row.tinyurl === true ? <CheckCircle className="w-5 h-5 text-green-500 mx-auto" /> : <span>{row.tinyurl}</span>}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Use cases */}
      <section className="py-20 bg-[#fafafa] dark:bg-[#08111f] border-y border-gray-100 dark:border-neutral-900">
        <div className="max-w-5xl mx-auto px-6">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mb-10">Who uses Wyori URL Shortener?</h2>
          <div className="grid md:grid-cols-2 gap-5">
            {[
              { title: 'Social media managers', body: 'Track which Instagram, Twitter, LinkedIn or TikTok posts drive the most traffic. One link per post, real-time analytics.' },
              { title: 'Email marketers', body: 'Shorten and track every link in your newsletters. See click-through rates per campaign and per audience segment.' },
              { title: 'Influencer marketing teams', body: 'Give each influencer a unique branded link. Compare performance side by side in your analytics dashboard.' },
              { title: 'Product and growth teams', body: 'Create memorable launch links. Track conversions by source  - paid ads, organic posts, DMs, and email.' },
              { title: 'Affiliate marketers', body: 'Brand and track affiliate links. Replace ugly tracking URLs with clean branded links that drive more clicks.' },
              { title: 'Agencies and freelancers', body: 'Manage links for multiple clients from one dashboard. Use custom domains per client for white-label reporting.' },
            ].map((uc) => (
              <div key={uc.title} className="bg-white dark:bg-neutral-900 border border-gray-100 dark:border-neutral-800 rounded-xl p-6">
                <h3 className="font-bold text-gray-900 dark:text-white mb-2">{uc.title}</h3>
                <p className="text-sm text-gray-500 dark:text-neutral-400 leading-relaxed">{uc.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 bg-white dark:bg-[#030712]">
        <div className="max-w-3xl mx-auto px-6">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mb-10">Frequently asked questions</h2>
          <div className="divide-y divide-gray-100 dark:divide-neutral-800 border border-gray-100 dark:border-neutral-800 rounded-2xl overflow-hidden bg-white dark:bg-neutral-900">
            {faqs.map((faq) => (
              <details key={faq.q} className="group">
                <summary className="flex items-center justify-between cursor-pointer list-none gap-4 px-6 py-5 hover:bg-gray-50 dark:hover:bg-neutral-800/50 transition-colors">
                  <h3 className="text-sm font-semibold text-gray-900 dark:text-white">{faq.q}</h3>
                  <ChevronDown className="w-4 h-4 text-gray-400 group-open:rotate-180 transition-transform shrink-0" />
                </summary>
                <div className="px-6 pb-5 text-sm text-gray-500 dark:text-neutral-400 leading-relaxed">{faq.a}</div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-r from-[#FF5A00] to-[#FF8C42]">
        <div className="max-w-5xl mx-auto px-6 text-center text-white">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Start shortening links for free</h2>
          <p className="text-orange-100 mb-8 max-w-lg mx-auto">No credit card. No expiry. Real-time analytics from your first link.</p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link href="/signup" className="px-8 py-4 bg-white text-[#FF5A00] font-bold rounded-xl hover:bg-orange-50 transition-colors">Get started free</Link>
            <Link href="/features" className="px-8 py-4 border-2 border-white/40 text-white font-bold rounded-xl hover:border-white transition-colors">See all features</Link>
          </div>
        </div>
      </section>
    </>
  )
}
