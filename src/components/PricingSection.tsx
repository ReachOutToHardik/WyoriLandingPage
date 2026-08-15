'use client'

import { useState } from 'react'
import Link from 'next/link'

/* ─── ANIMATED NUMBER (no odometer for cleanliness) ─── */
function AnimatedPrice({ value, prefix }: { value: string; prefix: string }) {
  return (
    <div className="flex items-end gap-1">
      <span className="text-[15px] font-bold text-charcoal dark:text-white mb-1.5">{prefix}</span>
      <span className="text-[42px] leading-none font-extrabold tracking-tight text-charcoal dark:text-white tabular-nums">
        {value}
      </span>
    </div>
  )
}

const CheckIcon = () => (
  <svg className="w-[15px] h-[15px] text-[#FF5A00] shrink-0 mt-[1px]" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2.5">
    <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l3.5 3.5L13 4.5" />
  </svg>
)

const plans = [
  {
    name: 'Lite',
    tagline: 'Free forever',
    desc: 'Perfect for personal projects, side hustles, and trying Wyori before you commit.',
    monthly: 0,
    yearly: 0,
    cta: 'Start for free',
    ctaVariant: 'outline' as const,
    href: 'https://dashboard.wyori.app/signup',
    popularIn: [] as string[],
    features: [
      '50 short links / month',
      'Unlimited clicks',
      'Basic analytics (7 days)',
      '10 dynamic QR codes',
      'UTM builder',
      'REST API access',
      'wyori.in branded domain',
    ],
  },
  {
    name: 'Core',
    tagline: 'For creators & freelancers',
    desc: 'Custom slugs, your own domain, and real analytics to grow your audience.',
    monthly: 299,
    yearly: 249,
    cta: 'Get Core',
    ctaVariant: 'outline' as const,
    href: 'https://dashboard.wyori.app/signup',
    popularIn: ['monthly'] as string[],
    features: [
      '500 short links / month',
      'Unlimited clicks',
      'Analytics — 30 days',
      '100 dynamic QR codes',
      '1 custom domain',
      '2 team members',
      'Custom slugs',
      'Link expiry & password',
      '3 UTM presets',
      'Email support (24h)',
    ],
  },
  {
    name: 'Plus',
    tagline: 'For growing teams',
    desc: 'Full analytics, webhooks, geo & device targeting — everything a growing team needs.',
    monthly: 799,
    yearly: 666,
    cta: 'Get Plus',
    ctaVariant: 'primary' as const,
    href: 'https://dashboard.wyori.app/signup',
    popularIn: ['yearly'] as string[],
    features: [
      '2,000 short links / month',
      'Unlimited clicks',
      'Analytics — 1 year',
      'Unlimited QR codes',
      '5 custom domains',
      '5 team members',
      'Geo & device targeting',
      'Deep links (iOS / Android)',
      'Webhooks',
      'CSV export',
      'Activity log',
      '10 UTM presets',
      'Priority support (12h)',
    ],
  },
  {
    name: 'Max',
    tagline: 'Agencies & power users',
    desc: 'Unlimited everything. Built for agencies that manage clients at serious scale.',
    monthly: 1999,
    yearly: 1666,
    cta: 'Get Max',
    ctaVariant: 'outline' as const,
    href: 'https://dashboard.wyori.app/signup',
    popularIn: [] as string[],
    features: [
      'Unlimited links',
      'Unlimited clicks',
      'Analytics — forever',
      'Unlimited QR codes',
      '20 custom domains',
      '20 team members',
      'A/B split testing',
      'Conversion tracking',
      'Scheduled email reports',
      'Dedicated IP',
      'Custom roles',
      'SAML SSO (add-on)',
      'Priority support (4h)',
    ],
  },
]

