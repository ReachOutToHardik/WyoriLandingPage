'use client'

import React, { useState } from 'react'
import { Landmark, Copy, Check } from 'lucide-react'

export default function PersonalLoanEMICalculator() {
  const [amount, setAmount] = useState<string>('300000') // 3 Lakhs
  const [rate, setRate] = useState<string>('12.5')
  const [tenureYears, setTenureYears] = useState<string>('3')
  const [procFeeRate, setProcFeeRate] = useState<string>('2.0')
  const [copied, setCopied] = useState(false)

  const computePL = () => {
    const P = parseFloat(amount) || 0
    const annualRate = parseFloat(rate) || 0
    const years = parseFloat(tenureYears) || 0
    const feeRate = parseFloat(procFeeRate) || 0

    if (P <= 0 || annualRate <= 0 || years <= 0) return null

    const r = annualRate / (12 * 100)
    const n = years * 12

    const emi = (P * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1)
    const totalInterest = (emi * n) - P
    const procFee = (P * feeRate) / 100
    const gstOnFee = procFee * 0.18
    const netDisbursed = P - (procFee + gstOnFee)

    return {
      emi: Math.round(emi),
      totalInterest: Math.round(totalInterest),
      totalRepayment: Math.round(P + totalInterest),
      procFeeTotal: Math.round(procFee + gstOnFee),
      netDisbursed: Math.round(netDisbursed),
    }
  }

  const result = computePL()

  const copyResult = () => {
    if (!result) return
    navigator.clipboard.writeText(`Personal Loan EMI: ₹${result.emi.toLocaleString('en-IN')} / month | Total Interest: ₹${result.totalInterest.toLocaleString('en-IN')}`)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="bg-white dark:bg-[#080809] border border-border dark:border-neutral-800 rounded-3xl p-6 sm:p-8 shadow-xl space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Loan Amount */}
        <div className="space-y-2">
          <label className="text-xs font-bold text-charcoal dark:text-white uppercase tracking-wider">
            Loan Amount (₹)
          </label>
          <input
            type="number"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder="300000"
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
            step="0.25"
            value={rate}
            onChange={(e) => setRate(e.target.value)}
            placeholder="12.5"
            className="w-full bg-neutral-50 dark:bg-neutral-900 border border-border dark:border-neutral-800 rounded-xl px-4 py-3 text-sm font-semibold focus:outline-none focus:border-[#FF5A00]"
          />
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
            placeholder="3"
            className="w-full bg-neutral-50 dark:bg-neutral-900 border border-border dark:border-neutral-800 rounded-xl px-4 py-3 text-sm font-semibold focus:outline-none focus:border-[#FF5A00]"
          />
        </div>

        {/* Processing Fee */}
        <div className="space-y-2">
          <label className="text-xs font-bold text-charcoal dark:text-white uppercase tracking-wider">
            Processing Fee (%)
          </label>
          <input
            type="number"
            step="0.5"
            value={procFeeRate}
            onChange={(e) => setProcFeeRate(e.target.value)}
            placeholder="2.0"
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
                  Monthly Personal Loan EMI
                </span>
                <div className="text-4xl sm:text-5xl font-black text-charcoal dark:text-white tracking-tight">
                  ₹{result.emi.toLocaleString('en-IN')} <span className="text-xs sm:text-sm font-bold text-medium-gray">/ month</span>
                </div>
                <p className="text-xs text-medium-gray dark:text-neutral-400 mt-2">
                  Total Repayment: ₹{result.totalRepayment.toLocaleString('en-IN')} • Total Interest: <strong className="text-[#FF5A00]">₹{result.totalInterest.toLocaleString('en-IN')}</strong>
                </p>
              </div>

              <button
                onClick={copyResult}
                className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#FF5A00] hover:bg-[#E65100] text-white text-xs font-bold transition-all shadow-xs shrink-0"
              >
                {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? 'Copied' : 'Copy Quote'}</span>
              </button>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="bg-neutral-50 dark:bg-neutral-900/60 border border-border dark:border-neutral-800 rounded-xl p-3.5 text-center">
              <div className="text-xs text-medium-gray">Sanctioned Loan</div>
              <div className="text-base font-bold text-charcoal dark:text-white mt-0.5">₹{parseFloat(amount).toLocaleString('en-IN')}</div>
            </div>
            <div className="bg-neutral-50 dark:bg-neutral-900/60 border border-border dark:border-neutral-800 rounded-xl p-3.5 text-center">
              <div className="text-xs text-medium-gray">Processing Fee + GST</div>
              <div className="text-base font-bold text-amber-500 mt-0.5">₹{result.procFeeTotal.toLocaleString('en-IN')}</div>
            </div>
            <div className="bg-neutral-50 dark:bg-neutral-900/60 border border-border dark:border-neutral-800 rounded-xl p-3.5 text-center">
              <div className="text-xs text-medium-gray">Net In-Hand Disbursed</div>
              <div className="text-base font-bold text-emerald-500 mt-0.5">₹{result.netDisbursed.toLocaleString('en-IN')}</div>
            </div>
            <div className="bg-neutral-50 dark:bg-neutral-900/60 border border-border dark:border-neutral-800 rounded-xl p-3.5 text-center">
              <div className="text-xs text-medium-gray">Total Interest Cost</div>
              <div className="text-base font-bold text-[#FF5A00] mt-0.5">₹{result.totalInterest.toLocaleString('en-IN')}</div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
