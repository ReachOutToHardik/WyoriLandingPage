// Programmatic "₹X Lakh home loan EMI" landing pages.
// Amounts are chosen from real Google Search Console queries
// (e.g. "32 lakh home loan emi", "1.5 cr home loan emi", "5 lakh home loan emi 5 years").

export interface HomeLoanAmount {
  slug: string
  amount: number // in rupees
  label: string // "₹32 Lakh"
  short: string // "32 Lakh"
}

const lakh = (n: number): HomeLoanAmount => ({
  slug: `${n}-lakh`,
  amount: n * 100000,
  label: `₹${n} Lakh`,
  short: `${n} Lakh`,
})

const crore = (n: number): HomeLoanAmount => ({
  slug: `${String(n).replace('.', '-')}-crore`,
  amount: Math.round(n * 10000000),
  label: `₹${n} Crore`,
  short: `${n} Crore`,
})

export const HOME_LOAN_AMOUNTS: HomeLoanAmount[] = [
  lakh(5), lakh(7), lakh(10), lakh(12), lakh(13), lakh(15), lakh(16), lakh(20),
  lakh(25), lakh(30), lakh(32), lakh(35), lakh(40), lakh(45), lakh(50), lakh(60),
  lakh(70), lakh(75), lakh(80), lakh(90),
  crore(1), crore(1.2), crore(1.5), crore(2),
]

export const RATES = [8.0, 8.5, 9.0, 9.5, 10.0]
export const TENURES = [5, 10, 15, 20, 25, 30]

// Indicative floating starting rates (salaried). Kept intentionally generic — rates change often.
export const BANK_RATES: Array<{ bank: string; rate: number }> = [
  { bank: 'SBI', rate: 8.25 },
  { bank: 'HDFC Bank', rate: 8.5 },
  { bank: 'ICICI Bank', rate: 8.75 },
  { bank: 'Axis Bank', rate: 8.75 },
  { bank: 'LIC Housing Finance', rate: 8.5 },
]

export function getHomeLoanAmount(slug: string) {
  return HOME_LOAN_AMOUNTS.find((a) => a.slug === slug)
}

export function emi(principal: number, annualRate: number, years: number) {
  const r = annualRate / 1200
  const n = years * 12
  return (principal * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1)
}

export function inr(n: number) {
  return '₹' + Math.round(n).toLocaleString('en-IN')
}

export function inrShort(n: number) {
  if (n >= 10000000) return `₹${(n / 10000000).toFixed(2)} Cr`
  if (n >= 100000) return `₹${(n / 100000).toFixed(2)} L`
  return inr(n)
}