export default function PricingSection() {
  const [yearly, setYearly] = useState(false)
  const billingMode = yearly ? 'yearly' : 'monthly'

  return (
    <div className="space-y-10">
      {/* Header */}
      <div className="text-center space-y-4 max-w-2xl mx-auto">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold tracking-widest uppercase text-[#FF5A00] bg-[#FF5A00]/10 border border-[#FF5A00]/20">
          Pricing
        </span>
        <h2 className="text-4xl md:text-[52px] font-serif font-extrabold tracking-tight text-charcoal dark:text-white leading-[1.08]">
          Predictable pricing.<br />No surprises.
        </h2>
        <p className="text-[16px] text-medium-gray leading-relaxed">
          Free plan forever. Upgrade when you need more — and cancel anytime. Clicks are always unlimited.
        </p>
      </div>

      {/* Billing Toggle */}
      <div className="flex items-center justify-center gap-3">
        <span
          onClick={() => setYearly(false)}
          className={`text-[13px] font-semibold cursor-pointer transition-colors select-none ${!yearly ? 'text-charcoal dark:text-white' : 'text-medium-gray hover:text-charcoal dark:hover:text-white'}`}
        >
          Monthly
        </span>
        <button
          onClick={() => setYearly(v => !v)}
          aria-label="Toggle yearly billing"
          className={`relative w-12 h-6 rounded-full transition-colors duration-300 ${yearly ? 'bg-[#FF5A00]' : 'bg-border dark:bg-white/10'}`}
        >
          <span className={`absolute top-[3px] left-[3px] w-[18px] h-[18px] rounded-full bg-white shadow transition-transform duration-300 ${yearly ? 'translate-x-6' : ''}`} />
        </button>
        <span
          onClick={() => setYearly(true)}
          className={`text-[13px] font-semibold cursor-pointer transition-colors select-none ${yearly ? 'text-charcoal dark:text-white' : 'text-medium-gray hover:text-charcoal dark:hover:text-white'}`}
        >
          Yearly
        </span>
        <span className="text-[11px] font-bold text-[#FF5A00] bg-[#FF5A00]/10 border border-[#FF5A00]/20 px-2.5 py-0.5 rounded-full animate-subtle-pulse select-none">
          Save 2 months
        </span>
      </div>

      {/* Pricing Cards */}
      <div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-5">
        {plans.map((plan) => {
          const isPopular = plan.popularIn.includes(billingMode)
          const monthlyPrice = plan.monthly === 0 ? 'Free' : `₹${(yearly ? plan.yearly : plan.monthly).toLocaleString('en-IN')}`

          return (
            <div
              key={plan.name}
              className={`relative flex flex-col rounded-2xl transition-all duration-300 ${
                isPopular
                  ? 'bg-card-bg border-2 border-[#FF5A00] shadow-[0_0_0_1px_rgba(255,90,0,0.1),0_16px_48px_rgba(255,90,0,0.10)]'
                  : 'bg-card-bg border border-border dark:border-white/[0.07] hover:border-border dark:hover:border-white/[0.15] hover:shadow-lg'
              }`}
            >
              {isPopular && (
                <div className="absolute -top-3.5 inset-x-0 flex justify-center">
                  <span className="bg-[#FF5A00] text-white text-[9px] font-extrabold px-3 py-1 rounded-full uppercase tracking-widest shadow-lg">
                    Most Popular
                  </span>
                </div>
              )}

              <div className="p-6 flex-1 flex flex-col">
                {/* Plan header */}
                <div className="mb-5">
                  <p className={`text-[10px] font-bold uppercase tracking-widest mb-1 ${isPopular ? 'text-[#FF5A00]' : 'text-medium-gray'}`}>
                    {plan.tagline}
                  </p>
                  <h3 className="text-[22px] font-serif font-extrabold text-charcoal dark:text-white">
                    {plan.name}
                  </h3>
                  <p className="text-[12px] text-medium-gray mt-1.5 leading-relaxed min-h-[40px]">
                    {plan.desc}
                  </p>
                </div>

                {/* Price */}
                <div className="mb-5 pb-5 border-b border-border dark:border-white/[0.06]">
                  {plan.monthly === 0 ? (
                    <div className="flex items-end gap-1">
                      <span className="text-[42px] leading-none font-extrabold tracking-tight text-charcoal dark:text-white">
                        Free
                      </span>
                    </div>
                  ) : (
                    <div className="flex items-end gap-1">
                      <span className="text-[15px] font-bold text-charcoal dark:text-white mb-1.5">₹</span>
                      <span className="text-[42px] leading-none font-extrabold tracking-tight text-charcoal dark:text-white tabular-nums">
                        {(yearly ? plan.yearly : plan.monthly).toLocaleString('en-IN')}
                      </span>
                      <span className="text-[12px] text-medium-gray mb-1.5">
                        / {yearly ? 'mo' : 'mo'}
                      </span>
                    </div>
                  )}
                  {plan.monthly > 0 && yearly && (
                    <p className="text-[11px] text-[#FF5A00] font-semibold mt-1">
                      ₹{(plan.monthly * 10).toLocaleString('en-IN')} billed yearly (saves ₹{(plan.monthly * 2).toLocaleString('en-IN')})
                    </p>
                  )}
                  {plan.monthly > 0 && !yearly && (
                    <p className="text-[11px] text-medium-gray mt-1">
                      ₹{(plan.monthly * 12).toLocaleString('en-IN')} / year if billed monthly
                    </p>
                  )}
                  {plan.monthly === 0 && (
                    <p className="text-[11px] text-medium-gray mt-1">Free forever</p>
                  )}
                </div>

                {/* CTA */}
                <Link
                  href={plan.href}
                  className={`block w-full text-center text-[13px] font-bold py-2.5 rounded-xl transition-all duration-200 mb-5 ${
                    isPopular
                      ? 'bg-[#FF5A00] hover:bg-[#E65100] text-white shadow-[0_4px_14px_rgba(255,90,0,0.3)] hover:shadow-[0_6px_20px_rgba(255,90,0,0.4)] hover:-translate-y-0.5'
                      : 'border border-border dark:border-white/[0.1] text-charcoal dark:text-white hover:bg-light-gray dark:hover:bg-white/[0.05]'
                  }`}
                >
                  {plan.cta}
                </Link>

                {/* Features */}
                <ul className="space-y-2.5 flex-1">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-start gap-2.5 text-[12.5px] text-charcoal dark:text-[#C0C0C0]">
                      <CheckIcon />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )
        })}
      </div>

      {/* Enterprise strip */}
      <div className="rounded-2xl border border-border dark:border-white/[0.07] bg-light-gray/30 dark:bg-white/[0.01] p-6 md:p-8 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="max-w-lg text-left">
          <p className="text-[10px] font-bold uppercase tracking-widest text-medium-gray mb-1">Enterprise</p>
          <h3 className="text-xl font-serif font-extrabold text-charcoal dark:text-white mb-2">Plan for your organization</h3>
          <p className="text-[13px] text-medium-gray leading-relaxed">
            Need a custom redirect limit, dedicated infrastructure, SSO/SAML, white-labeling, or invoice billing? We'll build a plan around your team.
          </p>
        </div>
        <div className="flex flex-col sm:flex-row gap-3 shrink-0">
          <Link
            href="/contact"
            className="inline-block px-7 py-3 bg-charcoal dark:bg-white text-white dark:text-black rounded-xl text-[13px] font-bold hover:opacity-90 transition-all"
          >
            Contact Sales
          </Link>
        </div>
      </div>
    </div>
  )
}
