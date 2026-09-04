'use client'

import React, { useState } from 'react'
import { Receipt, Copy, Check } from 'lucide-react'

export default function GSTCalculator() {
  const [mode, setMode] = useState<'exclusive' | 'inclusive'>('exclusive')
  const [amount, setAmount] = useState<string>('1000')
  const [gstRate, setGstRate] = useState<string>('18')
  const [copied, setCopied] = useState(false)

  const computeGST = () => {
    const amt = parseFloat(amount) || 0
    const rate = parseFloat(gstRate) || 0

    if (amt <= 0 || rate < 0) return null

    let netAmount = 0
    let gstAmount = 0
    let grossAmount = 0

    if (mode === 'exclusive') {
      // Adding GST
      netAmount = amt
      gstAmount = (amt * rate) / 100
      grossAmount = netAmount + gstAmount
    } else {
      // Removing GST (Inclusive price)
      grossAmount = amt
      netAmount = grossAmount / (1 + rate / 100)
      gstAmount = grossAmount - netAmount
    }

    const cgst = gstAmount / 2
    const sgst = gstAmount / 2

    return {
      netAmount: parseFloat(netAmount.toFixed(2)),
      gstAmount: parseFloat(gstAmount.toFixed(2)),
      grossAmount: parseFloat(grossAmount.toFixed(2)),
      cgst: parseFloat(cgst.toFixed(2)),
      sgst: parseFloat(sgst.toFixed(2)),
    }
  }

  const result = computeGST()

  const copyResult = () => {
    if (!result) return
    navigator.clipboard.writeText(`Net: $${result.netAmount} | GST (${gstRate}%): $${result.gstAmount} | Total: $${result.grossAmount}`)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="bg-white dark:bg-[#080809] border border-border dark:border-neutral-800 rounded-3xl p-6 sm:p-8 shadow-xl space-y-6">
      {/* Mode Selector */}
      <div className="flex gap-2 p-1.5 bg-neutral-100 dark:bg-neutral-900 rounded-2xl">
        <button
          onClick={() => setMode('exclusive')}
          className={`flex-1 py-2.5 rounded-xl text-xs font-bold transition-all ${
            mode === 'exclusive' ? 'bg-[#FF5A00] text-white shadow-xs' : 'text-medium-gray hover:text-charcoal dark:hover:text-white'
          }`}
        >
          Add GST (Exclusive Price)
        </button>
        <button
          onClick={() => setMode('inclusive')}
          className={`flex-1 py-2.5 rounded-xl text-xs font-bold transition-all ${
            mode === 'inclusive' ? 'bg-[#FF5A00] text-white shadow-xs' : 'text-medium-gray hover:text-charcoal dark:hover:text-white'
          }`}
        >
          Remove GST (Inclusive Price)
        </button>
      </div>

      {/* Inputs */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-2">
          <label className="text-xs font-bold text-charcoal dark:text-white uppercase tracking-wider">
            {mode === 'exclusive' ? 'Net Base Amount' : 'Total Gross Amount (MRP)'}
          </label>
          <input
            type="number"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder="1000"
            className="w-full bg-neutral-50 dark:bg-neutral-900 border border-border dark:border-neutral-800 rounded-xl px-4 py-3 text-sm font-semibold focus:outline-none focus:border-[#FF5A00]"
          />
        </div>

        <div className="space-y-2">
          <label className="text-xs font-bold text-charcoal dark:text-white uppercase tracking-wider">
            GST Tax Slab (%)
          </label>
          <div className="relative">
            <input
              type="number"
              value={gstRate}
              onChange={(e) => setGstRate(e.target.value)}
              placeholder="18"
              className="w-full bg-neutral-50 dark:bg-neutral-900 border border-border dark:border-neutral-800 rounded-xl px-4 py-3 text-sm font-semibold focus:outline-none focus:border-[#FF5A00]"
            />
            <span className="absolute right-3.5 top-3 text-xs font-bold text-medium-gray">%</span>
          </div>
          {/* Slabs Quick Pick */}
          <div className="flex gap-2 pt-1">
            {['0', '5', '12', '18', '28'].map((r) => (
              <button
                key={r}
                onClick={() => setGstRate(r)}
                className="text-[10px] font-bold px-2.5 py-0.5 rounded-md bg-neutral-200 dark:bg-neutral-800 text-charcoal dark:text-white hover:bg-[#FF5A00] hover:text-white transition-colors"
              >
                {r}%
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
                  {mode === 'exclusive' ? 'Gross Invoice Total' : 'Net Base Price'}
                </span>
                <div className="text-4xl sm:text-5xl font-black text-charcoal dark:text-white tracking-tight">
                  ${(mode === 'exclusive' ? result.grossAmount : result.netAmount).toLocaleString(undefined, { minimumFractionDigits: 2 })}
                </div>
                <p className="text-xs text-medium-gray dark:text-neutral-400 mt-1">
                  GST Component ({gstRate}%): <strong className="text-[#FF5A00]">${result.gstAmount.toLocaleString(undefined, { minimumFractionDigits: 2 })}</strong>
                </p>
              </div>

              <button
                onClick={copyResult}
                className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#FF5A00] hover:bg-[#E65100] text-white text-xs font-bold transition-all shadow-xs shrink-0"
              >
                {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? 'Copied' : 'Copy Invoice Summary'}</span>
              </button>
            </div>
          </div>

          {/* Tax Slices */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="bg-neutral-50 dark:bg-neutral-900/60 border border-border dark:border-neutral-800 rounded-xl p-3.5 text-center">
              <div className="text-xs text-medium-gray">Net Base</div>
              <div className="text-base font-bold text-charcoal dark:text-white mt-0.5">${result.netAmount.toLocaleString(undefined, { minimumFractionDigits: 2 })}</div>
            </div>
            <div className="bg-neutral-50 dark:bg-neutral-900/60 border border-border dark:border-neutral-800 rounded-xl p-3.5 text-center">
              <div className="text-xs text-medium-gray">CGST ({(parseFloat(gstRate) / 2 || 0)}%)</div>
              <div className="text-base font-bold text-[#FF5A00] mt-0.5">${result.cgst.toLocaleString(undefined, { minimumFractionDigits: 2 })}</div>
            </div>
            <div className="bg-neutral-50 dark:bg-neutral-900/60 border border-border dark:border-neutral-800 rounded-xl p-3.5 text-center">
              <div className="text-xs text-medium-gray">SGST ({(parseFloat(gstRate) / 2 || 0)}%)</div>
              <div className="text-base font-bold text-[#FF5A00] mt-0.5">${result.sgst.toLocaleString(undefined, { minimumFractionDigits: 2 })}</div>
            </div>
            <div className="bg-neutral-50 dark:bg-neutral-900/60 border border-border dark:border-neutral-800 rounded-xl p-3.5 text-center">
              <div className="text-xs text-medium-gray">Gross Total</div>
              <div className="text-base font-bold text-charcoal dark:text-white mt-0.5">${result.grossAmount.toLocaleString(undefined, { minimumFractionDigits: 2 })}</div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
