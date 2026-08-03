'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import PricingSection from '@/components/PricingSection'

/* ─── ICONS ─── */
const Check = () => (
  <svg className="w-4 h-4 text-emerald-400 shrink-0 mx-auto" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2.5">
    <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l3.5 3.5L13 4.5" />
  </svg>
)
const Dash = () => <span className="block text-center text-neutral-500 font-bold">—</span>

function renderCell(value: string | boolean | undefined) {
  if (value === true) return <Check />
  if (value === false) return <Dash />
  return <span className="text-[12.5px] font-semibold text-center block text-charcoal dark:text-neutral-200">{value}</span>
}

/* ─── COMPARISON DATA ─── */
const comparisonSections = [
  {
    title: 'Links',
    rows: [
      { feature: 'Short links per month', lite: '50', core: '500', plus: '2,000', max: 'Unlimited' },
      { feature: 'Total links (lifetime)', lite: 'Unlimited', core: 'Unlimited', plus: 'Unlimited', max: 'Unlimited' },
      { feature: 'Clicks per month', lite: 'Unlimited', core: 'Unlimited', plus: 'Unlimited', max: 'Unlimited' },
      { feature: 'Custom slugs', lite: false, core: true, plus: true, max: true },
      { feature: 'Link expiry dates', lite: false, core: true, plus: true, max: true },
      { feature: 'Password protected links', lite: false, core: true, plus: true, max: true },
      { feature: 'Link cloaking', lite: false, core: false, plus: true, max: true },
      { feature: 'Deep links (iOS/Android)', lite: false, core: false, plus: true, max: true },
      { feature: 'Device targeting', lite: false, core: false, plus: true, max: true },
      { feature: 'Geo targeting', lite: false, core: false, plus: true, max: true },
      { feature: 'A/B split testing', lite: false, core: false, plus: false, max: true },
      { feature: 'Bulk link creation', lite: false, core: '50/batch', plus: '500/batch', max: '5,000/batch' },
      { feature: 'Link tags & folders', lite: false, core: true, plus: true, max: true },
      { feature: 'UTM builder', lite: false, core: true, plus: true, max: true },
    ],
  },
  {
    title: 'QR Codes',
    rows: [
      { feature: 'Dynamic QR codes', lite: '10', core: '100', plus: 'Unlimited', max: 'Unlimited' },
      { feature: 'Static QR codes', lite: 'Unlimited', core: 'Unlimited', plus: 'Unlimited', max: 'Unlimited' },
      { feature: 'Custom colors & shapes', lite: false, core: true, plus: true, max: true },
      { feature: 'Logo in QR code', lite: false, core: true, plus: true, max: true },
      { feature: 'Download SVG/PNG/PDF', lite: 'PNG only', core: 'All formats', plus: 'All formats', max: 'All formats' },
      { feature: 'QR scan analytics', lite: true, core: true, plus: true, max: true },
      { feature: 'Bulk QR generation', lite: false, core: false, plus: true, max: true },
    ],
  },
  {
    title: 'Analytics & Data',
    rows: [
      { feature: 'Total click count', lite: true, core: true, plus: true, max: true },
      { feature: 'Real-time dashboard', lite: false, core: true, plus: true, max: true },
      { feature: 'Geographic data (country)', lite: true, core: true, plus: true, max: true },
      { feature: 'Geographic data (city)', lite: false, core: true, plus: true, max: true },
      { feature: 'Device & OS breakdown', lite: false, core: true, plus: true, max: true },
      { feature: 'Browser breakdown', lite: false, core: true, plus: true, max: true },
      { feature: 'Referrer tracking', lite: false, core: true, plus: true, max: true },
      { feature: 'Time-of-day insights', lite: false, core: false, plus: true, max: true },
      { feature: 'Unique vs repeat visitors', lite: false, core: false, plus: true, max: true },
      { feature: 'Conversion tracking', lite: false, core: false, plus: false, max: true },
      { feature: 'Data retention', lite: '7 days', core: '30 days', plus: '1 year', max: 'Forever' },
      { feature: 'CSV export', lite: false, core: false, plus: true, max: true },
      { feature: 'Scheduled reports (email)', lite: false, core: false, plus: false, max: true },
    ],
  },
  {
    title: 'Domains',
    rows: [
      { feature: 'Custom domains', lite: '0', core: '1', plus: '5', max: '20' },
      { feature: 'Automatic SSL', lite: false, core: true, plus: true, max: true },
      { feature: 'Wildcard subdomain support', lite: false, core: false, plus: true, max: true },
      { feature: 'Root domain support', lite: false, core: false, plus: true, max: true },
      { feature: 'Dedicated IP', lite: false, core: false, plus: false, max: true },
    ],
  },
  {
    title: 'Team Collaboration',
    rows: [
      { feature: 'Team members included', lite: '1 (owner)', core: '1', plus: '3', max: '10' },
      { feature: 'Custom roles & permissions', lite: false, core: false, plus: true, max: true },
      { feature: 'Audit logs', lite: false, core: false, plus: false, max: true },
      { feature: 'Multi-workspace support', lite: false, core: false, plus: true, max: true },
    ],
  },
  {
    title: 'Support & Security',
    rows: [
      { feature: 'Support SLA', lite: 'Community', core: '24hr Email', plus: '12hr Priority', max: '1hr Dedicated' },
      { feature: 'API access', lite: false, core: true, plus: true, max: true },
      { feature: 'Rate limiting customization', lite: false, core: false, plus: true, max: true },
      { feature: 'SAML SSO login', lite: false, core: false, plus: false, max: true },
      { feature: 'Custom SLA contract', lite: false, core: false, plus: false, max: true },
    ],
  },
]

