'use client'

import React, { useState } from 'react'
import { Percent, Copy, Check } from 'lucide-react'

export default function SimpleInterestCalculator() {
  const [principal, setPrincipal] = useState<string>('50000')
  const [rate, setRate] = useState<string>('7.5')
  const [timeYears, setTimeYears] = useState<string>('3')
  const [copied, setCopied] = useState(false)

  const computeSI = () => {
    const P = parseFloat(principal) || 0
    const R = parseFloat(rate) || 0
    const T = parseFloat(timeYears) || 0

    if (P <= 0 || R < 0 || T <= 0) return null

    const si = (P * R * T) / 100
    const total = P + si

    return {
      simpleInterest: Math.round(si),
      totalAmount: Math.round(total),
    }
  }

  const result = computeSI()

  const copyResult = () => {
    if (!result) return
    navigator.clipboard.writeText(`Simple Interest: ₹${result.simpleInterest.toLocaleString()} | Total: ₹${result.totalAmount.toLocaleString()}`)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="bg-white dark:bg-[#080809] border border-border dark:border-neutral-800 rounded-3xl p-6 sm:p-8 shadow-xl space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="space-y-2">
          <label className="text-xs font-bold text-charcoal dark:text-white uppercase tracking-wider">
            Principal Amount ($ / ₹)
          </label>
          <input
            type="number"
            value={principal}
            onChange={(e) => setPrincipal(e.target.value)}
            placeholder="50000"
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
            placeholder="7.5"
            className="w-full bg-neutral-50 dark:bg-neutral-900 border border-border dark:border-neutral-800 rounded-xl px-4 py-3 text-sm font-semibold focus:outline-none focus:border-[#FF5A00]"
          />
        </div>

        <div className="space-y-2">
          <label className="text-xs font-bold text-charcoal dark:text-white uppercase tracking-wider">
            Time Period (Years)
          </label>
          <input
            type="number"
            value={timeYears}
            onChange={(e) => setTimeYears(e.target.value)}
            placeholder="3"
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
                  Total Maturity Amount
                </span>
                <div className="text-4xl sm:text-5xl font-black text-charcoal dark:text-white tracking-tight">
                  ${result.totalAmount.toLocaleString()}
                </div>
                <p className="text-xs text-medium-gray dark:text-neutral-400 mt-2">
                  Simple Interest Earned: <strong className="text-emerald-500">${result.simpleInterest.toLocaleString()}</strong>
                </p>
              </div>

              <button
                onClick={copyResult}
                className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#FF5A00] hover:bg-[#E65100] text-white text-xs font-bold transition-all shadow-xs shrink-0"
              >
                {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? 'Copied' : 'Copy Interest'}</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
