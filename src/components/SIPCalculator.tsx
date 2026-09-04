'use client'

import React, { useState } from 'react'
import { Coins, Copy, Check, TrendingUp } from 'lucide-react'

export default function SIPCalculator() {
  const [monthlyInvest, setMonthlyInvest] = useState<string>('5000')
  const [expectedRate, setExpectedRate] = useState<string>('12')
  const [years, setYears] = useState<string>('15')
  const [copied, setCopied] = useState(false)

  const computeSIP = () => {
    const P = parseFloat(monthlyInvest) || 0
    const r = parseFloat(expectedRate) || 0
    const t = parseFloat(years) || 0

    if (P <= 0 || r <= 0 || t <= 0) return null

    const i = r / (12 * 100)
    const n = t * 12

    // M = P * [ (1 + i)^n - 1 ] * (1 + i) / i
    const maturity = P * ((Math.pow(1 + i, n) - 1) / i) * (1 + i)
    const totalInvested = P * n
    const wealthGain = maturity - totalInvested

    const investedPercent = Math.round((totalInvested / maturity) * 100)
    const gainPercent = Math.round((wealthGain / maturity) * 100)

    return {
      totalInvested: Math.round(totalInvested),
      wealthGain: Math.round(wealthGain),
      maturity: Math.round(maturity),
      investedPercent,
      gainPercent,
    }
  }

  const result = computeSIP()

  const copyResult = () => {
    if (!result) return
    navigator.clipboard.writeText(`SIP Maturity: ₹${result.maturity.toLocaleString('en-IN')} (Invested: ₹${result.totalInvested.toLocaleString('en-IN')}, Gain: ₹${result.wealthGain.toLocaleString('en-IN')})`)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="bg-white dark:bg-[#080809] border border-border dark:border-neutral-800 rounded-3xl p-6 sm:p-8 shadow-xl space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {/* Monthly SIP */}
        <div className="space-y-2">
          <label className="text-xs font-bold text-charcoal dark:text-white uppercase tracking-wider">
            Monthly Investment (₹)
          </label>
          <input
            type="number"
            value={monthlyInvest}
            onChange={(e) => setMonthlyInvest(e.target.value)}
            placeholder="5000"
            className="w-full bg-neutral-50 dark:bg-neutral-900 border border-border dark:border-neutral-800 rounded-xl px-4 py-3 text-sm font-semibold focus:outline-none focus:border-[#FF5A00]"
          />
          <div className="flex gap-2 pt-0.5">
            {['1000', '2500', '5000', '10000', '25000'].map((amt) => (
              <button
                key={amt}
                onClick={() => setMonthlyInvest(amt)}
                className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-neutral-200 dark:bg-neutral-800 text-charcoal dark:text-white hover:bg-[#FF5A00] hover:text-white"
              >
                ₹{parseInt(amt) >= 1000 ? `${parseInt(amt)/1000}k` : amt}
              </button>
            ))}
          </div>
        </div>

        {/* Expected Return */}
        <div className="space-y-2">
          <label className="text-xs font-bold text-charcoal dark:text-white uppercase tracking-wider">
            Expected Return (% p.a.)
          </label>
          <input
            type="number"
            step="0.5"
            value={expectedRate}
            onChange={(e) => setExpectedRate(e.target.value)}
            placeholder="12"
            className="w-full bg-neutral-50 dark:bg-neutral-900 border border-border dark:border-neutral-800 rounded-xl px-4 py-3 text-sm font-semibold focus:outline-none focus:border-[#FF5A00]"
          />
          <div className="flex gap-2 pt-0.5">
            {['10', '12', '14', '15'].map((r) => (
              <button
                key={r}
                onClick={() => setExpectedRate(r)}
                className="text-[10px] font-bold px-2 py-0.5 rounded bg-neutral-200 dark:bg-neutral-800 text-charcoal dark:text-white hover:bg-[#FF5A00] hover:text-white"
              >
                {r}%
              </button>
            ))}
          </div>
        </div>

        {/* Duration */}
        <div className="space-y-2">
          <label className="text-xs font-bold text-charcoal dark:text-white uppercase tracking-wider">
            Time Period (Years)
          </label>
          <input
            type="number"
            value={years}
            onChange={(e) => setYears(e.target.value)}
            placeholder="15"
            className="w-full bg-neutral-50 dark:bg-neutral-900 border border-border dark:border-neutral-800 rounded-xl px-4 py-3 text-sm font-semibold focus:outline-none focus:border-[#FF5A00]"
          />
          <div className="flex gap-2 pt-0.5">
            {['5', '10', '15', '20', '25'].map((y) => (
              <button
                key={y}
                onClick={() => setYears(y)}
                className="text-[10px] font-bold px-2 py-0.5 rounded bg-neutral-200 dark:bg-neutral-800 text-charcoal dark:text-white hover:bg-[#FF5A00] hover:text-white"
              >
                {y}y
              </button>
            ))}
          </div>
        </div>
      </div>

      {result && (
        <div className="space-y-6">
          <div className="bg-gradient-to-br from-[#FF5A00]/10 via-white dark:via-[#080809] to-transparent border border-[#FF5A00]/30 rounded-2xl p-6 sm:p-8">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#FF5A00] bg-[#FF5A00]/10 px-3 py-1 rounded-full border border-[#FF5A00]/20 mb-2 inline-block">
                  Estimated Corpus Value
                </span>
                <div className="text-4xl sm:text-5xl font-black text-charcoal dark:text-white tracking-tight">
                  ₹{result.maturity.toLocaleString('en-IN')}
                </div>
                <p className="text-xs text-medium-gray dark:text-neutral-400 mt-2">
                  Total Invested: ₹{result.totalInvested.toLocaleString('en-IN')} • Wealth Gained: <strong className="text-emerald-500">₹{result.wealthGain.toLocaleString('en-IN')}</strong>
                </p>
              </div>

              <button
                onClick={copyResult}
                className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#FF5A00] hover:bg-[#E65100] text-white text-xs font-bold transition-all shadow-xs shrink-0"
              >
                {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? 'Copied' : 'Copy Portfolio'}</span>
              </button>
            </div>

            {/* Split Progress Bar */}
            <div className="mt-6 space-y-2">
              <div className="h-3 w-full rounded-full bg-neutral-200 dark:bg-neutral-800 flex overflow-hidden">
                <div style={{ width: `${result.investedPercent}%` }} className="bg-[#FF5A00] h-full" />
                <div style={{ width: `${result.gainPercent}%` }} className="bg-emerald-500 h-full" />
              </div>
              <div className="flex justify-between text-xs text-medium-gray dark:text-neutral-400 pt-1">
                <span className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-[#FF5A00]" />
                  Invested: {result.investedPercent}% (₹{result.totalInvested.toLocaleString('en-IN')})
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-emerald-500" />
                  Gains: {result.gainPercent}% (₹{result.wealthGain.toLocaleString('en-IN')})
                </span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