const faqs = [
  { q: 'Is there a limit on how many clicks my links can get?', a: 'No, click limits are completely unlimited on all tiers. Whether you are on the free plan or the enterprise tier, your links will never stop redirecting because of high traffic.' },
  { q: 'Can I change my plan or domain configuration later?', a: 'Yes. You can upgrade, downgrade, or cancel your subscription at any time. When you downgrade, previously created links and custom domains remain fully active.' },
  { q: 'How does the free custom domain SSL work?', a: 'Wyori automatically provisions and renews SSL certificates for all connected domains using Let\'s Encrypt. It takes under 60 seconds from DNS setup.' },
  { q: 'Do you offer a refund period?', a: 'Yes. If you choose any annual plan and decide it\'s not right for you within the first 14 days, contact support for a full refund.' }
]

function FaqItem({ q, a }: { q: string; a: string }) {
  const [isOpen, setIsOpen] = useState(false)
  return (
    <div className="py-4 border-b border-border dark:border-neutral-900 last:border-b-0">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between text-left focus:outline-none"
      >
        <span className="text-sm font-semibold text-charcoal dark:text-white pr-4">{q}</span>
        <span className={`w-5 h-5 rounded-full bg-light-gray dark:bg-neutral-900 border border-border dark:border-neutral-800 text-medium-gray dark:text-neutral-400 flex items-center justify-center text-xs transition-transform ${isOpen ? 'rotate-45 text-white bg-[#FF5A00] border-[#FF5A00] dark:bg-[#FF5A00] dark:border-[#FF5A00]' : ''}`}>
          +
        </span>
      </button>
      {isOpen && <p className="text-xs text-medium-gray dark:text-neutral-400 leading-relaxed mt-2.5 pr-8">{a}</p>}
    </div>
  )
}

