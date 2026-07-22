import type { Metadata } from 'next'
import Link from 'next/link'
import PricingSection from '@/components/PricingSection'

export const metadata: Metadata = {
  title: 'Pricing — Plans for Every Team Size | Wyori',
  description: 'Simple, transparent pricing for Wyori. Start free with 50 links/month. Upgrade for custom domains, advanced analytics, team collaboration, and unlimited links. Plans from ₹0 to ₹1,999/month.',
  alternates: { canonical: 'https://wyori.app/pricing' },
  keywords: ['wyori pricing', 'url shortener pricing', 'link shortener plans', 'free url shortener', 'link management pricing', 'short link plans', 'bitly pricing alternative'],
}

const Check = () => <svg width="16" height="16" viewBox="0 0 16 16" fill="#FF5A00"><path d="M6.5 11.5L3 8l1-1 2.5 2.5L11 5l1 1-5.5 5.5z"/></svg>
const Dash = () => <span className="text-[#DDD]">—</span>

const comparisonSections = [
  {
    title: 'Links',
    rows: [
      { feature: 'Short links per month', lite: '50', core: '500', plus: '2,000', max: 'Unlimited', tooltip: 'Number of new links you can create each month' },
      { feature: 'Total links (lifetime)', lite: 'Unlimited', core: 'Unlimited', plus: 'Unlimited', max: 'Unlimited', tooltip: 'We never delete your links' },
      { feature: 'Clicks per month', lite: 'Unlimited', core: 'Unlimited', plus: 'Unlimited', max: 'Unlimited', tooltip: 'No click caps on any plan' },
      { feature: 'Custom slugs', lite: false, core: true, plus: true, max: true, tooltip: 'Choose your own slug like /my-sale' },
      { feature: 'Link expiry dates', lite: false, core: true, plus: true, max: true, tooltip: 'Set links to auto-expire after a date' },
      { feature: 'Password protected links', lite: false, core: true, plus: true, max: true, tooltip: 'Gate links behind a password' },
      { feature: 'Link cloaking', lite: false, core: false, plus: true, max: true, tooltip: 'Hide destination URL from visitors' },
      { feature: 'Deep links (iOS/Android)', lite: false, core: false, plus: true, max: true, tooltip: 'Route to app store or in-app content' },
      { feature: 'Device targeting', lite: false, core: false, plus: true, max: true, tooltip: 'Different destinations for mobile vs desktop' },
      { feature: 'Geo targeting', lite: false, core: false, plus: true, max: true, tooltip: 'Different destinations by country' },
      { feature: 'A/B split testing', lite: false, core: false, plus: false, max: true, tooltip: 'Split traffic between multiple destinations' },
      { feature: 'Bulk link creation', lite: false, core: '50/batch', plus: '500/batch', max: '5,000/batch', tooltip: 'Create many links at once via CSV' },
      { feature: 'Link tags & folders', lite: false, core: true, plus: true, max: true, tooltip: 'Organize links with tags and folders' },
      { feature: 'UTM builder', lite: false, core: true, plus: true, max: true, tooltip: 'Auto-append UTM parameters' },
      { feature: 'Link redirects (301/302)', lite: '302 only', core: '301 & 302', plus: '301 & 302', max: '301 & 302', tooltip: 'Choose permanent or temporary redirects' },
    ],
  },
  {
    title: 'QR Codes',
    rows: [
      { feature: 'Dynamic QR codes', lite: '10', core: '100', plus: 'Unlimited', max: 'Unlimited', tooltip: 'QR codes with changeable destinations' },
      { feature: 'Static QR codes', lite: 'Unlimited', core: 'Unlimited', plus: 'Unlimited', max: 'Unlimited', tooltip: 'Basic QR codes with fixed destinations' },
      { feature: 'Custom colors & shapes', lite: false, core: true, plus: true, max: true, tooltip: 'Customize QR code appearance' },
      { feature: 'Logo in QR code', lite: false, core: true, plus: true, max: true, tooltip: 'Place your logo in the center' },
      { feature: 'Download SVG/PNG/PDF', lite: 'PNG only', core: 'All formats', plus: 'All formats', max: 'All formats', tooltip: 'Export in multiple formats' },
      { feature: 'QR scan analytics', lite: true, core: true, plus: true, max: true, tooltip: 'Track every scan with location data' },
      { feature: 'Bulk QR generation', lite: false, core: false, plus: true, max: true, tooltip: 'Generate hundreds of QR codes at once' },
    ],
  },
  {
    title: 'Analytics & Data',
    rows: [
      { feature: 'Total click count', lite: true, core: true, plus: true, max: true, tooltip: 'Basic click counting' },
      { feature: 'Real-time dashboard', lite: false, core: true, plus: true, max: true, tooltip: 'Watch clicks happen live' },
      { feature: 'Geographic data (country)', lite: true, core: true, plus: true, max: true, tooltip: 'See clicks by country' },
      { feature: 'Geographic data (city)', lite: false, core: true, plus: true, max: true, tooltip: 'Drill down to city level' },
      { feature: 'Device & OS breakdown', lite: false, core: true, plus: true, max: true, tooltip: 'Mobile vs desktop, iOS vs Android' },
      { feature: 'Browser breakdown', lite: false, core: true, plus: true, max: true, tooltip: 'Chrome, Safari, Firefox, etc.' },
      { feature: 'Referrer tracking', lite: false, core: true, plus: true, max: true, tooltip: 'Where traffic comes from' },
      { feature: 'UTM parameter tracking', lite: false, core: true, plus: true, max: true, tooltip: 'Track campaign parameters' },
      { feature: 'Time-of-day insights', lite: false, core: false, plus: true, max: true, tooltip: 'When your links get clicked most' },
      { feature: 'Unique vs repeat visitors', lite: false, core: false, plus: true, max: true, tooltip: 'Distinguish new from returning' },
      { feature: 'Conversion tracking', lite: false, core: false, plus: false, max: true, tooltip: 'Track post-click actions' },
      { feature: 'Data retention', lite: '7 days', core: '30 days', plus: '1 year', max: 'Forever', tooltip: 'How long we store analytics data' },
      { feature: 'CSV export', lite: false, core: false, plus: true, max: true, tooltip: 'Download analytics as spreadsheet' },
      { feature: 'Scheduled reports (email)', lite: false, core: false, plus: false, max: true, tooltip: 'Automated weekly/monthly reports' },
    ],
  },
  {
    title: 'UTM Campaign Management',
    rows: [
      { feature: 'UTM parameter builder', lite: true, core: true, plus: true, max: true, tooltip: 'Instantly append UTM parameters' },
      { feature: 'UTM Presets & Templates', lite: '0', core: '3', plus: '10', max: 'Unlimited', tooltip: 'Save frequently used UTM values' },
      { feature: 'Bulk campaign tagging', lite: false, core: true, plus: true, max: true, tooltip: 'Append campaigns to groups of links' },
    ],
  },
  {
    title: 'Domains',
    rows: [
      { feature: 'Custom domains', lite: '0', core: '1', plus: '5', max: '20', tooltip: 'Bring your own domain' },
      { feature: 'Automatic SSL', lite: false, core: true, plus: true, max: true, tooltip: 'Free HTTPS on all domains' },
      { feature: 'DNS verification', lite: false, core: true, plus: true, max: true, tooltip: 'Guided setup process' },
      { feature: 'Wildcard support', lite: false, core: false, plus: true, max: true, tooltip: 'Use any subdomain' },
      { feature: 'Root domain support', lite: false, core: false, plus: true, max: true, tooltip: 'Use brand.com (not just sub.brand.com)' },
      { feature: 'Dedicated IP', lite: false, core: false, plus: false, max: true, tooltip: 'Your own IP address' },
      { feature: 'Domain analytics', lite: false, core: true, plus: true, max: true, tooltip: 'Per-domain click breakdown' },
    ],
  },
  {
    title: 'Team & Workspace',
    rows: [
      { feature: 'Team members', lite: '1', core: '2', plus: '5', max: '20', tooltip: 'People in your workspace' },
      { feature: 'Roles (Admin/Editor/Viewer)', lite: false, core: true, plus: true, max: true, tooltip: 'Granular permission controls' },
      { feature: 'Workspaces', lite: '1', core: '1', plus: '3', max: '10', tooltip: 'Separate spaces for different projects' },
      { feature: 'Activity log', lite: false, core: false, plus: true, max: true, tooltip: 'See who did what and when' },
      { feature: 'SSO / SAML', lite: false, core: false, plus: false, max: 'Add-on', tooltip: 'Enterprise single sign-on' },
      { feature: 'Custom roles', lite: false, core: false, plus: false, max: true, tooltip: 'Create your own permission levels' },
    ],
  },
  {
    title: 'Developer',
    rows: [
      { feature: 'REST API access', lite: true, core: true, plus: true, max: true, tooltip: 'Programmatic link management' },
      { feature: 'API rate limit', lite: '60/hour', core: '600/hour', plus: '6,000/hour', max: '60,000/hour', tooltip: 'Requests per hour' },
      { feature: 'API keys', lite: '1', core: '3', plus: '10', max: 'Unlimited', tooltip: 'Separate keys for different apps' },
      { feature: 'TypeScript SDK', lite: true, core: true, plus: true, max: true, tooltip: 'Official SDK with types' },
      { feature: 'Webhooks', lite: false, core: false, plus: true, max: true, tooltip: 'Get notified on events' },
      { feature: 'Webhook event types', lite: false, core: false, plus: 'Click, Create', max: 'All events', tooltip: 'Which events trigger webhooks' },
      { feature: 'Idempotency keys', lite: true, core: true, plus: true, max: true, tooltip: 'Safe retries for API calls' },
      { feature: 'Bulk API operations', lite: false, core: false, plus: true, max: true, tooltip: 'Create/update many links in one call' },
    ],
  },
  {
    title: 'Support & SLA',
    rows: [
      { feature: 'Documentation', lite: true, core: true, plus: true, max: true, tooltip: 'Full self-serve docs' },
      { feature: 'Community support', lite: true, core: true, plus: true, max: true, tooltip: 'Discord and forum' },
      { feature: 'Email support', lite: false, core: true, plus: true, max: true, tooltip: 'Direct email to support team' },
      { feature: 'Response time', lite: '72h', core: '24h', plus: '12h', max: '4h', tooltip: 'Guaranteed first response' },
      { feature: 'Priority support', lite: false, core: false, plus: false, max: true, tooltip: 'Jump the queue' },
      { feature: 'Dedicated account manager', lite: false, core: false, plus: false, max: 'Add-on', tooltip: 'Named point of contact' },
      { feature: 'Uptime SLA', lite: '99.9%', core: '99.9%', plus: '99.99%', max: '99.99%', tooltip: 'Guaranteed availability' },
      { feature: 'Status page', lite: true, core: true, plus: true, max: true, tooltip: 'Real-time system status' },
    ],
  },
]

