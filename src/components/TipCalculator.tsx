'use client'

import React, { useState } from 'react'
import { Coins, Copy, Check, Users } from 'lucide-react'

export default function TipCalculator() {
  const [bill, setBill] = useState<string>('85')
  const [tipRate, setTipRate] = useState<string>('18')
  const [people, setPeople] = useState<string>('2')
  const [roundUp, setRoundUp] = useState<boolean>(false)
  const [copied, setCopied] = useState(false)

  const computeTip = () => {
    const b = parseFloat(bill) || 0
    const r = parseFloat(tipRate) || 0
    const p = Math.max(1, parseInt(people) || 1)

    if (b <= 0) return null

    const rawTip = (b * r) / 100
    let total = b + rawTip
    let effectiveTip = rawTip

    if (roundUp) {
      const roundedTotal = Math.ceil(total)
      effectiveTip = roundedTotal - b
      total = roundedTotal
    }

    const perPersonBill = b / p
    const perPersonTip = effectiveTip / p
    const perPersonTotal = total / p

    return {
      tipAmount: parseFloat(effectiveTip.toFixed(2)),
      totalBill: parseFloat(total.toFixed(2)),
      perPersonBill: parseFloat(perPersonBill.toFixed(2)),
      perPersonTip: parseFloat(perPersonTip.toFixed(2)),
      perPersonTotal: parseFloat(perPersonTotal.toFixed(2)),
    }
  }

  const result = computeTip()

  const copyResult = () => {
    if (!result) return
    navigator.clipboard.writeText(`Tip: $${result.tipAmount} | Total: $${result.totalBill} | Split (${people} people): $${result.perPersonTotal} each`)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="bg-white dark:bg-[#080809] border border-border dark:border-neutral-800 rounded-3xl p-6 sm:p-8 shadow-xl space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {/* Bill */}
        <div className="space-y-2">
          <label className="text-xs font-bold text-charcoal dark:text-white uppercase tracking-wider">
            Bill Subtotal ($)
          </label>
          <input
            type="number"
            value={bill}
            onChange={(e) => setBill(e.target.value)}
            placeholder="85"
            className="w-full bg-neutral-50 dark:bg-neutral-900 border border-border dark:border-neutral-800 rounded-xl px-4 py-3 text-sm font-semibold focus:outline-none focus:border-[#FF5A00]"
          />
        </div>

        {/* Tip % */}
        <div className="space-y-2">
          <label className="text-xs font-bold text-charcoal dark:text-white uppercase tracking-wider">
            Tip Percentage (%)
          </label>
          <div className="relative">
            <input
              type="number"
              value={tipRate}
              onChange={(e) => setTipRate(e.target.value)}
              placeholder="18"
              className="w-full bg-neutral-50 dark:bg-neutral-900 border border-border dark:border-neutral-800 rounded-xl px-4 py-3 text-sm font-semibold focus:outline-none focus:border-[#FF5A00]"
            />
            <span className="absolute right-3.5 top-3 text-xs font-bold text-medium-gray">%</span>
          </div>
          {/* Quick presets */}
          <div className="flex gap-1.5 pt-1">
            {['10', '15', '18', '20', '25'].map((r) => (
              <button
                key={r}
                onClick={() => setTipRate(r)}
                className={`text-[10px] font-bold px-2 py-0.5 rounded-md transition-colors ${
                  tipRate === r
                    ? 'bg-[#FF5A00] text-white'
                    : 'bg-neutral-200 dark:bg-neutral-800 text-charcoal dark:text-white hover:bg-[#FF5A00] hover:text-white'
                }`}
              >
                {r}%
              </button>
            ))}
          </div>
        </div>

        {/* People */}
        <div className="space-y-2">
          <label className="text-xs font-bold text-charcoal dark:text-white uppercase tracking-wider flex items-center gap-1">
            <Users className="w-3 h-3 text-[#FF5A00]" />
            <span>Split (Guests)</span>
          </label>
          <input
            type="number"
            min="1"
            value={people}
            onChange={(e) => setPeople(e.target.value)}
            placeholder="2"
            className="w-full bg-neutral-50 dark:bg-neutral-900 border border-border dark:border-neutral-800 rounded-xl px-4 py-3 text-sm font-semibold focus:outline-none focus:border-[#FF5A00]"
          />
          <div className="flex items-center gap-2 pt-1">
            <input
              type="checkbox"
              id="roundUp"
              checked={roundUp}
              onChange={(e) => setRoundUp(e.target.checked)}
              className="rounded accent-[#FF5A00]"
            />
            <label htmlFor="roundUp" className="text-[11px] font-medium text-medium-gray dark:text-neutral-400 cursor-pointer">
              Round up total ($)
            </label>
          </div>
        </div>
      </div>

      {result && (
        <div className="space-y-6">
          {/* Total & Per Person Banner */}
          <div className="bg-gradient-to-br from-[#FF5A00]/10 via-white dark:via-[#080809] to-transparent border border-[#FF5A00]/30 rounded-2xl p-6 sm:p-8">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#FF5A00] bg-[#FF5A00]/10 px-3 py-1 rounded-full border border-[#FF5A00]/20 mb-2 inline-block">
                  Per Person Share ({people} Guests)
                </span>
                <div className="text-4xl sm:text-5xl font-black text-charcoal dark:text-white tracking-tight">
                  ${result.perPersonTotal.toFixed(2)} <span className="text-xs sm:text-sm font-bold text-medium-gray">/ each</span>
                </div>
                <p className="text-xs text-medium-gray dark:text-neutral-400 mt-1">
                  Total Bill with Tip: <strong className="text-charcoal dark:text-white">${result.totalBill.toFixed(2)}</strong> (Tip: ${result.tipAmount.toFixed(2)})
                </p>
              </div>

              <button
                onClick={copyResult}
                className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#FF5A00] hover:bg-[#E65100] text-white text-xs font-bold transition-all shadow-xs shrink-0"
              >
                {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? 'Copied' : 'Copy Breakdown'}</span>
              </button>
            </div>
          </div>

          {/* Breakdown cards */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="bg-neutral-50 dark:bg-neutral-900/60 border border-border dark:border-neutral-800 rounded-xl p-3.5 text-center">
              <div className="text-xs text-medium-gray">Subtotal</div>
              <div className="text-base font-bold text-charcoal dark:text-white mt-0.5">${parseFloat(bill).toFixed(2)}</div>
            </div>
            <div className="bg-neutral-50 dark:bg-neutral-900/60 border border-border dark:border-neutral-800 rounded-xl p-3.5 text-center">
              <div className="text-xs text-medium-gray">Tip ({tipRate}%)</div>
              <div className="text-base font-bold text-[#FF5A00] mt-0.5">${result.tipAmount.toFixed(2)}</div>
            </div>
            <div className="bg-neutral-50 dark:bg-neutral-900/60 border border-border dark:border-neutral-800 rounded-xl p-3.5 text-center">
              <div className="text-xs text-medium-gray">Per Person Tip</div>
              <div className="text-base font-bold text-[#FF5A00] mt-0.5">${result.perPersonTip.toFixed(2)}</div>
            </div>
            <div className="bg-neutral-50 dark:bg-neutral-900/60 border border-border dark:border-neutral-800 rounded-xl p-3.5 text-center">
              <div className="text-xs text-medium-gray">Grand Total</div>
              <div className="text-base font-bold text-charcoal dark:text-white mt-0.5">${result.totalBill.toFixed(2)}</div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
