'use client'

import React, { useState } from 'react'
import { Percent, Copy, Check } from 'lucide-react'

export default function CGPAToPercentageCalculator() {
  const [cgpa, setCgpa] = useState<string>('8.4')
  const [formulaMode, setFormulaMode] = useState<'cbse' | 'vtu' | 'standard'>('cbse')
  const [copied, setCopied] = useState(false)

  const computeCGPA = () => {
    const val = parseFloat(cgpa) || 0
    if (val < 0 || val > 10) return null

    let pct = 0
    if (formulaMode === 'cbse') {
      pct = val * 9.5
    } else if (formulaMode === 'vtu') {
      pct = (val - 0.75) * 10
    } else {
      pct = val * 10
    }

    let gradeBand = 'First Class with Distinction'
    if (pct >= 75) gradeBand = 'First Class with Distinction'
    else if (pct >= 60) gradeBand = 'First Class'
    else if (pct >= 50) gradeBand = 'Second Class'
    else gradeBand = 'Pass Class'

    return {
      percentage: parseFloat(Math.max(0, pct).toFixed(2)),
      gradeBand,
    }
  }

  const result = computeCGPA()

  const copyResult = () => {
    if (!result) return
    navigator.clipboard.writeText(`CGPA ${cgpa} = ${result.percentage}% (${result.gradeBand})`)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="bg-white dark:bg-[#080809] border border-border dark:border-neutral-800 rounded-3xl p-6 sm:p-8 shadow-xl space-y-6">
      {/* Formula Mode */}
      <div className="flex flex-wrap gap-2 p-1.5 bg-neutral-100 dark:bg-neutral-900 rounded-2xl">
        {[
          { id: 'cbse', label: 'CBSE Official (CGPA × 9.5)' },
          { id: 'vtu', label: 'Engineering / VTU ((CGPA - 0.75) × 10)' },
          { id: 'standard', label: 'Direct Scale (CGPA × 10)' },
        ].map((item) => (
          <button
            key={item.id}
            onClick={() => setFormulaMode(item.id as any)}
            className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all ${
              formulaMode === item.id
                ? 'bg-[#FF5A00] text-white shadow-xs'
                : 'text-medium-gray hover:text-charcoal dark:hover:text-white'
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      <div className="space-y-2">
        <label className="text-xs font-bold text-charcoal dark:text-white uppercase tracking-wider">
          Cumulative Grade Point Average (CGPA out of 10)
        </label>
        <div className="relative">
          <input
            type="number"
            step="0.01"
            max="10"
            value={cgpa}
            onChange={(e) => setCgpa(e.target.value)}
            placeholder="8.4"
            className="w-full bg-neutral-50 dark:bg-neutral-900 border border-border dark:border-neutral-800 rounded-xl px-4 py-3 text-sm font-semibold focus:outline-none focus:border-[#FF5A00]"
          />
          <span className="absolute right-3.5 top-3 text-xs font-bold text-medium-gray">/ 10</span>
        </div>
        <div className="flex gap-2 pt-1">
          {['7.0', '7.5', '8.0', '8.5', '9.0', '9.5', '10.0'].map((g) => (
            <button
              key={g}
              onClick={() => setCgpa(g)}
              className="text-[10px] font-bold px-2 py-0.5 rounded bg-neutral-200 dark:bg-neutral-800 text-charcoal dark:text-white hover:bg-[#FF5A00] hover:text-white"
            >
              {g}
            </button>
          ))}
        </div>
      </div>

      {result && (
        <div className="space-y-6">
          <div className="bg-gradient-to-br from-[#FF5A00]/10 via-white dark:via-[#080809] to-transparent border border-[#FF5A00]/30 rounded-2xl p-6 sm:p-8">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#FF5A00] bg-[#FF5A00]/10 px-3 py-1 rounded-full border border-[#FF5A00]/20 mb-2 inline-block">
                  Equivalent Percentage
                </span>
                <div className="text-4xl sm:text-6xl font-black text-charcoal dark:text-white tracking-tight">
                  {result.percentage}%
                </div>
                <p className="text-xs text-medium-gray dark:text-neutral-400 mt-2">
                  Academic Standing: <strong className="text-emerald-500">{result.gradeBand}</strong>
                </p>
              </div>

              <button
                onClick={copyResult}
                className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#FF5A00] hover:bg-[#E65100] text-white text-xs font-bold transition-all shadow-xs shrink-0"
              >
                {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? 'Copied' : 'Copy Percentage'}</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
