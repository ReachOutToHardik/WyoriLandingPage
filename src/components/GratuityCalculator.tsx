'use client'

import React, { useState } from 'react'
import { Wallet, Copy, Check } from 'lucide-react'

export default function GratuityCalculator() {
  const [basicSalary, setBasicSalary] = useState<string>('50000') // Basic + DA
  const [years, setYears] = useState<string>('8')
  const [months, setMonths] = useState<string>('7')
  const [copied, setCopied] = useState(false)

  const computeGratuity = () => {
    const salary = parseFloat(basicSalary) || 0
    let y = parseInt(years) || 0
    const m = parseInt(months) || 0

    if (salary <= 0 || (y === 0 && m < 6)) return null

    // If months > 6, round up to next year
    let completedTenure = y
    if (m > 6) {
      completedTenure += 1
    }

    // Formula: (15 * Salary * Tenure) / 26
    const gratuity = (15 * salary * completedTenure) / 26
    const taxExemptLimit = 2000000 // 20 Lakhs
    const isFullyExempt = gratuity <= taxExemptLimit

    return {
      tenureUsed: completedTenure,
      gratuity: Math.round(gratuity),
      isFullyExempt,
      taxablePortion: Math.max(0, Math.round(gratuity - taxExemptLimit)),
    }
  }

  const result = computeGratuity()

  const copyResult = () => {
    if (!result) return
    navigator.clipboard.writeText(`Gratuity Payout: ₹${result.gratuity.toLocaleString('en-IN')} (Completed Service: ${result.tenureUsed} years)`)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="bg-white dark:bg-[#080809] border border-border dark:border-neutral-800 rounded-3xl p-6 sm:p-8 shadow-xl space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="space-y-2">
          <label className="text-xs font-bold text-charcoal dark:text-white uppercase tracking-wider">
            Last Drawn Basic + DA (₹)
          </label>
          <input
            type="number"
            value={basicSalary}
            onChange={(e) => setBasicSalary(e.target.value)}
            placeholder="50000"
            className="w-full bg-neutral-50 dark:bg-neutral-900 border border-border dark:border-neutral-800 rounded-xl px-4 py-3 text-sm font-semibold focus:outline-none focus:border-[#FF5A00]"
          />
        </div>

        <div className="space-y-2">
          <label className="text-xs font-bold text-charcoal dark:text-white uppercase tracking-wider">
            Completed Years
          </label>
          <input
            type="number"
            value={years}
            onChange={(e) => setYears(e.target.value)}
            placeholder="8"
            className="w-full bg-neutral-50 dark:bg-neutral-900 border border-border dark:border-neutral-800 rounded-xl px-4 py-3 text-sm font-semibold focus:outline-none focus:border-[#FF5A00]"
          />
        </div>

        <div className="space-y-2">
          <label className="text-xs font-bold text-charcoal dark:text-white uppercase tracking-wider">
            Additional Months
          </label>
          <input
            type="number"
            max="11"
            value={months}
            onChange={(e) => setMonths(e.target.value)}
            placeholder="7"
            className="w-full bg-neutral-50 dark:bg-neutral-900 border border-border dark:border-neutral-800 rounded-xl px-4 py-3 text-sm font-semibold focus:outline-none focus:border-[#FF5A00]"
          />
        </div>
      </div>

      {result && (
        <div className="space-y-6">
          <div className="bg-gradient-to-br from-[#FF5A00]/10 via-white dark:via-[#080809] to-transparent border border-[#FF5A00]/30 rounded-2xl p-6 sm:p-8">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#FF5A00] bg-[#FF5A00]/10 px-3 py-1 rounded-full border border-[#FF5A00]/20 mb-2 inline-block">
                  Statutory Gratuity Amount
                </span>
                <div className="text-4xl sm:text-5xl font-black text-charcoal dark:text-white tracking-tight">
                  ₹{result.gratuity.toLocaleString('en-IN')}
                </div>
                <p className="text-xs text-medium-gray dark:text-neutral-400 mt-2">
                  Counted Service: <strong className="text-charcoal dark:text-white">{result.tenureUsed} years</strong> • Tax Status: <strong className="text-emerald-500">{result.isFullyExempt ? '100% Tax-Exempt (Under ₹20L Limit)' : `Taxable above ₹20L: ₹${result.taxablePortion.toLocaleString('en-IN')}`}</strong>
                </p>
              </div>

              <button
                onClick={copyResult}
                className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#FF5A00] hover:bg-[#E65100] text-white text-xs font-bold transition-all shadow-xs shrink-0"
              >
                {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? 'Copied' : 'Copy Gratuity'}</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
