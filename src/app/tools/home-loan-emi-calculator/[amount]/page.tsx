import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { CALCULATOR_TOOLS, type CalculatorToolData } from '@/lib/calculatorToolsData'
import CalculatorLayout from '@/components/CalculatorLayout'
import HomeLoanEMICalculator from '@/components/HomeLoanEMICalculator'
import {
  HOME_LOAN_AMOUNTS,
  RATES,
  TENURES,
  BANK_RATES,
  getHomeLoanAmount,
  emi,
  inr,
  inrShort,
} from '@/lib/homeLoanAmounts'

const BASE = CALCULATOR_TOOLS['home-loan-emi-calculator']
const SITE = 'https://www.wyori.app'

export const dynamicParams = false

export function generateStaticParams() {
  return HOME_LOAN_AMOUNTS.map((a) => ({ amount: a.slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ amount: string }>
}): Promise<Metadata> {
  const { amount } = await params
  const a = getHomeLoanAmount(amount)
  if (!a) return {}
  const e20 = emi(a.amount, 8.5, 20)
  const url = `${SITE}/tools/home-loan-emi-calculator/${a.slug}`
  const title = `${a.label} Home Loan EMI — ${inr(e20)}/month @ 8.5% (2026 Table)`
  const description = `EMI for a ${a.label} home loan is ${inr(e20)}/month at 8.5% for 20 years. See EMI for 5–30 years at 8%–10%, total interest, and SBI, HDFC, ICICI comparison. Free calculator →`
  return {
    title,
    description,
    keywords: [
      `${a.short.toLowerCase()} home loan emi`,
      `emi for ${a.short.toLowerCase()} home loan`,
      `${a.short.toLowerCase()} home loan emi calculator`,
      `emi on ${a.short.toLowerCase()} home loan`,
      `what is the emi for ${a.short.toLowerCase()} home loan`,
      `${a.short.toLowerCase()} housing loan emi`,
      `sbi ${a.short.toLowerCase()} home loan emi`,
      `hdfc ${a.short.toLowerCase()} home loan emi`,
      `${a.short.toLowerCase()} home loan emi for 20 years`,
      `${a.short.toLowerCase()} home loan emi for 15 years`,
      `${a.short.toLowerCase()} home loan emi for 10 years`,
    ],
    alternates: { canonical: url },
    // Thin amount variants: keep them usable but out of the index so they do not dilute the site
    robots: { index: false, follow: true },
    openGraph: { title, description, url, siteName: 'Wyori', type: 'website' },
    twitter: { card: 'summary_large_image', title, description },
  }
}

export default async function HomeLoanAmountPage({
  params,
}: {
  params: Promise<{ amount: string }>
}) {
  const { amount } = await params
  const a = getHomeLoanAmount(amount)
  if (!a) notFound()

  const P = a.amount
  const e20 = emi(P, 8.5, 20)
  const e15 = emi(P, 8.5, 15)
  const e10 = emi(P, 8.5, 10)
  const e30 = emi(P, 8.5, 30)
  const interest20 = e20 * 240 - P
  const interest10 = e10 * 120 - P
  const minSalary = e20 / 0.5

  const idx = HOME_LOAN_AMOUNTS.findIndex((x) => x.slug === a.slug)
  const nearby = HOME_LOAN_AMOUNTS.filter((_, i) => i !== idx && Math.abs(i - idx) <= 4)

  const toolData: CalculatorToolData = {
    ...BASE,
    slug: 'home-loan-emi-calculator',
    shortName: `${a.short} Home Loan`,
    badge: `${a.label} Loan`,
    pageHeading: `${a.label} Home Loan EMI Calculator`,
    pageSubtitle: `EMI on a ${a.label} home loan is ${inr(e20)}/month at 8.5% for 20 years. Adjust rate and tenure below, or check the full EMI table for 5 to 30 years.`,
    overviewTitle: `${a.label} Home Loan: EMI, Total Interest & Eligibility`,
    overviewParagraphs: [
      `For a ${a.label} (${inr(P)}) home loan at an 8.5% floating interest rate, your monthly EMI will be ${inr(e10)} for 10 years, ${inr(e15)} for 15 years, ${inr(e20)} for 20 years, and ${inr(e30)} for 30 years.`,
      `Over a 20-year tenure you would pay ${inrShort(interest20)} in total interest — so the total repayment is ${inrShort(P + interest20)}. Choosing a 10-year tenure raises the EMI to ${inr(e10)} but cuts total interest to ${inrShort(interest10)}, saving ${inrShort(interest20 - interest10)}.`,
      `Most Indian banks cap your total EMIs at around 50% of net monthly income (FOIR). To comfortably service a ${a.label} loan over 20 years, you would typically need a net monthly salary of at least ${inr(minSalary)}, assuming no other running EMIs.`,
    ],
    specsTableTitle: `${a.label} Home Loan EMI at 8.5% — by Tenure`,
    specs: TENURES.map((y) => {
      const m = emi(P, 8.5, y)
      return {
        spec: `${y} years (${y * 12} EMIs)`,
        formulaOrRule: `Total interest: ${inrShort(m * y * 12 - P)}`,
        example: `${inr(m)}/month`,
      }
    }),
    faq: [
      {
        q: `What is the EMI for a ${a.label} home loan?`,
        a: `At 8.5% interest, the EMI for a ${a.label} home loan is ${inr(e20)} per month for 20 years, ${inr(e15)} for 15 years, and ${inr(e10)} for 10 years.`,
      },
      {
        q: `How much interest will I pay on a ${a.label} home loan for 20 years?`,
        a: `At 8.5% for 20 years, total interest is about ${inrShort(interest20)}, making the total amount repaid ${inrShort(P + interest20)}.`,
      },
      {
        q: `What salary is needed for a ${a.label} home loan?`,
        a: `Banks usually allow EMIs up to ~50% of net income. For a 20-year ${a.label} loan at 8.5% (EMI ${inr(e20)}), you need a net monthly income of roughly ${inr(minSalary)} or more.`,
      },
      {
        q: `What is the SBI EMI for a ${a.label} home loan?`,
        a: `At an indicative SBI rate of ${BANK_RATES[0].rate}% for 20 years, the EMI on ${a.label} is about ${inr(emi(P, BANK_RATES[0].rate, 20))}/month. Your actual rate depends on CIBIL score and loan profile.`,
      },
      {
        q: `How is the ${a.label} home loan EMI calculated?`,
        a: `EMI = P × r × (1+r)^n / ((1+r)^n − 1), where P = ${inr(P)}, r = annual rate ÷ 1200 (0.007083 for 8.5%), and n = months (240 for 20 years). This gives ${inr(e20)}.`,
      },
    ],
  }

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: toolData.faq.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  }

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Tools', item: `${SITE}/tools` },
      { '@type': 'ListItem', position: 2, name: 'Home Loan EMI Calculator', item: `${SITE}/tools/home-loan-emi-calculator` },
      { '@type': 'ListItem', position: 3, name: `${a.label} Home Loan EMI`, item: `${SITE}/tools/home-loan-emi-calculator/${a.slug}` },
    ],
  }

  const cell = 'py-3 px-3 sm:px-4 whitespace-nowrap'

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <CalculatorLayout toolData={toolData}>
        <HomeLoanEMICalculator initialAmount={P} />

        {/* EMI matrix: rate × tenure */}
        <div className="mt-10 space-y-4">
          <h2 className="text-xl sm:text-2xl font-serif font-extrabold text-charcoal dark:text-white">
            {a.label} Home Loan EMI Table (8% – 10%)
          </h2>
          <div className="overflow-x-auto border border-border dark:border-neutral-800 rounded-2xl bg-white dark:bg-[#080809]">
            <table className="w-full text-left text-xs sm:text-sm border-collapse">
              <thead>
                <tr className="border-b border-border dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-900/50 text-medium-gray dark:text-neutral-400 font-bold uppercase tracking-wider text-[10px]">
                  <th className={cell}>Tenure</th>
                  {RATES.map((r) => (
                    <th key={r} className={cell}>{r.toFixed(1)}%</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-border dark:divide-neutral-800/60">
                {TENURES.map((y) => (
                  <tr key={y} className="hover:bg-neutral-50/50 dark:hover:bg-neutral-800/20 transition-colors">
                    <td className={`${cell} font-bold text-charcoal dark:text-white`}>{y} years</td>
                    {RATES.map((r) => (
                      <td key={r} className={`${cell} ${r === 8.5 && y === 20 ? 'font-bold text-[#FF5A00]' : 'text-medium-gray dark:text-neutral-300'}`}>
                        {inr(emi(P, r, y))}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Bank comparison */}
        <div className="mt-10 space-y-4">
          <h2 className="text-xl sm:text-2xl font-serif font-extrabold text-charcoal dark:text-white">
            {a.label} Home Loan EMI — SBI vs HDFC vs ICICI
          </h2>
          <div className="overflow-x-auto border border-border dark:border-neutral-800 rounded-2xl bg-white dark:bg-[#080809]">
            <table className="w-full text-left text-xs sm:text-sm border-collapse">
              <thead>
                <tr className="border-b border-border dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-900/50 text-medium-gray dark:text-neutral-400 font-bold uppercase tracking-wider text-[10px]">
                  <th className={cell}>Lender</th>
                  <th className={cell}>Starting rate*</th>
                  <th className={cell}>EMI (15 yrs)</th>
                  <th className={cell}>EMI (20 yrs)</th>
                  <th className={cell}>EMI (30 yrs)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border dark:divide-neutral-800/60">
                {BANK_RATES.map((b) => (
                  <tr key={b.bank} className="hover:bg-neutral-50/50 dark:hover:bg-neutral-800/20 transition-colors">
                    <td className={`${cell} font-bold text-charcoal dark:text-white`}>{b.bank}</td>
                    <td className={`${cell} text-medium-gray dark:text-neutral-300`}>{b.rate}%</td>
                    <td className={`${cell} text-medium-gray dark:text-neutral-300`}>{inr(emi(P, b.rate, 15))}</td>
                    <td className={`${cell} font-semibold text-[#FF5A00]`}>{inr(emi(P, b.rate, 20))}</td>
                    <td className={`${cell} text-medium-gray dark:text-neutral-300`}>{inr(emi(P, b.rate, 30))}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-[11px] text-medium-gray dark:text-neutral-500">
            *Indicative starting floating rates for salaried borrowers with good credit scores. Check with the lender for current rates.
          </p>
        </div>

        {/* Internal links to other amounts */}
        <nav aria-label="Other home loan amounts" className="mt-10 space-y-3">
          <h2 className="text-lg font-bold text-charcoal dark:text-white">EMI for other loan amounts</h2>
          <div className="flex flex-wrap gap-2">
            {nearby.map((n) => (
              <Link
                key={n.slug}
                href={`/tools/home-loan-emi-calculator/${n.slug}`}
                className="px-3 py-1.5 rounded-full text-xs font-semibold border border-border dark:border-neutral-800 bg-white dark:bg-[#080809] text-charcoal dark:text-neutral-200 hover:border-[#FF5A00] hover:text-[#FF5A00] transition-colors"
              >
                {n.label} Home Loan EMI
              </Link>
            ))}
            <Link
              href="/tools/home-loan-emi-calculator"
              className="px-3 py-1.5 rounded-full text-xs font-semibold border border-[#FF5A00]/30 bg-[#FF5A00]/10 text-[#FF5A00] hover:bg-[#FF5A00]/20 transition-colors"
            >
              All amounts →
            </Link>
          </div>
        </nav>
      </CalculatorLayout>
    </>
  )
}
