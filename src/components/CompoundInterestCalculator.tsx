'use client'

import React, { useState } from 'react'
import { Sparkles, Copy, Check } from 'lucide-react'

export default function CompoundInterestCalculator() {
  const [principal, setPrincipal] = useState<string>('50000')
  const [rate, setRate] = useState<string>('8.5')
  const [years, setYears] = useState<string>('5')
  const [frequency, setFrequency] = useState<string>('12') // Monthly
  const [copied, setCopied] = useState(false)

  const computeCI = () => {
    const P = parseFloat(principal) || 0
    const r = parseFloat(rate) || 0
    const t = parseFloat(years) || 0
    const n = parseFloat(frequency) || 12

    if (P <= 0 || r <= 0 || t <= 0) return null

    // A = P * (1 + (r/100)/n)^(n*t)
    const futureVal = P * Math.pow(1 + ((r / 100) / n), n * t)
    const totalInterest = futureVal - P

    return {
      futureValue: Math.round(futureVal),
      totalInterest: Math.round(totalInterest),
      gainPercent: Math.round((totalInterest / P) * 100),
    }
  }

  const result = computeCI()

  const copyResult = () => {
    if (!result) return
    navigator.clipboard.writeText(`Future Balance: $${result.futureValue.toLocaleString()} (Compound Interest: $${result.totalInterest.toLocaleString()} / +${result.gainPercent}%)`)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="bg-white dark:bg-[#080809] border border-border dark:border-neutral-800 rounded-3xl p-6 sm:p-8 shadow-xl space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="space-y-2">
          <label className="text-xs font-bold text-charcoal dark:text-white uppercase tracking-wider">
            Principal Deposit ($ / ₹)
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
            Annual Rate (%)
          </label>
          <input
            type="number"
            step="0.1"
            value={rate}
            onChange={(e) => setRate(e.target.value)}
            placeholder="8.5"
            className="w-full bg-neutral-50 dark:bg-neutral-900 border border-border dark:border-neutral-800 rounded-xl px-4 py-3 text-sm font-semibold focus:outline-none focus:border-[#FF5A00]"
          />
        </div>

        <div className="space-y-2">
          <label className="text-xs font-bold text-charcoal dark:text-white uppercase tracking-wider">
            Compounding Interval
          </label>
          <select
            value={frequency}
            onChange={(e) => setFrequency(e.target.value)}
            className="w-full bg-neutral-50 dark:bg-neutral-900 border border-border dark:border-neutral-800 rounded-xl px-3 py-3 text-sm font-semibold focus:outline-none focus:border-[#FF5A00]"
          >
            <option value="365">Daily (365 times/yr)</option>
            <option value="12">Monthly (12 times/yr)</option>
            <option value="4">Quarterly (4 times/yr)</option>
            <option value="2">Semi-Annually (2 times/yr)</option>
            <option value="1">Annually (1 time/yr)</option>
          </select>
        </div>

        <div className="space-y-2">
          <label className="text-xs font-bold text-charcoal dark:text-white uppercase tracking-wider">
            Time (Years)
          </label>
          <input
            type="number"
            value={years}
            onChange={(e) => setYears(e.target.value)}
            placeholder="5"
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
                  Future Compounded Balance
                </span>
                <div className="text-4xl sm:text-5xl font-black text-charcoal dark:text-white tracking-tight">
                  ${result.futureValue.toLocaleString()}
                </div>
                <p className="text-xs text-medium-gray dark:text-neutral-400 mt-2">
                  Total Compound Interest: <strong className="text-emerald-500">+${result.totalInterest.toLocaleString()}</strong> (+{result.gainPercent}% return on principal)
                </p>
              </div>

              <button
                onClick={copyResult}
                className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#FF5A00] hover:bg-[#E65100] text-white text-xs font-bold transition-all shadow-xs shrink-0"
              >
                {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? 'Copied' : 'Copy Balance'}</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
