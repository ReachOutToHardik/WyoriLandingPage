'use client'

import React, { useState } from 'react'
import { ShieldCheck, Copy, Check } from 'lucide-react'

export default function PPFCalculator() {
  const [annualDeposit, setAnnualDeposit] = useState<string>('150000')
  const [rate, setRate] = useState<string>('7.1')
  const [tenureYears, setTenureYears] = useState<string>('15')
  const [copied, setCopied] = useState(false)

  const computePPF = () => {
    const P = parseFloat(annualDeposit) || 0
    const r = parseFloat(rate) || 7.1
    const yrs = parseFloat(tenureYears) || 15

    if (P <= 0 || r <= 0 || yrs <= 0) return null

    let balance = 0
    let totalDeposited = 0

    for (let y = 1; y <= yrs; y++) {
      balance += P
      totalDeposited += P
      const interestYear = balance * (r / 100)
      balance += interestYear
    }

    const totalInterest = balance - totalDeposited

    return {
      totalDeposited: Math.round(totalDeposited),
      totalInterest: Math.round(totalInterest),
      maturity: Math.round(balance),
    }
  }

  const result = computePPF()

  const copyResult = () => {
    if (!result) return
    navigator.clipboard.writeText(`PPF 15-Year Maturity: ₹${result.maturity.toLocaleString('en-IN')} (Tax-Free Interest: ₹${result.totalInterest.toLocaleString('en-IN')})`)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="bg-white dark:bg-[#080809] border border-border dark:border-neutral-800 rounded-3xl p-6 sm:p-8 shadow-xl space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="space-y-2">
          <label className="text-xs font-bold text-charcoal dark:text-white uppercase tracking-wider">
            Yearly Deposit (Max ₹1.5L)
          </label>
          <input
            type="number"
            value={annualDeposit}
            onChange={(e) => setAnnualDeposit(e.target.value)}
            placeholder="150000"
            className="w-full bg-neutral-50 dark:bg-neutral-900 border border-border dark:border-neutral-800 rounded-xl px-4 py-3 text-sm font-semibold focus:outline-none focus:border-[#FF5A00]"
          />
        </div>

        <div className="space-y-2">
          <label className="text-xs font-bold text-charcoal dark:text-white uppercase tracking-wider">
            Govt Interest Rate (% p.a.)
          </label>
          <input
            type="number"
            step="0.1"
            value={rate}
            onChange={(e) => setRate(e.target.value)}
            placeholder="7.1"
            className="w-full bg-neutral-50 dark:bg-neutral-900 border border-border dark:border-neutral-800 rounded-xl px-4 py-3 text-sm font-semibold focus:outline-none focus:border-[#FF5A00]"
          />
        </div>

        <div className="space-y-2">
          <label className="text-xs font-bold text-charcoal dark:text-white uppercase tracking-wider">
            Tenure (Years)
          </label>
          <input
            type="number"
            value={tenureYears}
            onChange={(e) => setTenureYears(e.target.value)}
            placeholder="15"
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
                  100% Tax-Free (EEE) Maturity Corpus
                </span>
                <div className="text-4xl sm:text-5xl font-black text-charcoal dark:text-white tracking-tight">
                  ₹{result.maturity.toLocaleString('en-IN')}
                </div>
                <p className="text-xs text-medium-gray dark:text-neutral-400 mt-2">
                  Total Deposited: ₹{result.totalDeposited.toLocaleString('en-IN')} • Tax-Free Interest: <strong className="text-emerald-500">₹{result.totalInterest.toLocaleString('en-IN')}</strong>
                </p>
              </div>

              <button
                onClick={copyResult}
                className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#FF5A00] hover:bg-[#E65100] text-white text-xs font-bold transition-all shadow-xs shrink-0"
              >
                {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? 'Copied' : 'Copy PPF Corpus'}</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
