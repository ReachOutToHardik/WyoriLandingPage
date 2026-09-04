'use client'

import React, { useState } from 'react'
import { Percent, Copy, Check } from 'lucide-react'

export default function MarksPercentageCalculator() {
  const [obtainedMarks, setObtainedMarks] = useState<string>('435')
  const [totalMarks, setTotalMarks] = useState<string>('500')
  const [copied, setCopied] = useState(false)

  const computeMarks = () => {
    const obt = parseFloat(obtainedMarks) || 0
    const tot = parseFloat(totalMarks) || 0

    if (obt < 0 || tot <= 0) return null

    const percentage = (obt / tot) * 100

    let division = 'Third Division'
    let grade = 'C'
    let colorClass = 'text-amber-500'

    if (percentage >= 75) {
      division = 'Distinction (Honours)'
      grade = 'A+'
      colorClass = 'text-emerald-500'
    } else if (percentage >= 60) {
      division = 'First Division'
      grade = 'A'
      colorClass = 'text-emerald-500'
    } else if (percentage >= 48) {
      division = 'Second Division'
      grade = 'B'
      colorClass = 'text-blue-500'
    } else if (percentage >= 33) {
      division = 'Third Division / Pass'
      grade = 'C'
      colorClass = 'text-amber-500'
    } else {
      division = 'Needs Improvement'
      grade = 'F'
      colorClass = 'text-rose-500'
    }

    return {
      percentage: parseFloat(percentage.toFixed(2)),
      division,
      grade,
      colorClass,
    }
  }

  const result = computeMarks()

  const copyResult = () => {
    if (!result) return
    navigator.clipboard.writeText(`Score: ${obtainedMarks}/${totalMarks} = ${result.percentage}% (${result.division})`)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="bg-white dark:bg-[#080809] border border-border dark:border-neutral-800 rounded-3xl p-6 sm:p-8 shadow-xl space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-2">
          <label className="text-xs font-bold text-charcoal dark:text-white uppercase tracking-wider">
            Total Marks Obtained
          </label>
          <input
            type="number"
            value={obtainedMarks}
            onChange={(e) => setObtainedMarks(e.target.value)}
            placeholder="435"
            className="w-full bg-neutral-50 dark:bg-neutral-900 border border-border dark:border-neutral-800 rounded-xl px-4 py-3 text-sm font-semibold focus:outline-none focus:border-[#FF5A00]"
          />
        </div>

        <div className="space-y-2">
          <label className="text-xs font-bold text-charcoal dark:text-white uppercase tracking-wider">
            Maximum Possible Marks
          </label>
          <input
            type="number"
            value={totalMarks}
            onChange={(e) => setTotalMarks(e.target.value)}
            placeholder="500"
            className="w-full bg-neutral-50 dark:bg-neutral-900 border border-border dark:border-neutral-800 rounded-xl px-4 py-3 text-sm font-semibold focus:outline-none focus:border-[#FF5A00]"
          />
          <div className="flex gap-2 pt-0.5">
            {['500 (5 Sub)', '600 (6 Sub)', '700', '1000'].map((item) => {
              const val = item.split(' ')[0]
              return (
                <button
                  key={val}
                  onClick={() => setTotalMarks(val)}
                  className="text-[10px] font-bold px-2 py-0.5 rounded bg-neutral-200 dark:bg-neutral-800 text-charcoal dark:text-white hover:bg-[#FF5A00] hover:text-white"
                >
                  {item}
                </button>
              )
            })}
          </div>
        </div>
      </div>

      {result && (
        <div className="space-y-6">
          <div className="bg-gradient-to-br from-[#FF5A00]/10 via-white dark:via-[#080809] to-transparent border border-[#FF5A00]/30 rounded-2xl p-6 sm:p-8">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#FF5A00] bg-[#FF5A00]/10 px-3 py-1 rounded-full border border-[#FF5A00]/20 mb-2 inline-block">
                  Academic Result
                </span>
                <div className="flex items-baseline gap-3 mt-1">
                  <span className="text-4xl sm:text-6xl font-black text-charcoal dark:text-white tracking-tight">
                    {result.percentage}%
                  </span>
                  <span className={`text-lg sm:text-xl font-extrabold ${result.colorClass}`}>
                    {result.division}
                  </span>
                </div>
                <p className="text-xs text-medium-gray dark:text-neutral-400 mt-2">
                  Formula: ({obtainedMarks} ÷ {totalMarks}) × 100 = <strong>{result.percentage}%</strong>
                </p>
              </div>

              <button
                onClick={copyResult}
                className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#FF5A00] hover:bg-[#E65100] text-white text-xs font-bold transition-all shadow-xs shrink-0"
              >
                {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? 'Copied' : 'Copy Marks %'}</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