export default function PricingPageContent() {
  return (
    <div className="bg-white dark:bg-[#000000] text-charcoal dark:text-white min-h-screen transition-colors">
      <section className="pt-20 pb-16">
        <PricingSection />
      </section>

      {/* ── COMPARISON TABLE ── */}
      <section className="py-16 bg-light-gray dark:bg-[#030712] border-t border-border dark:border-neutral-900 transition-colors">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <span className="text-[10px] font-bold uppercase tracking-widest text-[#FF5A00] bg-[#FF5A00]/10 border border-[#FF5A00]/20 px-3 py-1 rounded-full">
              Feature Matrix
            </span>
            <h2 className="text-2xl md:text-[36px] font-serif font-extrabold tracking-tight text-charcoal dark:text-white mt-4 mb-3">
              Compare plans in detail
            </h2>
            <p className="text-[14px] text-medium-gray dark:text-neutral-400">Everything you need to select the perfect tier for link metrics.</p>
          </div>

          <div className="overflow-hidden border border-border dark:border-neutral-900 rounded-3xl bg-white dark:bg-neutral-950/40">
            <div className="overflow-x-auto">
              <table className="w-full border-collapse">
                <thead>
                  <tr className="border-b border-border dark:border-neutral-900 bg-light-gray dark:bg-neutral-950 text-[11px] font-bold text-medium-gray dark:text-neutral-400 uppercase tracking-wider text-center">
                    <th className="text-left px-5 py-4 w-1/3">Features</th>
                    <th className="px-5 py-4">Lite</th>
                    <th className="px-5 py-4">Core</th>
                    <th className="px-5 py-4 text-[#FF5A00]">Plus</th>
                    <th className="px-5 py-4">Max</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border dark:divide-neutral-900/40">
                  {comparisonSections.map((section) => (
                    <React.Fragment key={section.title}>
                      <tr className="bg-light-gray dark:bg-neutral-950/90 font-bold border-b border-border dark:border-neutral-900">
                        <td colSpan={5} className="px-5 py-3 text-xs uppercase tracking-wider text-charcoal dark:text-neutral-300">
                          {section.title}
                        </td>
                      </tr>
                      {section.rows.map((row) => (
                        <tr key={row.feature} className="hover:bg-neutral-100 dark:hover:bg-neutral-900/20 transition-colors">
                          <td className="px-5 py-3.5 text-xs text-charcoal dark:text-neutral-200">{row.feature}</td>
                          <td className="px-5 py-3.5">{renderCell(row.lite)}</td>
                          <td className="px-5 py-3.5">{renderCell(row.core)}</td>
                          <td className="px-5 py-3.5 bg-[#FF5A00]/[0.02] border-x border-[#FF5A00]/5">{renderCell(row.plus)}</td>
                          <td className="px-5 py-3.5">{renderCell(row.max)}</td>
                        </tr>
                      ))}
                    </React.Fragment>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Enterprise custom footer details */}
          <div className="mt-12 bg-white dark:bg-neutral-950 border border-border dark:border-neutral-900 rounded-3xl p-6 md:p-8 flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="space-y-1 text-center md:text-left">
              <h3 className="text-base font-bold text-charcoal dark:text-white">Need custom limits or custom integrations?</h3>
              <p className="text-xs text-medium-gray dark:text-neutral-400 leading-relaxed max-w-lg">
                We design tailored high-volume API rate limits, custom SLA metrics, custom SSO setups, and dedicated redirect servers for corporations.
              </p>
            </div>
            <div className="shrink-0">
              <div className="flex flex-col items-center">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 px-8 py-4 bg-[#FF5A00] hover:bg-[#E65100] text-white font-bold rounded-xl text-[14px] transition-all hover:-translate-y-0.5 shadow-[0_4px_24px_rgba(255,90,0,0.3)] hover:shadow-[0_8px_32px_rgba(255,90,0,0.4)]"
                >
                  Talk to sales
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 16 16" stroke="currentColor" strokeWidth="2"><path d="M3 8h10M9 4l4 4-4 4"/></svg>
                </Link>
                <p className="text-[11px] text-neutral-500 mt-2.5 text-center">Usually respond within 4 hours</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section className="py-20 bg-white dark:bg-[#000000] border-t border-border dark:border-neutral-800/40 transition-colors">
        <div className="max-w-3xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-2xl md:text-[36px] font-serif font-extrabold tracking-tight text-charcoal dark:text-white mb-3">
              Frequently asked questions
            </h2>
            <p className="text-[14px] text-medium-gray dark:text-neutral-400">
              Still have questions?{' '}
              <Link href="/contact" className="text-[#FF5A00] hover:underline font-semibold">
                Talk to us
              </Link>
            </p>
          </div>
          <div className="divide-y divide-border dark:divide-neutral-850">
            {faqs.map((faq) => (
              <FaqItem key={faq.q} q={faq.q} a={faq.a} />
            ))}
          </div>
        </div>
      </section>

      {/* ── FINAL CTA ── */}
      <section className="py-24 bg-light-gray dark:bg-neutral-950 border-t border-border dark:border-neutral-800/40 transition-colors">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <span className="inline-block text-[10px] font-bold uppercase tracking-widest text-[#FF5A00] bg-[#FF5A00]/10 border border-[#FF5A00]/20 px-3 py-1 rounded-full mb-5">
            Get started
          </span>
          <h2 className="text-3xl md:text-[44px] font-serif font-extrabold tracking-tight text-charcoal dark:text-white mb-4 leading-tight">
            Start free.<br />Upgrade when you're ready.
          </h2>
          <p className="text-[15px] text-medium-gray dark:text-neutral-400 mb-8 max-w-md mx-auto">
            No credit card. No commitment. Free plan takes 30 seconds. Your links will never stop working.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/coming-soon"
              className="group inline-flex items-center gap-2 px-8 py-4 bg-[#FF5A00] hover:bg-[#E65100] text-white font-bold rounded-xl transition-all text-[14px] hover:-translate-y-0.5 shadow-[0_4px_24px_rgba(255,90,0,0.25)] hover:shadow-[0_8px_32px_rgba(255,90,0,0.35)]"
            >
              Get started for free
              <svg className="w-4 h-4 transition-transform group-hover:translate-x-0.5" fill="none" viewBox="0 0 16 16" stroke="currentColor" strokeWidth="2"><path d="M3 8h10M9 4l4 4-4 4"/></svg>
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-8 py-4 border border-border dark:border-neutral-700 text-charcoal dark:text-white hover:border-neutral-500 hover:bg-neutral-100 dark:hover:bg-neutral-900 font-bold rounded-xl transition-all text-[14px]"
            >
              Talk to sales
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
