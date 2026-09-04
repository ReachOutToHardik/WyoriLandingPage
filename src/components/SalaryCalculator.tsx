'use client'

import React, { useState } from 'react'
import { Wallet, Copy, Check, Clock } from 'lucide-react'

export default function SalaryCalculator() {
  const [amount, setAmount] = useState<string>('30')
  const [frequency, setFrequency] = useState<'hourly' | 'weekly' | 'biweekly' | 'monthly' | 'annual'>('hourly')
  const [hoursPerWeek, setHoursPerWeek] = useState<string>('40')
  const [taxPercent, setTaxPercent] = useState<string>('20')
  const [copied, setCopied] = useState(false)

  const computeSalary = () => {
    const rawAmt = parseFloat(amount) || 0
    const hpw = parseFloat(hoursPerWeek) || 40
    const taxRate = parseFloat(taxPercent) || 0

    if (rawAmt <= 0 || hpw <= 0) return null

    const totalHoursYear = hpw * 52

    let annualGross = 0
    if (frequency === 'hourly') {
      annualGross = rawAmt * totalHoursYear
    } else if (frequency === 'weekly') {
      annualGross = rawAmt * 52
    } else if (frequency === 'biweekly') {
      annualGross = rawAmt * 26
    } else if (frequency === 'monthly') {
      annualGross = rawAmt * 12
    } else {
      annualGross = rawAmt
    }

    const hourlyGross = annualGross / totalHoursYear
    const dailyGross = annualGross / 260
    const weeklyGross = annualGross / 52
    const biweeklyGross = annualGross / 26
    const monthlyGross = annualGross / 12

    const netFactor = Math.max(0, 1 - (taxRate / 100))

    return {
      annual: { gross: Math.round(annualGross), net: Math.round(annualGross * netFactor) },
      monthly: { gross: Math.round(monthlyGross), net: Math.round(monthlyGross * netFactor) },
      biweekly: { gross: Math.round(biweeklyGross), net: Math.round(biweeklyGross * netFactor) },
      weekly: { gross: Math.round(weeklyGross), net: Math.round(weeklyGross * netFactor) },
      daily: { gross: Math.round(dailyGross), net: Math.round(dailyGross * netFactor) },
      hourly: { gross: parseFloat(hourlyGross.toFixed(2)), net: parseFloat((hourlyGross * netFactor).toFixed(2)) },
    }
  }

  const result = computeSalary()

  const copyResult = () => {
    if (!result) return
    navigator.clipboard.writeText(`Annual: $${result.annual.gross.toLocaleString()} ($${result.annual.net.toLocaleString()} net) | Monthly: $${result.monthly.gross.toLocaleString()} | Hourly: $${result.hourly.gross}`)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="bg-white dark:bg-[#080809] border border-border dark:border-neutral-800 rounded-3xl p-6 sm:p-8 shadow-xl space-y-6">
      {/* Starting Frequency Switch */}
      <div className="flex flex-wrap gap-2 p-1.5 bg-neutral-100 dark:bg-neutral-900 rounded-2xl">
        {[
          { id: 'hourly', label: 'Hourly Wage' },
          { id: 'weekly', label: 'Weekly' },
          { id: 'biweekly', label: 'Bi-Weekly' },
          { id: 'monthly', label: 'Monthly' },
          { id: 'annual', label: 'Annual Salary' },
        ].map((item) => (
          <button
            key={item.id}
            onClick={() => setFrequency(item.id as any)}
            className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all ${
              frequency === item.id
                ? 'bg-[#FF5A00] text-white shadow-xs'
                : 'text-medium-gray hover:text-charcoal dark:hover:text-white'
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      {/* Inputs */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="space-y-2">
          <label className="text-xs font-bold text-charcoal dark:text-white uppercase tracking-wider">
            Pay Amount ($)
          </label>
          <input
            type="number"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder="30"
            className="w-full bg-neutral-50 dark:bg-neutral-900 border border-border dark:border-neutral-800 rounded-xl px-4 py-3 text-sm font-semibold focus:outline-none focus:border-[#FF5A00]"
          />
        </div>

        <div className="space-y-2">
          <label className="text-xs font-bold text-charcoal dark:text-white uppercase tracking-wider">
            Hours per Week
          </label>
          <input
            type="number"
            value={hoursPerWeek}
            onChange={(e) => setHoursPerWeek(e.target.value)}
            placeholder="40"
            className="w-full bg-neutral-50 dark:bg-neutral-900 border border-border dark:border-neutral-800 rounded-xl px-4 py-3 text-sm font-semibold focus:outline-none focus:border-[#FF5A00]"
          />
        </div>

        <div className="space-y-2">
          <label className="text-xs font-bold text-charcoal dark:text-white uppercase tracking-wider">
            Est. Tax Deduction (%)
          </label>
          <div className="relative">
            <input
              type="number"
              value={taxPercent}
              onChange={(e) => setTaxPercent(e.target.value)}
              placeholder="20"
              className="w-full bg-neutral-50 dark:bg-neutral-900 border border-border dark:border-neutral-800 rounded-xl px-4 py-3 text-sm font-semibold focus:outline-none focus:border-[#FF5A00]"
            />
            <span className="absolute right-3.5 top-3 text-xs font-bold text-medium-gray">%</span>
          </div>
        </div>
      </div>

      {result && (
        <div className="space-y-6">
          {/* Main Annual Banner */}
          <div className="bg-gradient-to-br from-[#FF5A00]/10 via-white dark:via-[#080809] to-transparent border border-[#FF5A00]/30 rounded-2xl p-6 sm:p-8">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#FF5A00] bg-[#FF5A00]/10 px-3 py-1 rounded-full border border-[#FF5A00]/20 mb-2 inline-block">
                  Annual Equivalent
                </span>
                <div className="text-4xl sm:text-5xl font-black text-charcoal dark:text-white tracking-tight">
                  ${result.annual.gross.toLocaleString()} <span className="text-xs sm:text-sm font-bold text-medium-gray">gross / year</span>
                </div>
                <p className="text-xs text-medium-gray dark:text-neutral-400 mt-1">
                  Estimated Take-Home (Net): <strong className="text-emerald-500">${result.annual.net.toLocaleString()} / year</strong> (${result.monthly.net.toLocaleString()} / mo)
                </p>
              </div>

              <button
                onClick={copyResult}
                className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#FF5A00] hover:bg-[#E65100] text-white text-xs font-bold transition-all shadow-xs shrink-0"
              >
                {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? 'Copied' : 'Copy Pay Table'}</span>
              </button>
            </div>
          </div>

          {/* Full Pay Conversion Matrix */}
          <div className="border border-border dark:border-neutral-800 rounded-2xl overflow-hidden">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="bg-neutral-50 dark:bg-neutral-900 border-b border-border dark:border-neutral-800 text-[10px] font-bold text-medium-gray uppercase">
                  <th className="py-3 px-4">Pay Period</th>
                  <th className="py-3 px-4">Gross Compensation</th>
                  <th className="py-3 px-4 text-emerald-500">Estimated Net (After {taxPercent}% Tax)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border dark:divide-neutral-800">
                {[
                  { period: 'Hourly Rate', gross: `$${result.hourly.gross.toFixed(2)}`, net: `$${result.hourly.net.toFixed(2)}` },
                  { period: 'Daily (8h/day)', gross: `$${result.daily.gross.toLocaleString()}`, net: `$${result.daily.net.toLocaleString()}` },
                  { period: 'Weekly Pay', gross: `$${result.weekly.gross.toLocaleString()}`, net: `$${result.weekly.net.toLocaleString()}` },
                  { period: 'Bi-Weekly (Every 2 wks)', gross: `$${result.biweekly.gross.toLocaleString()}`, net: `$${result.biweekly.net.toLocaleString()}` },
                  { period: 'Monthly Salary', gross: `$${result.monthly.gross.toLocaleString()}`, net: `$${result.monthly.net.toLocaleString()}` },
                  { period: 'Annual Gross', gross: `$${result.annual.gross.toLocaleString()}`, net: `$${result.annual.net.toLocaleString()}` },
                ].map((row, idx) => (
                  <tr key={idx} className="hover:bg-neutral-50/50 dark:hover:bg-neutral-800/20">
                    <td className="py-3 px-4 font-bold text-charcoal dark:text-white">{row.period}</td>
                    <td className="py-3 px-4 text-charcoal dark:text-white font-semibold">{row.gross}</td>
                    <td className="py-3 px-4 text-emerald-500 font-bold">{row.net}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  )
}
