'use client'

import React, { useState } from 'react'
import { Landmark, Copy, Check } from 'lucide-react'

export default function FDCalculator() {
  const [deposit, setDeposit] = useState<string>('100000')
  const [rate, setRate] = useState<string>('7.1')
  const [years, setYears] = useState<string>('3')
  const [seniorCitizen, setSeniorCitizen] = useState<boolean>(false)
  const [copied, setCopied] = useState(false)

  const computeFD = () => {
    const P = parseFloat(deposit) || 0
    let r = parseFloat(rate) || 0
    const t = parseFloat(years) || 0

    if (seniorCitizen) {
      r += 0.50
    }

    if (P <= 0 || r <= 0 || t <= 0) return null

    // Indian Bank Quarterly Compounding: A = P * (1 + r/400)^(4*t)
    const maturity = P * Math.pow(1 + (r / 400), 4 * t)
    const totalInterest = maturity - P

    return {
      effectiveRate: r.toFixed(2),
      maturity: Math.round(maturity),
      totalInterest: Math.round(totalInterest),
    }
  }

  const result = computeFD()

  const copyResult = () => {
    if (!result) return
    navigator.clipboard.writeText(`FD Maturity: ₹${result.maturity.toLocaleString('en-IN')} (Interest: ₹${result.totalInterest.toLocaleString('en-IN')} at ${result.effectiveRate}%)`)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="bg-white dark:bg-[#080809] border border-border dark:border-neutral-800 rounded-3xl p-6 sm:p-8 shadow-xl space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="space-y-2">
          <label className="text-xs font-bold text-charcoal dark:text-white uppercase tracking-wider">
            Deposit Amount (₹)
          </label>
          <input
            type="number"
            value={deposit}
            onChange={(e) => setDeposit(e.target.value)}
            placeholder="100000"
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
            placeholder="7.1"
            className="w-full bg-neutral-50 dark:bg-neutral-900 border border-border dark:border-neutral-800 rounded-xl px-4 py-3 text-sm font-semibold focus:outline-none focus:border-[#FF5A00]"
          />
          <div className="flex items-center gap-2 pt-1">
            <input
              type="checkbox"
              id="senior"
              checked={seniorCitizen}
              onChange={(e) => setSeniorCitizen(e.target.checked)}
              className="rounded accent-[#FF5A00]"
            />
            <label htmlFor="senior" className="text-[11px] font-medium text-medium-gray dark:text-neutral-400 cursor-pointer">
              Senior Citizen (+0.50%)
            </label>
          </div>
        </div>

        <div className="space-y-2">
          <label className="text-xs font-bold text-charcoal dark:text-white uppercase tracking-wider">
            Duration (Years)
          </label>
          <input
            type="number"
            value={years}
            onChange={(e) => setYears(e.target.value)}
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
                  Guaranteed Maturity Value
                </span>
                <div className="text-4xl sm:text-5xl font-black text-charcoal dark:text-white tracking-tight">
                  ₹{result.maturity.toLocaleString('en-IN')}
                </div>
                <p className="text-xs text-medium-gray dark:text-neutral-400 mt-2">
                  Total Interest Earned: <strong className="text-emerald-500">₹{result.totalInterest.toLocaleString('en-IN')}</strong> at {result.effectiveRate}% p.a.
                </p>
              </div>

              <button
                onClick={copyResult}
                className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#FF5A00] hover:bg-[#E65100] text-white text-xs font-bold transition-all shadow-xs shrink-0"
              >
                {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? 'Copied' : 'Copy FD Maturity'}</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
