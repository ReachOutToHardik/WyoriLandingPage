'use client'

import React, { useState } from 'react'
import { Landmark, Copy, Check, ChevronRight } from 'lucide-react'

export default function EMICalculator() {
  const [amount, setAmount] = useState<string>('500000')
  const [rate, setRate] = useState<string>('8.5')
  const [tenureYears, setTenureYears] = useState<string>('5')
  const [showSchedule, setShowSchedule] = useState<boolean>(false)
  const [copied, setCopied] = useState(false)

  const computeEMI = () => {
    const P = parseFloat(amount) || 0
    const annualRate = parseFloat(rate) || 0
    const years = parseFloat(tenureYears) || 0

    if (P <= 0 || annualRate <= 0 || years <= 0) return null

    const r = annualRate / (12 * 100)
    const n = years * 12

    const emi = (P * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1)
    const totalPayment = emi * n
    const totalInterest = totalPayment - P

    // Yearly schedule
    const schedule: Array<{ year: number; principalPaid: number; interestPaid: number; balance: number }> = []
    let balance = P

    for (let y = 1; y <= Math.ceil(years); y++) {
      let yearlyInterest = 0
      let yearlyPrincipal = 0

      for (let m = 1; m <= 12; m++) {
        if (balance <= 0) break
        const interestMonth = balance * r
        const principalMonth = emi - interestMonth
        yearlyInterest += interestMonth
        yearlyPrincipal += principalMonth
        balance = Math.max(0, balance - principalMonth)
      }

      schedule.push({
        year: y,
        principalPaid: Math.round(yearlyPrincipal),
        interestPaid: Math.round(yearlyInterest),
        balance: Math.round(balance),
      })
    }

    return {
      emi: Math.round(emi),
      totalInterest: Math.round(totalInterest),
      totalPayment: Math.round(totalPayment),
      principalRatio: Math.round((P / totalPayment) * 100),
      interestRatio: Math.round((totalInterest / totalPayment) * 100),
      schedule,
    }
  }

  const result = computeEMI()

  const copyResult = () => {
    if (!result) return
    navigator.clipboard.writeText(`Monthly EMI: $${result.emi.toLocaleString()} | Total Interest: $${result.totalInterest.toLocaleString()}`)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="bg-white dark:bg-[#080809] border border-border dark:border-neutral-800 rounded-3xl p-6 sm:p-8 shadow-xl space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {/* Loan Amount */}
        <div className="space-y-2">
          <label className="text-xs font-bold text-charcoal dark:text-white uppercase tracking-wider">
            Loan Amount
          </label>
          <input
            type="number"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder="500000"
            className="w-full bg-neutral-50 dark:bg-neutral-900 border border-border dark:border-neutral-800 rounded-xl px-4 py-3 text-sm font-semibold focus:outline-none focus:border-[#FF5A00]"
          />
        </div>

        {/* Interest Rate */}
        <div className="space-y-2">
          <label className="text-xs font-bold text-charcoal dark:text-white uppercase tracking-wider">
            Interest Rate (% p.a.)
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

        {/* Tenure */}
        <div className="space-y-2">
          <label className="text-xs font-bold text-charcoal dark:text-white uppercase tracking-wider">
            Tenure (Years)
          </label>
          <input
            type="number"
            value={tenureYears}
            onChange={(e) => setTenureYears(e.target.value)}
            placeholder="5"
            className="w-full bg-neutral-50 dark:bg-neutral-900 border border-border dark:border-neutral-800 rounded-xl px-4 py-3 text-sm font-semibold focus:outline-none focus:border-[#FF5A00]"
          />
        </div>
      </div>

      {result && (
        <div className="space-y-6">
          {/* Main EMI Highlight */}
          <div className="bg-gradient-to-br from-[#FF5A00]/10 via-white dark:via-[#080809] to-transparent border border-[#FF5A00]/30 rounded-2xl p-6 sm:p-8">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#FF5A00] bg-[#FF5A00]/10 px-3 py-1 rounded-full border border-[#FF5A00]/20 mb-2 inline-block">
                  Equated Monthly Installment
                </span>
                <div className="text-4xl sm:text-5xl font-black text-charcoal dark:text-white tracking-tight">
                  ${result.emi.toLocaleString()} <span className="text-xs sm:text-sm font-bold text-medium-gray">/ month</span>
                </div>
                <p className="text-xs text-medium-gray dark:text-neutral-400 mt-1">
                  Total Payment: ${result.totalPayment.toLocaleString()} • Total Interest: ${result.totalInterest.toLocaleString()}
                </p>
              </div>

              <button
                onClick={copyResult}
                className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#FF5A00] hover:bg-[#E65100] text-white text-xs font-bold transition-all shadow-xs shrink-0"
              >
                {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? 'Copied' : 'Copy EMI'}</span>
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
                  Principal: {result.principalRatio}%
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-amber-400" />
                  Interest: {result.interestRatio}%
                </span>
              </div>
            </div>
          </div>

          {/* Toggle Amortization Schedule */}
          <div>
            <button
              onClick={() => setShowSchedule(!showSchedule)}
              className="text-xs font-bold text-[#FF5A00] hover:underline flex items-center gap-1"
            >
              <span>{showSchedule ? 'Hide' : 'View'} Yearly Amortization Schedule</span>
              <ChevronRight className={`w-3.5 h-3.5 transition-transform ${showSchedule ? 'rotate-90' : ''}`} />
            </button>

            {showSchedule && (
              <div className="mt-4 border border-border dark:border-neutral-800 rounded-2xl overflow-hidden">
                <table className="w-full text-left text-xs border-collapse">
                  <thead>
                    <tr className="bg-neutral-50 dark:bg-neutral-900 border-b border-border dark:border-neutral-800 text-[10px] font-bold text-medium-gray uppercase">
                      <th className="py-2.5 px-4">Year</th>
                      <th className="py-2.5 px-4">Principal Paid</th>
                      <th className="py-2.5 px-4">Interest Paid</th>
                      <th className="py-2.5 px-4">Remaining Balance</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border dark:divide-neutral-800">
                    {result.schedule.map((row) => (
                      <tr key={row.year} className="hover:bg-neutral-50/50 dark:hover:bg-neutral-800/20">
                        <td className="py-2.5 px-4 font-bold">Year {row.year}</td>
                        <td className="py-2.5 px-4 text-emerald-500 font-semibold">${row.principalPaid.toLocaleString()}</td>
                        <td className="py-2.5 px-4 text-amber-500 font-semibold">${row.interestPaid.toLocaleString()}</td>
                        <td className="py-2.5 px-4 text-charcoal dark:text-white font-mono">${row.balance.toLocaleString()}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
