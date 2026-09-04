'use client'

import React, { useState } from 'react'
import { Receipt, Copy, Check } from 'lucide-react'

export default function RDCalculator() {
  const [monthlyDeposit, setMonthlyDeposit] = useState<string>('2000')
  const [rate, setRate] = useState<string>('7.0')
  const [tenureMonths, setTenureMonths] = useState<string>('36')
  const [copied, setCopied] = useState(false)

  const computeRD = () => {
    const P = parseFloat(monthlyDeposit) || 0
    const r = parseFloat(rate) || 0
    const n = parseFloat(tenureMonths) || 0

    if (P <= 0 || r <= 0 || n <= 0) return null

    // Quarterly compounding Indian RD formula
    // For each monthly deposit, it stays for (n - i + 1) months
    let maturity = 0
    for (let i = 1; i <= n; i++) {
      const monthsLeft = n - i + 1
      const quarterFraction = monthsLeft / 3
      maturity += P * Math.pow(1 + (r / 400), quarterFraction)
    }

    const totalDeposit = P * n
    const interest = maturity - totalDeposit

    return {
      totalDeposit: Math.round(totalDeposit),
      interest: Math.round(interest),
      maturity: Math.round(maturity),
    }
  }

  const result = computeRD()

  const copyResult = () => {
    if (!result) return
    navigator.clipboard.writeText(`RD Maturity: ₹${result.maturity.toLocaleString('en-IN')} (Deposited: ₹${result.totalDeposit.toLocaleString('en-IN')}, Interest: ₹${result.interest.toLocaleString('en-IN')})`)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="bg-white dark:bg-[#080809] border border-border dark:border-neutral-800 rounded-3xl p-6 sm:p-8 shadow-xl space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="space-y-2">
          <label className="text-xs font-bold text-charcoal dark:text-white uppercase tracking-wider">
            Monthly Deposit (₹)
          </label>
          <input
            type="number"
            value={monthlyDeposit}
            onChange={(e) => setMonthlyDeposit(e.target.value)}
            placeholder="2000"
            className="w-full bg-neutral-50 dark:bg-neutral-900 border border-border dark:border-neutral-800 rounded-xl px-4 py-3 text-sm font-semibold focus:outline-none focus:border-[#FF5A00]"
          />
        </div>

        <div className="space-y-2">
          <label className="text-xs font-bold text-charcoal dark:text-white uppercase tracking-wider">
            Interest Rate (% p.a.)
          </label>
          <input
            type="number"
            step="0.1"
            value={rate}
            onChange={(e) => setRate(e.target.value)}
            placeholder="7.0"
            className="w-full bg-neutral-50 dark:bg-neutral-900 border border-border dark:border-neutral-800 rounded-xl px-4 py-3 text-sm font-semibold focus:outline-none focus:border-[#FF5A00]"
          />
        </div>

        <div className="space-y-2">
          <label className="text-xs font-bold text-charcoal dark:text-white uppercase tracking-wider">
            Tenure (Months)
          </label>
          <input
            type="number"
            value={tenureMonths}
            onChange={(e) => setTenureMonths(e.target.value)}
            placeholder="36"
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
                  Recurring Deposit Maturity
                </span>
                <div className="text-4xl sm:text-5xl font-black text-charcoal dark:text-white tracking-tight">
                  ₹{result.maturity.toLocaleString('en-IN')}
                </div>
                <p className="text-xs text-medium-gray dark:text-neutral-400 mt-2">
                  Total Deposited: ₹{result.totalDeposit.toLocaleString('en-IN')} • Interest Earned: <strong className="text-emerald-500">₹{result.interest.toLocaleString('en-IN')}</strong>
                </p>
              </div>

              <button
                onClick={copyResult}
                className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#FF5A00] hover:bg-[#E65100] text-white text-xs font-bold transition-all shadow-xs shrink-0"
              >
                {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? 'Copied' : 'Copy Maturity'}</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
