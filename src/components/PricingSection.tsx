'use client'

import { useState } from 'react'
import Link from 'next/link'

/* ─── ODOMETER DIGIT DIAL COMPONENT ─── */
function DigitColumn({ digit }: { digit: string }) {
  if (isNaN(Number(digit))) {
    return <span className="inline-block">{digit}</span>
  }

  const num = Number(digit)

  return (
    <span className="inline-block h-[40px] overflow-hidden align-top">
      <span
        className="flex flex-col transition-transform duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)]"
        style={{ transform: `translateY(-${num * 40}px)` }}
      >
        {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => (
          <span key={n} className="h-[40px] flex items-center justify-center">
            {n}
          </span>
        ))}
      </span>
    </span>
  )
}

function DigitDial({ value }: { value: string }) {
  return (
    <span className="inline-flex items-center">
      {value.split('').map((char, index) => (
        <DigitColumn key={`${index}-${char}`} digit={char} />
      ))}
    </span>
  )
}

const plans = [
  {
    name: 'Lite',
    desc: 'Free forever. Try Wyori with no commitment.',
    monthly: 0,
    yearly: 0,
    cta: 'Start for free',
    ctaStyle: 'secondary',
    label: 'What you get',
    features: [
      { text: '50 links/month', included: true },
      { text: 'Unlimited clicks', included: true },
      { text: 'Analytics 7 days', included: true },
      { text: '10 QR codes', included: true },
      { text: 'UTM Builder', included: true },
      { text: 'API access', included: true },
    ],
  },
  {
    name: 'Core',
    desc: 'For creators & freelancers. Custom slugs, own domain, analytics.',
    monthly: 299,
    yearly: 249,
    cta: 'Get Core',
    ctaStyle: 'secondary',
    label: 'Everything in Lite, plus',
    features: [
      { text: '500 links/month', included: true },
      { text: 'Analytics 30 days', included: true },
      { text: '100 QR codes', included: true },
      { text: '3 UTM Presets', included: true },
      { text: '1 custom domain', included: true },
      { text: '2 team members', included: true },
    ],
  },
  {
    name: 'Plus',
    desc: 'For marketers & teams. More links, full analytics, webhooks & exports.',
    monthly: 799,
    yearly: 666,
    cta: 'Get Plus',
    ctaStyle: 'primary',
    popular: true,
    label: 'Everything in Core, plus',
    features: [
      { text: '2,000 links/month', included: true },
      { text: 'Analytics 1 year', included: true },
      { text: 'Unlimited QR codes', included: true },
      { text: '10 UTM Presets', included: true },
      { text: '5 custom domains', included: true },
      { text: '5 team members', included: true },
    ],
  },
  {
    name: 'Max',
    desc: 'For agencies & power users. Unlimited links, forever analytics, big teams.',
    monthly: 1999,
    yearly: 1666,
    cta: 'Get Max',
    ctaStyle: 'secondary',
    label: 'Everything in Plus, plus',
    features: [
      { text: 'Unlimited links', included: true },
      { text: 'Unlimited clicks', included: true },
      { text: 'Analytics forever', included: true },
      { text: 'Unlimited QR codes', included: true },
      { text: 'Unlimited UTM Presets', included: true },
      { text: '20 custom domains', included: true },
    ],
  },
]

