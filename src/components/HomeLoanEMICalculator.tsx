'use client'

import React, { useState } from 'react'
import { Landmark, Copy, Check, ChevronRight, Sparkles } from 'lucide-react'

export default function HomeLoanEMICalculator({ initialAmount }: { initialAmount?: number } = {}) {
  const [amount, setAmount] = useState<string>(initialAmount ? String(initialAmount) : '5000000') // 50 Lakhs default
  const [rate, setRate] = useState<string>('8.5') // 8.5%
  const [tenureYears, setTenureYears] = useState<string>('20')
  const [prepayAnnual, setPrepayAnnual] = useState<string>('50000')
  const [showPrepay, setShowPrepay] = useState<boolean>(false)
  const [copied, setCopied] = useState(false)

  const computeLoan = () => {
    const P = parseFloat(amount) || 0
    const annualRate = parseFloat(rate) || 0
    const years = parseFloat(tenureYears) || 0

    if (P <= 0 || annualRate <= 0 || years <= 0) return null

    const r = annualRate / (12 * 100)
    const n = years * 12

    const emi = (P * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1)
    const totalPayment = emi * n
    const totalInterest = totalPayment - P

    // Savings calculation with prepay
    let savedInterest = 0
    let monthsSaved = 0
    const prepay = parseFloat(prepayAnnual) || 0

    if (prepay > 0 && showPrepay) {
      let balance = P
      let regularTotalInterest = totalInterest
      let newTotalInterest = 0
      let monthCount = 0

      while (balance > 0 && monthCount < n) {
        monthCount++
        const interest = balance * r
        let principal = emi - interest

        // Annual prepayment added every 12 months
        if (monthCount % 12 === 0) {
          principal += prepay
        }

        newTotalInterest += interest
        balance -= principal
      }

      savedInterest = Math.max(0, regularTotalInterest - newTotalInterest)
      monthsSaved = Math.max(0, n - monthCount)
    }

    return {
      emi: Math.round(emi),
      totalInterest: Math.round(totalInterest),
      totalPayment: Math.round(totalPayment),
      principalRatio: Math.round((P / totalPayment) * 100),
      interestRatio: Math.round((totalInterest / totalPayment) * 100),
      savedInterest: Math.round(savedInterest),
      yearsSaved: (monthsSaved / 12).toFixed(1),
    }
  }

  const result = computeLoan()

  const copyResult = () => {
    if (!result) return
    navigator.clipboard.writeText(`Home Loan EMI: ₹${result.emi.toLocaleString('en-IN')} | Total Interest: ₹${result.totalInterest.toLocaleString('en-IN')} | Total: ₹${result.totalPayment.toLocaleString('en-IN')}`)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const setAmountPreset = (lakhs: number) => {
    setAmount((lakhs * 100000).toString())
  }

  return (
    <div className="bg-white dark:bg-[#080809] border border-border dark:border-neutral-800 rounded-3xl p-6 sm:p-8 shadow-xl space-y-6">
      {/* Quick Amount Presets */}
      <div className="space-y-2">
        <label className="text-xs font-bold text-medium-gray uppercase tracking-wider">
          Quick Home Loan Presets (Indian Rupees)
        </label>
        <div className="flex flex-wrap gap-2">
          {[
            { label: '₹25 Lakhs', val: 25 },
            { label: '₹35 Lakhs', val: 35 },
            { label: '₹50 Lakhs', val: 50 },
            { label: '₹75 Lakhs', val: 75 },
            { label: '₹1 Crore', val: 100 },
          ].map((preset) => (
            <button
              key={preset.label}
              onClick={() => setAmountPreset(preset.val)}
              className="px-3 py-1.5 rounded-xl text-xs font-bold bg-neutral-100 dark:bg-neutral-900 border border-border dark:border-neutral-800 hover:border-[#FF5A00] text-charcoal dark:text-white hover:text-[#FF5A00] transition-colors"
            >
              {preset.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {/* Principal */}
        <div className="space-y-2">
          <label className="text-xs font-bold text-charcoal dark:text-white uppercase tracking-wider">
            Loan Amount (₹ / $)
          </label>
          <input
            type="number"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder="5000000"
            className="w-full bg-neutral-50 dark:bg-neutral-900 border border-border dark:border-neutral-800 rounded-xl px-4 py-3 text-sm font-semibold focus:outline-none focus:border-[#FF5A00]"
          />
        </div>

        {/* Rate */}
        <div className="space-y-2">
          <label className="text-xs font-bold text-charcoal dark:text-white uppercase tracking-wider">
            Interest Rate (% p.a.)
          </label>
          <input
            type="number"
            step="0.05"
            value={rate}
            onChange={(e) => setRate(e.target.value)}
            placeholder="8.5"
            className="w-full bg-neutral-50 dark:bg-neutral-900 border border-border dark:border-neutral-800 rounded-xl px-4 py-3 text-sm font-semibold focus:outline-none focus:border-[#FF5A00]"
          />
          <div className="flex gap-2 pt-0.5">
            {['8.4', '8.5', '8.75', '9.0'].map((r) => (
              <button
                key={r}
                onClick={() => setRate(r)}
                className="text-[10px] font-bold px-2 py-0.5 rounded bg-neutral-200 dark:bg-neutral-800 text-charcoal dark:text-white hover:bg-[#FF5A00] hover:text-white"
              >
                {r}%
              </button>
            ))}
          </div>
        </div>

        {/* Tenure */}
        <div className="space-y-2">
          <label className="text-xs font-bold text-charcoal dark:text-white uppercase tracking-wider">
            Tenure (Years)
          </label>
          <input
            type="number"
            value={tenureYears}
            onChange={(e) => setTenureYears(e.target.value)}
            placeholder="20"
            className="w-full bg-neutral-50 dark:bg-neutral-900 border border-border dark:border-neutral-800 rounded-xl px-4 py-3 text-sm font-semibold focus:outline-none focus:border-[#FF5A00]"
          />
          <div className="flex gap-2 pt-0.5">
            {['15', '20', '25', '30'].map((y) => (
              <button
                key={y}
                onClick={() => setTenureYears(y)}
                className="text-[10px] font-bold px-2 py-0.5 rounded bg-neutral-200 dark:bg-neutral-800 text-charcoal dark:text-white hover:bg-[#FF5A00] hover:text-white"
              >
                {y} yrs
              </button>
            ))}
          </div>
        </div>
      </div>

      {result && (
        <div className="space-y-6">
          {/* Main EMI Highlight */}
          <div className="bg-gradient-to-br from-[#FF5A00]/10 via-white dark:via-[#080809] to-transparent border border-[#FF5A00]/30 rounded-2xl p-6 sm:p-8">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#FF5A00] bg-[#FF5A00]/10 px-3 py-1 rounded-full border border-[#FF5A00]/20 mb-2 inline-block">
                  Monthly Home Loan EMI
                </span>
                <div className="text-4xl sm:text-5xl font-black text-charcoal dark:text-white tracking-tight">
                  ₹{result.emi.toLocaleString('en-IN')} <span className="text-xs sm:text-sm font-bold text-medium-gray">/ month</span>
                </div>
                <p className="text-xs text-medium-gray dark:text-neutral-400 mt-2">
                  Total Loan Payment: <strong className="text-charcoal dark:text-white">₹{result.totalPayment.toLocaleString('en-IN')}</strong> • Total Interest: <strong className="text-[#FF5A00]">₹{result.totalInterest.toLocaleString('en-IN')}</strong>
                </p>
              </div>

              <button
                onClick={copyResult}
                className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#FF5A00] hover:bg-[#E65100] text-white text-xs font-bold transition-all shadow-xs shrink-0"
              >
                {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? 'Copied' : 'Copy Loan Details'}</span>
              </button>
            </div>

            {/* Split Progress Bar */}
            <div className="mt-6 space-y-2">
              <div className="h-3 w-full rounded-full bg-neutral-200 dark:bg-neutral-800 flex overflow-hidden">
                <div style={{ width: `${result.principalRatio}%` }} className="bg-[#FF5A00] h-full" />
                <div style={{ width: `${result.interestRatio}%` }} className="bg-amber-400 h-full" />
              </div>
              <div className="flex justify-between text-xs text-medium-gray dark:text-neutral-400 pt-1">
                <span className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-[#FF5A00]" />
                  Principal Loan: {result.principalRatio}% (₹{parseFloat(amount).toLocaleString('en-IN')})
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-amber-400" />
                  Interest Charge: {result.interestRatio}% (₹{result.totalInterest.toLocaleString('en-IN')})
                </span>
              </div>
            </div>
          </div>

          {/* Prepayment Calculator Toggle */}
          <div className="border border-border dark:border-neutral-800 rounded-2xl p-5 space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-[#FF5A00]" />
                <span className="text-xs font-bold text-charcoal dark:text-white uppercase tracking-wider">
                  Test Prepayment Savings
                </span>
              </div>
              <button
                onClick={() => setShowPrepay(!showPrepay)}
                className="text-xs font-bold text-[#FF5A00] hover:underline"
              >
                {showPrepay ? 'Disable' : 'Simulate Prepayment'}
              </button>
            </div>

            {showPrepay && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-border dark:border-neutral-800">
                <div className="space-y-1.5">
                  <label className="text-xs text-medium-gray">Annual Prepayment Amount (₹)</label>
                  <input
                    type="number"
                    value={prepayAnnual}
                    onChange={(e) => setPrepayAnnual(e.target.value)}
                    placeholder="50000"
                    className="w-full bg-neutral-50 dark:bg-neutral-900 border border-border dark:border-neutral-800 rounded-xl px-3 py-2 text-xs font-semibold focus:outline-none focus:border-[#FF5A00]"
                  />
                </div>
                <div className="bg-neutral-50 dark:bg-neutral-900 rounded-xl p-3 text-xs space-y-1">
                  <div className="text-emerald-500 font-bold">
                    Interest Saved: ₹{result.savedInterest.toLocaleString('en-IN')}
                  </div>
                  <div className="text-medium-gray">
                    Tenure Shortened by: <strong className="text-charcoal dark:text-white">{result.yearsSaved} Years</strong>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
