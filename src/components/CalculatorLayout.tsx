'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import {
  Sparkles,
  ShieldCheck,
  Zap,
  CheckCircle2,
  ChevronDown,
  ArrowRight,
  Calculator,
  Percent,
  Calendar,
  Activity,
  Landmark,
  Receipt,
  Wallet,
  Coins,
  Tag,
  CircleDollarSign,
  Thermometer,
  BookOpen,
  HelpCircle,
  Cpu,
  Layers,
  FileImage,
  Music,
} from 'lucide-react'
import type { CalculatorToolData } from '@/lib/calculatorToolsData'
import WyoriFunnelBanner from '@/components/WyoriFunnelBanner'

const ICON_MAP: Record<string, React.ElementType> = {
  Percent,
  Calendar,
  Activity,
  Landmark,
  Receipt,
  Wallet,
  Coins,
  Tag,
  CircleDollarSign,
  Thermometer,
  Sparkles,
  ShieldCheck,
}

const ALL_CALCULATORS = [
  // Core & Conversions
  { name: 'Percentage Calculator', slug: 'percentage-calculator', icon: Percent, desc: 'Portions, % change & markups', cat: 'Math' },
  { name: 'Marks Percentage', slug: 'marks-percentage-calculator', icon: Percent, desc: '10th & 12th board marks to %', cat: 'Academic' },
  { name: 'CGPA to Percentage', slug: 'cgpa-to-percentage-calculator', icon: Percent, desc: 'CBSE formula (CGPA × 9.5)', cat: 'Academic' },
  { name: 'Age Calculator', slug: 'age-calculator', icon: Calendar, desc: 'Exact chronological age & days', cat: 'Utility' },
  { name: 'BMI Calculator', slug: 'bmi-calculator', icon: Activity, desc: 'Body mass index & ideal weight', cat: 'Health' },
  { name: 'Currency Converter', slug: 'currency-converter', icon: CircleDollarSign, desc: 'Live exchange rates 35+ currencies', cat: 'Finance' },
  { name: 'Temperature Converter', slug: 'temperature-converter', icon: Thermometer, desc: 'Celsius, Fahrenheit & Kelvin', cat: 'Science' },
  
  // Loans & EMI
  { name: 'General EMI Calculator', slug: 'emi-calculator', icon: Landmark, desc: 'Loan installments & amortization', cat: 'Loans' },
  { name: 'Home Loan EMI', slug: 'home-loan-emi-calculator', icon: Landmark, desc: 'SBI & HDFC housing loan rates', cat: 'Loans' },
  { name: 'Car Loan EMI', slug: 'car-loan-emi-calculator', icon: Landmark, desc: 'Auto loan & down payment math', cat: 'Loans' },
  { name: 'Personal Loan EMI', slug: 'personal-loan-emi-calculator', icon: Landmark, desc: 'Unsecured loan & processing fee', cat: 'Loans' },
  
  // Investments & Savings
  { name: 'SIP Calculator', slug: 'sip-calculator', icon: Coins, desc: 'Mutual fund monthly wealth compounding', cat: 'Invest' },
  { name: 'FD Calculator', slug: 'fd-calculator', icon: Landmark, desc: 'Fixed deposit quarterly compounding', cat: 'Invest' },
  { name: 'RD Calculator', slug: 'rd-calculator', icon: Receipt, desc: 'Recurring deposit monthly savings', cat: 'Invest' },
  { name: 'PPF Calculator', slug: 'ppf-calculator', icon: ShieldCheck, desc: '15-year sovereign tax-free (EEE)', cat: 'Invest' },
  { name: 'Simple Interest', slug: 'simple-interest-calculator', icon: Percent, desc: 'SI = (P × R × T) / 100', cat: 'Invest' },
  { name: 'Compound Interest', slug: 'compound-interest-calculator', icon: Sparkles, desc: 'Exponential compounding growth', cat: 'Invest' },
  
  // Taxes, Salary & Shopping
  { name: 'GST Calculator', slug: 'gst-calculator', icon: Receipt, desc: 'Add or remove GST (5%, 12%, 18%, 28%)', cat: 'Tax' },
  { name: 'Salary Calculator', slug: 'salary-calculator', icon: Wallet, desc: 'Hourly to annual wage converter', cat: 'Career' },
  { name: 'Gratuity Calculator', slug: 'gratuity-calculator', icon: Wallet, desc: '15 days salary per year of service', cat: 'Career' },
  { name: 'Discount Calculator', slug: 'discount-calculator', icon: Tag, desc: 'Sale price, stacked coupons & tax', cat: 'Shopping' },
  { name: 'Tip Calculator', slug: 'tip-calculator', icon: Coins, desc: 'Split restaurant bills & gratuity', cat: 'Dining' },
]

