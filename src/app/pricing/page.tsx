'use client'

import { useState } from 'react'
import Link from 'next/link'
import PricingSection from '@/components/PricingSection'
import PricingTable from '@/components/PricingTable'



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
      { feature: 'Dedicated account manager', lite: false, core: false, plus: false, max: 'Add-on', tooltip: "Named point of contact" },
      { feature: 'Uptime SLA', lite: '99.9%', core: '99.9%', plus: '99.99%', max: '99.99%', tooltip: 'Guaranteed availability' },
      { feature: 'Status page', lite: true, core: true, plus: true, max: true, tooltip: 'Real-time system status' },
    ],
  },
]

export default function PricingPage() {
  return (
    <>
      {/* Full Feature Comparison */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 md:px-6">
          <div className="text-center mb-10">
            <h2 className="text-2xl md:text-[36px] font-serif font-extrabold tracking-tight text-charcoal dark:text-white mb-3">Compare plan features</h2>
            <p className="text-[15px] text-medium-gray">Select a category below to explore and compare detailed features side-by-side.</p>
          </div>

          <PricingTable comparisonSections={comparisonSections} />
        </div>
      </section>

      {/* Enterprise Section (Premium Redesign with Glassmorphism, Badges, and Icons) */}
      <section className="py-24 relative overflow-hidden bg-neutral-950 text-white">
        {/* Glow Effects */}
        <div className="absolute top-0 left-1/4 w-[400px] h-[300px] bg-[#FF5A00]/10 rounded-full blur-[120px] pointer-events-none"></div>
        <div className="absolute bottom-0 right-1/4 w-[400px] h-[300px] bg-blue-500/5 rounded-full blur-[120px] pointer-events-none"></div>
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808003_1px,transparent_1px),linear-gradient(to_bottom,#80808003_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none"></div>

        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#FF5A00]/10 border border-[#FF5A00]/25 text-[#FF5A00] text-[11px] font-bold tracking-widest uppercase mb-4">
              Scale without limits
            </span>
            <h2 className="text-3xl md:text-[46px] font-serif font-extrabold tracking-tight text-white mb-4 leading-tight">
              Business & Enterprise
            </h2>
            <p className="text-[16px] text-neutral-400 max-w-xl mx-auto leading-relaxed">
              Custom-tailored link infrastructure, advanced workspace controls, and dedicated support for growing teams and agencies.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
            {[
              { 
                title: 'White-labeling', 
                desc: 'Remove all Wyori branding. Deliver a fully brand-aligned link experience to clients and target audiences.',
                icon: (
                  <svg className="w-5 h-5 text-[#FF5A00]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9.004 9.004 0 008.716-6.747M12 21a9.004 9.004 0 01-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 017.843 4.582M12 3a8.997 8.997 0 00-7.843 4.582m15.686 0A11.953 11.953 0 0112 10.5c-2.905 0-5.64-.5-8.125-1.418m16.25 0A8.986 8.986 0 0121 12c0 .778-.099 1.533-.284 2.253m0 0A17.919 17.919 0 0112 16.5c-3.162 0-6.133-.508-8.861-1.436m0 0A8.986 8.986 0 013 12c0-.778.099-1.533.284-2.253" />
                  </svg>
                )
              },
              { 
                title: 'Unlimited volume', 
                desc: 'Never worry about usage caps. Create unlimited links and capture millions of clicks with zero redirection throttling.',
                icon: (
                  <svg className="w-5 h-5 text-[#FF5A00]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                )
              },
              { 
                title: 'SAML SSO Integration', 
                desc: 'Secure client onboarding. Manage workspace access with Okta, Azure AD, Ping Identity, or Google Workspace.',
                icon: (
                  <svg className="w-5 h-5 text-[#FF5A00]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                )
              },
              { 
                title: 'Flexible Billing', 
                desc: 'Consolidated accounts payable. Clean invoicing support, customized billing schedules, and net terms.',
                icon: (
                  <svg className="w-5 h-5 text-[#FF5A00]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                )
              },
              { 
                title: 'Redirection SLA', 
                desc: '99.99% core application availability. Redundant global edge infrastructure promises minimal response times.',
                icon: (
                  <svg className="w-5 h-5 text-[#FF5A00]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10a2 2 0 01-2 2h-2a2 2 0 01-2-2zm9-1v-6a2 2 0 00-2-2h-2a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2z" />
                  </svg>
                )
              },
              { 
                title: 'Dedicated Support Desk', 
                desc: 'Accelerated problem solving. Premium direct support line, active account manager, and Slack Connect channels.',
                icon: (
                  <svg className="w-5 h-5 text-[#FF5A00]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M17 8h2a2 2 0 012 2v6a2 2 0 01-2 2h-2v4l-4-4H9a1.994 1.994 0 01-1.414-.586m0 0L11 14h4a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2v4l.586-.586z" />
                  </svg>
                )
              },
              { 
                title: 'Custom API Integrations', 
                desc: 'Build workflows. Connect CRM, programmatic marketing loops, and analytics with customized REST endpoints.',
                icon: (
                  <svg className="w-5 h-5 text-[#FF5A00]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
                  </svg>
                )
              },
              { 
                title: 'Regional Data Residency', 
                desc: 'Comply with regulations. Choose dedicated hosting instances located across EU, US, or APAC regions.',
                icon: (
                  <svg className="w-5 h-5 text-[#FF5A00]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                  </svg>
                )
              },
              { 
                title: 'Security Compliance Logs', 
                desc: 'Complete administrative transparency. Maintain real-time activity metrics and exportable security logs.',
                icon: (
                  <svg className="w-5 h-5 text-[#FF5A00]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" />
                  </svg>
                )
              },
            ].map((f) => (
              <div 
                key={f.title} 
                className="relative bg-white/[0.02] border border-white/[0.06] rounded-2xl p-6 backdrop-blur-sm group hover:border-[#FF5A00]/30 transition-all duration-300 shadow-[inset_0_1px_1px_rgba(255,255,255,0.02)]"
              >
                <div className="w-10 h-10 rounded-xl bg-white/[0.04] flex items-center justify-center mb-4 border border-white/[0.08] group-hover:border-[#FF5A00]/20 group-hover:bg-[#FF5A00]/10 transition-colors">
                  {f.icon}
                </div>
                <h4 className="text-[16px] font-bold text-white mb-2 tracking-tight">{f.title}</h4>
                <p className="text-[13px] text-[#A3A3A3] leading-relaxed group-hover:text-neutral-300 transition-colors">{f.desc}</p>
              </div>
            ))}
          </div>

          <div className="relative bg-gradient-to-r from-white/[0.03] to-white/[0.01] border border-white/[0.08] rounded-3xl p-8 max-w-4xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6 shadow-[0_20px_50px_rgba(0,0,0,0.3)]">
            <div className="absolute inset-0 bg-gradient-to-r from-[#FF5A00]/5 to-blue-500/5 opacity-50 rounded-3xl pointer-events-none"></div>
            <div className="text-center md:text-left relative z-10">
              <h4 className="text-xl font-bold text-white mb-1.5">Configure custom features</h4>
              <p className="text-[13.5px] text-[#A3A3A3]">Need a dedicated setup or SLA terms? We usually respond inside 4 hours.</p>
            </div>
            <div className="relative z-10 shrink-0">
              <Link 
                href="/contact" 
                className="inline-block px-7 py-3 bg-[#FF5A00] hover:bg-[#E65100] text-white font-bold rounded-xl transition-all text-[14px]"
              >
                Talk to sales
              </Link>
            </div>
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
              { q: 'What happens when I hit my link limit?', a: "You cannot create new links until the next month resets, but all existing links keep working. Clicks are never blocked. You will get a notification at 80% and 100% of your limit so there are no surprises." },
              { q: 'Can I switch plans at any time?', a: 'Yes. Upgrades take effect immediately (pro-rated). Downgrades take effect at the end of your current billing period. Your links always keep working regardless of plan changes.' },
              { q: 'Do links stop working if I downgrade?', a: "Never. Every link you create on Wyori works forever, even if you downgrade to Lite. You just cannot create new links beyond the free limit. We never delete or deactivate your existing links." },
              { q: 'Is there a click limit on any plan?', a: "No. Clicks are unlimited on every plan, including free. We do not believe in charging per click — you should not be penalized if a link goes viral." },
              { q: 'What payment methods do you accept?', a: 'UPI, credit/debit cards (Visa, Mastercard, RuPay), net banking, and wallets. International cards accepted. Enterprise customers can pay by invoice.' },
              { q: 'Is there a student/nonprofit discount?', a: 'Yes! Students with a valid .edu email get 50% off any paid plan. Registered nonprofits get 30% off. Contact support with proof to activate.' },
              { q: 'Can I get a refund?', a: "Yes — within 7 days of purchase if you have not used the service beyond free-tier levels. After 7 days, we do not offer refunds but you can cancel anytime to stop future charges." },
              { q: 'Do you offer annual billing?', a: "Yes. Pay yearly and get 2 months free on any plan. That is roughly 17% savings. You can toggle monthly/yearly in the pricing cards above." },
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