function renderCell(value: string | boolean | undefined) {
  if (value === true) return <Check />
  if (value === false) return <Dash />
  return <span className="text-[12px] font-medium text-charcoal">{value}</span>
}

export default function PricingPage() {
  return (
    <>
      {/* Hero */}
      <section className="pt-20 md:pt-28 pb-8">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-4">
            <p className="text-xs font-semibold text-orange uppercase tracking-widest mb-4">Pricing</p>
            <h1 className="text-3xl md:text-[52px] font-extrabold tracking-tight text-charcoal mb-5 leading-[1.1]">
              One platform.<br />Honest pricing.
            </h1>
            <p className="text-[17px] text-medium-gray max-w-lg mx-auto leading-relaxed">
              No per-click charges. No hidden fees. No surprise overages. Start free, upgrade when you need more.
            </p>
          </div>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="pb-24">
        <div className="max-w-7xl mx-auto px-6">
          <PricingSection />
        </div>
      </section>

      {/* Trust indicators */}
      <section className="py-12 border-y border-border bg-light-gray/50">
        <div className="max-w-5xl mx-auto px-6">
          <div className="flex flex-wrap items-center justify-center gap-8 md:gap-14 text-[13px] text-medium-gray">
            <div className="flex items-center gap-2">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="#FF5A00"><path d="M6.5 11.5L3 8l1-1 2.5 2.5L11 5l1 1-5.5 5.5z"/></svg>
              <span>No credit card required</span>
            </div>
            <div className="flex items-center gap-2">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="#FF5A00"><path d="M6.5 11.5L3 8l1-1 2.5 2.5L11 5l1 1-5.5 5.5z"/></svg>
              <span>Cancel anytime</span>
            </div>
            <div className="flex items-center gap-2">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="#FF5A00"><path d="M6.5 11.5L3 8l1-1 2.5 2.5L11 5l1 1-5.5 5.5z"/></svg>
              <span>7-day refund policy</span>
            </div>
            <div className="flex items-center gap-2">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="#FF5A00"><path d="M6.5 11.5L3 8l1-1 2.5 2.5L11 5l1 1-5.5 5.5z"/></svg>
              <span>Downgrade anytime, keep your links</span>
            </div>
          </div>
        </div>
      </section>

      {/* Full Feature Comparison */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="text-center mb-14">
            <h2 className="text-2xl md:text-[36px] font-extrabold tracking-tight text-charcoal mb-3">Full feature comparison</h2>
            <p className="text-[15px] text-medium-gray">Every feature, every plan. No asterisks, no fine print.</p>
          </div>

          <div className="overflow-x-auto">
            <div className="min-w-[700px]">
              {/* Sticky header */}
              <div className="sticky top-[80px] z-10 bg-card-bg border border-border dark:border-white/[0.08] rounded-t-2xl grid grid-cols-[1fr_100px_100px_100px_100px] gap-0">
                {/* Mask to cover scrolling content above the sticky header */}
                <div className="absolute bottom-full left-0 right-0 h-[80px] bg-white dark:bg-[#0B0B0C] pointer-events-none -z-10"></div>
                <div className="p-4 font-bold text-[13px] text-charcoal">Feature</div>
                <div className="p-4 font-bold text-[13px] text-charcoal text-center">Lite</div>
                <div className="p-4 font-bold text-[13px] text-charcoal text-center">Core</div>
                <div className="p-4 font-bold text-[13px] text-orange text-center border-x border-orange/10 bg-orange/[0.02]">Plus</div>
                <div className="p-4 font-bold text-[13px] text-charcoal text-center">Max</div>
              </div>

              {/* Sections */}
              {comparisonSections.map((section) => (
                <div key={section.title} className="border-x border-border dark:border-white/[0.08]">
                  {/* Section header */}
                  <div className="bg-light-gray dark:bg-white/[0.02] px-4 py-3 border-y border-border dark:border-white/[0.08]">
                    <span className="text-[11px] font-bold text-medium-gray uppercase tracking-wider">{section.title}</span>
                  </div>
                  {/* Rows */}
                  {section.rows.map((row) => (
                    <div key={row.feature} className="grid grid-cols-[1fr_100px_100px_100px_100px] gap-0 border-b border-border/50 dark:border-white/[0.04] hover:bg-light-gray/30 dark:hover:bg-white/[0.02] transition-colors">
                      <div className="p-3.5 px-4 text-[13px] text-charcoal font-medium flex items-center gap-1.5">
                        {row.feature}
                        {row.tooltip && (
                          <span className="group relative cursor-help">
                            <svg className="w-3.5 h-3.5 text-medium-gray/50 hover:text-[#FF5A00] transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                              <path strokeLinecap="round" strokeLinejoin="round" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                            {/* Tooltip Content Box */}
                            <span className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-48 p-2 bg-[#1A1A1A] text-white dark:bg-white dark:text-[#0B0B0C] text-[10px] rounded-lg shadow-lg opacity-0 pointer-events-none group-hover:opacity-100 transition-opacity duration-200 z-30 text-center font-normal leading-normal">
                              {row.tooltip}
                              {/* Arrow */}
                              <span className="absolute top-full left-1/2 -translate-x-1/2 border-4 border-transparent border-t-[#1A1A1A] dark:border-t-white"></span>
                            </span>
                          </span>
                        )}
                      </div>
                      <div className="p-3.5 flex items-center justify-center">{renderCell(row.lite)}</div>
                      <div className="p-3.5 flex items-center justify-center">{renderCell(row.core)}</div>
                      <div className="p-3.5 flex items-center justify-center border-x border-orange/5 bg-orange/[0.01]">{renderCell(row.plus)}</div>
                      <div className="p-3.5 flex items-center justify-center">{renderCell(row.max)}</div>
                    </div>
                  ))}
                </div>
              ))}

              {/* Bottom CTA row */}
              <div className="grid grid-cols-[1fr_100px_100px_100px_100px] gap-0 border border-border dark:border-white/[0.08] rounded-b-2xl bg-light-gray/50 dark:bg-white/[0.01]">
                <div className="p-4"></div>
                <div className="p-4 flex items-center justify-center">
                  <Link href="/signup" className="text-[11px] font-semibold text-charcoal border border-border rounded-lg px-3 py-1.5 hover:bg-white transition-all">Start free</Link>
                </div>
                <div className="p-4 flex items-center justify-center">
                  <Link href="/signup" className="text-[11px] font-semibold text-white bg-orange rounded-lg px-3 py-1.5 hover:bg-orange-hover transition-all">Get Core</Link>
                </div>
                <div className="p-4 flex items-center justify-center border-x border-orange/10">
                  <Link href="/signup" className="text-[11px] font-semibold text-white bg-orange rounded-lg px-3 py-1.5 hover:bg-orange-hover transition-all">Get Plus</Link>
                </div>
                <div className="p-4 flex items-center justify-center">
                  <Link href="/signup" className="text-[11px] font-semibold text-white bg-orange rounded-lg px-3 py-1.5 hover:bg-orange-hover transition-all">Get Max</Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Enterprise */}
      <section className="py-20 bg-charcoal">
        <div className="max-w-5xl mx-auto px-6">
          <div className="text-center mb-10">
            <h2 className="text-2xl md:text-[36px] font-extrabold tracking-tight text-white mb-3">Business & Enterprise</h2>
            <p className="text-[15px] text-[#999] max-w-lg mx-auto">Custom pricing for teams that need more. Everything in Max, plus enterprise-grade features and support.</p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-10">
            {[
              { title: 'White-label', desc: 'Remove all Wyori branding. Fully white-labeled experience for your clients.' },
              { title: 'Unlimited everything', desc: 'No limits on links, clicks, domains, team members, or workspaces.' },
              { title: 'SSO / SAML', desc: 'Single sign-on with your identity provider. Okta, Azure AD, Google Workspace.' },
              { title: 'Invoice billing', desc: 'Pay by invoice with NET-30 terms. PO numbers and custom billing contacts.' },
              { title: 'SLA guarantee', desc: '99.99% uptime with financial SLA. Credits if we don\'t meet it.' },
              { title: 'Dedicated support', desc: 'Named account manager. Priority queue. Slack Connect channel.' },
              { title: 'Custom integrations', desc: 'We\'ll build custom integrations for your internal tools and workflows.' },
              { title: 'Data residency', desc: 'Choose where your data lives. EU, US, or Asia-Pacific regions.' },
              { title: 'Audit logs', desc: 'Complete audit trail of every action. Export for compliance needs.' },
            ].map((f) => (
              <div key={f.title} className="bg-white/[0.04] border border-white/[0.08] rounded-xl p-5">
                <h4 className="text-[14px] font-bold text-white mb-1.5">{f.title}</h4>
                <p className="text-[12px] text-[#888] leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>

          <div className="text-center">
            <Link href="/contact" className="inline-block px-8 py-3.5 bg-white text-charcoal font-semibold rounded-xl hover:shadow-lg transition-all text-[15px]">
              Talk to sales
            </Link>
            <p className="text-[12px] text-[#666] mt-3">Custom pricing based on your needs. Usually responds within 4 hours.</p>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-24">
        <div className="max-w-3xl mx-auto px-6">
          <div className="text-center mb-14">
            <h2 className="text-2xl md:text-[36px] font-extrabold tracking-tight text-charcoal">Pricing FAQ</h2>
          </div>
          <div className="space-y-0 divide-y divide-border">
            {[
              { q: 'What happens when I hit my link limit?', a: 'You can\'t create new links until the next month resets, but all existing links keep working. Clicks are never blocked. You\'ll get a notification at 80% and 100% of your limit so there are no surprises.' },
              { q: 'Can I switch plans at any time?', a: 'Yes. Upgrades take effect immediately (pro-rated). Downgrades take effect at the end of your current billing period. Your links always keep working regardless of plan changes.' },
              { q: 'Do links stop working if I downgrade?', a: 'Never. Every link you create on Wyori works forever, even if you downgrade to Lite. You just can\'t create new links beyond the free limit. We never delete or deactivate your existing links.' },
              { q: 'Is there a click limit on any plan?', a: 'No. Clicks are unlimited on every plan, including free. We don\'t believe in charging per click — you shouldn\'t be penalized if a link goes viral.' },
              { q: 'What payment methods do you accept?', a: 'UPI, credit/debit cards (Visa, Mastercard, RuPay), net banking, and wallets. International cards accepted. Enterprise customers can pay by invoice.' },
              { q: 'Is there a student/nonprofit discount?', a: 'Yes! Students with a valid .edu email get 50% off any paid plan. Registered nonprofits get 30% off. Contact support with proof to activate.' },
              { q: 'Can I get a refund?', a: 'Yes — within 7 days of purchase if you haven\'t used the service beyond free-tier levels. After 7 days, we don\'t offer refunds but you can cancel anytime to stop future charges.' },
              { q: 'Do you offer annual billing?', a: 'Yes. Pay yearly and get 2 months free on any plan. That\'s roughly 17% savings. You can toggle monthly/yearly in the pricing cards above.' },
              { q: 'What happens to my data if I delete my account?', a: 'All personal data is permanently deleted within 30 days. Your links will stop redirecting. We recommend exporting your data before deletion. This is irreversible.' },
              { q: 'Do you have an affiliate program?', a: 'Yes — earn 25% recurring commission for every paying customer you refer. Available for all paid users. Sign up in your dashboard settings.' },
            ].map((faq) => (
              <details key={faq.q} className="group py-5">
                <summary className="flex items-center justify-between cursor-pointer list-none">
                  <h4 className="text-[15px] font-semibold text-charcoal pr-4">{faq.q}</h4>
                  <span className="w-7 h-7 rounded-full bg-light-gray group-open:bg-orange flex items-center justify-center shrink-0 transition-all">
                    <svg className="w-3.5 h-3.5 text-medium-gray transition-transform group-open:rotate-45 group-open:text-white" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="2">
                      <line x1="7" y1="2" x2="7" y2="12" />
                      <line x1="2" y1="7" x2="12" y2="7" />
                    </svg>
                  </span>
                </summary>
                <p className="text-[14px] text-medium-gray leading-relaxed mt-3 pr-10">{faq.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-light-gray text-center">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-2xl md:text-[36px] font-extrabold tracking-tight text-charcoal mb-4">Ready to start?</h2>
          <p className="text-[15px] text-medium-gray mb-8 max-w-md mx-auto">Free plan takes 30 seconds. No credit card. No commitment. Just better links.</p>
          <Link href="/signup" className="group inline-flex items-center gap-2 px-8 py-4 bg-orange hover:bg-orange-hover text-white font-semibold rounded-xl transition-all hover:-translate-y-0.5 hover:shadow-[0_8px_24px_rgba(255,90,0,0.25)] text-[15px]">
            Get started free
            <svg className="w-4 h-4 transition-transform group-hover:translate-x-0.5" fill="none" viewBox="0 0 16 16" stroke="currentColor" strokeWidth="2"><path d="M3 8h10M9 4l4 4-4 4"/></svg>
          </Link>
        </div>
      </section>
    </>
  )
}