interface CalculatorLayoutProps {
  toolData: CalculatorToolData
  children: React.ReactNode
}

export default function CalculatorLayout({ toolData, children }: CalculatorLayoutProps) {
  const [openFaq, setOpenFaq] = useState<number | null>(0)
  const CurrentIcon = ICON_MAP[toolData.iconName] || Calculator

  return (
    <div className="bg-bg-page text-charcoal dark:text-white min-h-screen transition-colors">
      {/* Top Hero Section */}
      <section className="pt-12 pb-8 px-4 sm:px-6 relative overflow-hidden border-b border-border dark:border-neutral-800/40">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[280px] bg-[#FF5A00]/10 rounded-full blur-[140px] pointer-events-none" />

        <div className="max-w-5xl mx-auto space-y-4 relative z-10 text-center">
          {/* Breadcrumbs */}
          <nav className="flex items-center justify-center gap-2 text-xs text-medium-gray dark:text-neutral-400 mb-2">
            <Link href="/tools" className="hover:text-[#FF5A00] transition-colors">Tools</Link>
            <span>/</span>
            <span className="text-[#FF5A00] font-semibold">{toolData.shortName}</span>
          </nav>

          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-[11px] font-bold uppercase tracking-widest text-[#FF5A00] bg-[#FF5A00]/10 border border-[#FF5A00]/20">
            <CurrentIcon className="w-3.5 h-3.5" />
            <span>{toolData.badge || 'Free Browser Tool'}</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-serif font-extrabold text-charcoal dark:text-white tracking-tight leading-tight">
            {toolData.pageHeading}
          </h1>

          <p className="text-sm sm:text-base text-medium-gray dark:text-neutral-300 max-w-2xl mx-auto leading-relaxed">
            {toolData.pageSubtitle}
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6 text-xs text-medium-gray dark:text-neutral-400 pt-1">
            <span className="flex items-center gap-1.5 font-medium">
              <ShieldCheck className="w-4 h-4 text-[#FF5A00]" />
              100% Private (Runs in Browser)
            </span>
            <span className="flex items-center gap-1.5 font-medium">
              <Zap className="w-4 h-4 text-[#FF5A00]" />
              Instant Live Calculations
            </span>
            <span className="flex items-center gap-1.5 font-medium">
              <Cpu className="w-4 h-4 text-[#FF5A00]" />
              Zero Sign-Up Needed
            </span>
          </div>
        </div>
      </section>

      {/* Main Interactive Tool Container */}
      <section className="py-8 sm:py-12 px-4 sm:px-6">
        <div className="max-w-4xl mx-auto">
          {children}
        </div>
      </section>

      {/* SEO & Rich Content Below the Fold */}
      <section className="bg-[#fafafa] dark:bg-[#000000] border-t border-border dark:border-neutral-800/60 py-16 px-4 sm:px-6">
        <div className="max-w-5xl mx-auto space-y-16">

          {/* Trust & Performance Bar */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { num: '100% Free', label: 'No paywalls or limits' },
              { num: 'Instant', label: 'Real-time calculation' },
              { num: '0 Uploads', label: 'Runs client-side in browser' },
              { num: 'Verified', label: 'Statutory & math standards' },
            ].map((s) => (
              <div key={s.label} className="bg-white dark:bg-[#080809] border border-border dark:border-neutral-800 rounded-2xl p-4 sm:p-5 text-center shadow-xs">
                <div className="text-xl sm:text-2xl font-extrabold text-[#FF5A00] mb-1">{s.num}</div>
                <div className="text-xs text-medium-gray dark:text-neutral-400">{s.label}</div>
              </div>
            ))}
          </div>

          {/* How It Works (3 Steps) */}
          <div className="space-y-6">
            <div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-[#FF5A00] bg-[#FF5A00]/10 px-3 py-1 rounded-full border border-[#FF5A00]/20 mb-2 inline-block">
                Simple 3-Step Process
              </span>
              <h2 className="text-2xl sm:text-3xl font-serif font-extrabold text-charcoal dark:text-white">
                How to Use the {toolData.name}
              </h2>
            </div>

            <div className="grid md:grid-cols-3 gap-5">
              {toolData.howToSteps.map((step, idx) => (
                <div key={idx} className="bg-white dark:bg-[#080809] border border-border dark:border-neutral-800 rounded-2xl p-6 relative">
                  <div className="text-3xl font-black text-[#FF5A00]/20 mb-3 leading-none">
                    0{idx + 1}
                  </div>
                  <h3 className="font-bold text-charcoal dark:text-white mb-2 text-sm sm:text-base">
                    {step.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-medium-gray dark:text-neutral-400 leading-relaxed">
                    {step.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Mathematical Formula Box */}
          <div className="bg-white dark:bg-[#080809] border border-border dark:border-neutral-800 rounded-2xl p-6 sm:p-8 space-y-4 shadow-xs">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#FF5A00]">
              <BookOpen className="w-4 h-4" />
              <span>Core Formula & Mathematical Logic</span>
            </div>
            <div className="bg-neutral-100 dark:bg-[#000000] border border-neutral-200 dark:border-neutral-800/80 rounded-xl p-4 font-mono text-xs sm:text-sm text-charcoal dark:text-amber-300 overflow-x-auto">
              {toolData.formulaDisplay}
            </div>
            <p className="text-xs sm:text-sm text-medium-gray dark:text-neutral-300 leading-relaxed">
              {toolData.formulaExplanation}
            </p>
          </div>

          {/* In-Depth Educational Guide (Rank #1 Pillar) */}
          <div className="space-y-6">
            <div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-[#FF5A00] bg-[#FF5A00]/10 px-3 py-1 rounded-full border border-[#FF5A00]/20 mb-2 inline-block">
                Authoritative Guide
              </span>
              <h2 className="text-2xl sm:text-3xl font-serif font-extrabold text-charcoal dark:text-white">
                {toolData.overviewTitle}
              </h2>
            </div>
            <div className="space-y-4 text-xs sm:text-sm text-medium-gray dark:text-neutral-300 leading-relaxed">
              {toolData.overviewParagraphs.map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>
          </div>

          {/* Specification / Comparison Table */}
          {toolData.specs.length > 0 && (
            <div className="space-y-4">
              <h3 className="text-lg font-bold text-charcoal dark:text-white flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-[#FF5A00]" />
                <span>{toolData.specsTableTitle}</span>
              </h3>
              <div className="overflow-x-auto border border-border dark:border-neutral-800 rounded-2xl bg-white dark:bg-[#080809] shadow-xs">
                <table className="w-full text-left text-xs border-collapse">
                  <thead>
                    <tr className="border-b border-border dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-900/50 text-medium-gray dark:text-neutral-400 font-bold uppercase tracking-wider text-[10px]">
                      <th className="py-3 px-4">Parameter / Concept</th>
                      <th className="py-3 px-4">Formula or Rule</th>
                      <th className="py-3 px-4 text-[#FF5A00]">Practical Example</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border dark:divide-neutral-800/60">
                    {toolData.specs.map((item, idx) => (
                      <tr key={idx} className="hover:bg-neutral-50/50 dark:hover:bg-neutral-800/20 transition-colors">
                        <td className="py-3.5 px-4 font-bold text-charcoal dark:text-white">{item.spec}</td>
                        <td className="py-3.5 px-4 text-medium-gray dark:text-neutral-300 font-mono text-[11px]">{item.formulaOrRule}</td>
                        <td className="py-3.5 px-4 font-semibold text-[#FF5A00]">{item.example}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Pro Tips / Avoid Pitfalls */}
          {toolData.tips.length > 0 && (
            <div className="space-y-4">
              <h3 className="text-lg font-bold text-charcoal dark:text-white flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                <span>Practical Tips & Common Traps to Avoid</span>
              </h3>
              <div className="grid md:grid-cols-3 gap-4">
                {toolData.tips.map((t, idx) => (
                  <div key={idx} className="bg-white dark:bg-[#080809] border border-border dark:border-neutral-800 rounded-2xl p-5 shadow-xs">
                    <div className="font-bold text-charcoal dark:text-white text-xs mb-1.5 flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#FF5A00]" />
                      <span>{t.title}</span>
                    </div>
                    <p className="text-xs text-medium-gray dark:text-neutral-400 leading-relaxed">
                      {t.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* FAQ Accordion */}
          {toolData.faq.length > 0 && (
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <HelpCircle className="w-5 h-5 text-[#FF5A00]" />
                <h3 className="text-xl sm:text-2xl font-serif font-extrabold text-charcoal dark:text-white">
                  Frequently Asked Questions
                </h3>
              </div>
              <div className="space-y-3">
                {toolData.faq.map((item, idx) => {
                  const isOpen = openFaq === idx
                  return (
                    <div
                      key={idx}
                      className="bg-white dark:bg-[#080809] border border-border dark:border-neutral-800 rounded-2xl overflow-hidden transition-colors"
                    >
                      <button
                        onClick={() => setOpenFaq(isOpen ? null : idx)}
                        className="w-full text-left py-4 px-5 flex items-center justify-between gap-4 font-bold text-sm text-charcoal dark:text-white"
                      >
                        <span>{item.q}</span>
                        <ChevronDown className={`w-4 h-4 text-medium-gray transition-transform duration-200 shrink-0 ${isOpen ? 'rotate-180 text-[#FF5A00]' : ''}`} />
                      </button>
                      {isOpen && (
                        <div className="px-5 pb-5 text-xs sm:text-sm text-medium-gray dark:text-neutral-300 leading-relaxed border-t border-border/50 dark:border-neutral-800/40 pt-3">
                          {item.a}
                        </div>
                      )}
                    </div>
                  )
                })}
              </div>
            </div>
          )}

          {/* Explore All Calculators Directory */}
          <div className="space-y-6 pt-6 border-t border-border dark:border-neutral-800/60">
            <div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-[#FF5A00] bg-[#FF5A00]/10 px-3 py-1 rounded-full border border-[#FF5A00]/20 mb-2 inline-block">
                All 22 Calculators & Financial Tools
              </span>
              <h3 className="text-xl sm:text-2xl font-serif font-extrabold text-charcoal dark:text-white">
                Explore More Free Mathematical & Financial Tools
              </h3>
              <p className="text-xs sm:text-sm text-medium-gray dark:text-neutral-400 mt-1">
                Fast, 100% private client-side calculators built for finance, EMI planning, exam marks, and investments:
              </p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
              {ALL_CALCULATORS.map((calc) => {
                const CalcIcon = calc.icon
                const isCurrent = calc.slug === toolData.slug
                return (
                  <Link
                    key={calc.slug}
                    href={`/tools/${calc.slug}`}
                    className={`p-4 rounded-2xl border transition-all duration-200 flex items-start gap-3.5 group ${
                      isCurrent
                        ? 'bg-[#FF5A00]/10 border-[#FF5A00] shadow-sm'
                        : 'bg-white dark:bg-[#080809] border-border dark:border-neutral-800 hover:border-[#FF5A00]/50 hover:shadow-md'
                    }`}
                  >
                    <div className={`p-2.5 rounded-xl shrink-0 ${
                      isCurrent
                        ? 'bg-[#FF5A00] text-white'
                        : 'bg-neutral-100 dark:bg-neutral-800 text-charcoal dark:text-white group-hover:bg-[#FF5A00]/10 group-hover:text-[#FF5A00] transition-colors'
                    }`}>
                      <CalcIcon className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-xs font-bold text-charcoal dark:text-white group-hover:text-[#FF5A00] transition-colors flex items-center gap-1">
                        <span>{calc.name}</span>
                        {isCurrent && (
                          <span className="text-[9px] font-bold uppercase text-[#FF5A00] bg-[#FF5A00]/15 px-1.5 py-0.2 rounded-md">
                            Current
                          </span>
                        )}
                      </div>
                      <p className="text-[11px] text-medium-gray dark:text-neutral-400 leading-snug mt-0.5">
                        {calc.desc}
                      </p>
                    </div>
                  </Link>
                )
              })}
            </div>
          </div>

          {/* Cross-linking to Image, PDF & Audio suites */}
          <div className="space-y-4 pt-6 border-t border-border dark:border-neutral-800/60">
            <h4 className="text-xs font-bold uppercase tracking-wider text-medium-gray dark:text-neutral-400">
              Other Free Tools on Wyori
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <Link
                href="/tools/image-compressor"
                className="bg-white dark:bg-[#080809] border border-border dark:border-neutral-800 rounded-2xl p-4 hover:border-[#FF5A00]/50 transition-all group flex items-center justify-between"
              >
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-xl bg-neutral-100 dark:bg-neutral-800 text-[#FF5A00]">
                    <FileImage className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-charcoal dark:text-white group-hover:text-[#FF5A00]">
                      Image Compressor
                    </div>
                    <div className="text-[10px] text-medium-gray">Compress to 20KB, 50KB, 100KB</div>
                  </div>
                </div>
                <ArrowRight className="w-3.5 h-3.5 text-medium-gray group-hover:text-[#FF5A00] transition-colors" />
              </Link>

              <Link
                href="/tools/merge-pdf"
                className="bg-white dark:bg-[#080809] border border-border dark:border-neutral-800 rounded-2xl p-4 hover:border-[#FF5A00]/50 transition-all group flex items-center justify-between"
              >
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-xl bg-neutral-100 dark:bg-neutral-800 text-[#FF5A00]">
                    <Layers className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-charcoal dark:text-white group-hover:text-[#FF5A00]">
                      PDF Utilities Suite
                    </div>
                    <div className="text-[10px] text-medium-gray">Merge, split & convert documents</div>
                  </div>
                </div>
                <ArrowRight className="w-3.5 h-3.5 text-medium-gray group-hover:text-[#FF5A00] transition-colors" />
              </Link>

              <Link
                href="/tools/audio-trimmer"
                className="bg-white dark:bg-[#080809] border border-border dark:border-neutral-800 rounded-2xl p-4 hover:border-[#FF5A00]/50 transition-all group flex items-center justify-between"
              >
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-xl bg-neutral-100 dark:bg-neutral-800 text-[#FF5A00]">
                    <Music className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-charcoal dark:text-white group-hover:text-[#FF5A00]">
                      Audio Studio Tools
                    </div>
                    <div className="text-[10px] text-medium-gray">Trimmer, booster & recorder</div>
                  </div>
                </div>
                <ArrowRight className="w-3.5 h-3.5 text-medium-gray group-hover:text-[#FF5A00] transition-colors" />
              </Link>
            </div>
          </div>

          {/* Wyori Funnel Banner */}
          <WyoriFunnelBanner toolName={toolData.name} />

        </div>
      </section>
    </div>
  )
}