export default function PricingSection() {
  const [yearly, setYearly] = useState(false)

  return (
    <div className="bg-card-bg border border-border dark:border-white/[0.08] rounded-3xl p-8 md:p-12 text-charcoal dark:text-white transition-all">
      {/* Monthly / Yearly Toggle */}
      <div className="flex items-center justify-center gap-4 mb-12">
        <span
          className={`text-xs font-bold cursor-pointer transition-all duration-300 ${!yearly ? 'text-[#FF5A00] scale-105' : 'text-[#737373] hover:text-charcoal dark:hover:text-white'}`}
          onClick={() => setYearly(false)}
        >
          Monthly
        </span>
        <button
          onClick={() => setYearly(!yearly)}
          className={`w-11 h-6 rounded-full relative transition-all duration-300 hover:scale-105 active:scale-95 ${yearly ? 'bg-[#FF5A00]' : 'bg-light-gray dark:bg-white/[0.08]'}`}
          aria-label="Toggle yearly pricing"
        >
          <span
            className={`absolute top-[3px] left-[3px] w-4 h-4 rounded-full bg-white shadow transition-all duration-300 ${yearly ? 'translate-x-[20px]' : ''}`}
          />
        </button>
        <span
          className={`text-xs font-bold cursor-pointer transition-all duration-300 ${yearly ? 'text-[#FF5A00] scale-105' : 'text-[#737373] hover:text-charcoal dark:hover:text-white'}`}
          onClick={() => setYearly(true)}
        >
          Yearly
        </span>
        <span className="text-[10px] font-bold bg-[#FF5A00]/10 text-[#FF5A00] px-2 py-0.5 rounded-full border border-[#FF5A00]/20 animate-subtle-pulse select-none">2 months free</span>
      </div>

      {/* Pricing Cards Grid */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
        {plans.map((plan) => {
          const isPopular = (!yearly && plan.name === 'Core') || (yearly && plan.name === 'Plus')
          const isPrimaryCTA = isPopular

          return (
            <div
              key={plan.name}
              className={`relative rounded-2xl p-6 transition-all duration-300 flex flex-col justify-between ${
                isPopular
                  ? 'bg-white dark:bg-white/[0.04] border-2 border-[#FF5A00] shadow-[0_8px_32px_rgba(255,90,0,0.06)]'
                  : 'bg-light-gray/20 dark:bg-white/[0.02] border border-border/60 dark:border-white/[0.06] hover:border-border dark:hover:border-white/[0.12] hover:bg-light-gray/40 dark:hover:bg-white/[0.03]'
              }`}
            >
              {isPopular && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-[#FF5A00] text-white text-[9px] font-bold px-3 py-1 rounded-full uppercase tracking-wide">
                  Most popular
                </div>
              )}
              <div>
                <h3 className="text-base font-serif font-bold text-charcoal dark:text-white mb-1">{plan.name}</h3>
                <p className="text-[11px] text-[#737373] mb-5 leading-relaxed min-h-[32px]">{plan.desc}</p>
                <div className="mb-4 h-[40px] flex items-baseline">
                  <span className="text-3xl font-extrabold text-charcoal dark:text-white tracking-tight">
                    ₹
                    <DigitDial
                      value={
                        plan.monthly === 0
                          ? '0'
                          : (yearly ? plan.yearly * 12 : plan.monthly).toLocaleString('en-IN')
                      }
                    />
                  </span>
                  {plan.monthly > 0 && (
                    <span className="text-[11px] text-[#737373] ml-1.5 transition-all duration-300">
                      / {yearly ? 'year' : 'month'}
                    </span>
                  )}
                </div>

                <div className="border-t border-border/50 dark:border-white/[0.06] pt-4 mb-4">
                  <p className="text-[9px] font-bold text-[#737373] uppercase tracking-wide mb-3">{plan.label}</p>
                  <ul className="space-y-2">
                    {plan.features.map((f) => (
                      <li key={f.text} className="flex items-center gap-2 text-[11px] text-charcoal dark:text-[#A3A3A3]">
                        <span className="w-3.5 h-3.5 rounded-full bg-light-gray dark:bg-white/[0.06] flex items-center justify-center shrink-0">
                          <svg className="w-2 h-2 text-[#FF5A00]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="3">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                          </svg>
                        </span>
                        <span>{f.text}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <Link
                href="/coming-soon"
                className={`block w-full text-center text-xs font-semibold py-2.5 rounded-lg transition-all ${
                  isPrimaryCTA
                    ? 'bg-[#FF5A00] hover:bg-[#E65100] text-white shadow-[0_4px_12px_rgba(255,90,0,0.15)]'
                    : 'bg-light-gray dark:bg-white/[0.04] border border-border/60 dark:border-white/[0.08] hover:bg-light-gray/60 dark:hover:bg-white/[0.08] text-charcoal dark:text-white'
                }`}
              >
                {plan.cta}
              </Link>
            </div>
          )
        })}
      </div>

      {/* Plan for organizations / Enterprise block (matching screenshot) */}
      <div className="bg-light-gray/20 dark:bg-white/[0.01] border border-border/50 dark:border-white/[0.05] rounded-2xl p-6 md:p-8 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="max-w-md text-left">
          <h3 className="text-lg font-serif font-bold text-charcoal dark:text-white mb-2">Plan for organizations</h3>
          <p className="text-[12px] text-[#737373] dark:text-[#A3A3A3] leading-relaxed">
            Need custom redirect limits, dedicated infrastructure endpoints, SSO/SAML integrations, or custom invoicing terms? Let's build a plan tailored for your brand.
          </p>
          <Link
            href="/coming-soon"
            className="inline-block mt-4 bg-charcoal dark:bg-white text-white dark:text-black hover:opacity-90 text-xs font-bold px-5 py-2.5 rounded-lg transition-all"
          >
            Contact Sales
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-x-8 gap-y-2 text-left">
          {[
            'Unlimited projects',
            'No capping on click metrics',
            'Invite unlimited members',
            'Custom invoicing options',
            'Custom user roles & groups',
            'Enterprise security SLA',
          ].map((feat) => (
            <div key={feat} className="flex items-center gap-2 text-[11px] text-charcoal dark:text-[#A3A3A3]">
              <span className="w-3.5 h-3.5 rounded-full bg-light-gray dark:bg-white/[0.06] flex items-center justify-center shrink-0">
                <svg className="w-2 h-2 text-[#FF5A00]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="3">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                </svg>
              </span>
              <span>{feat}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
