'use client'

import React, { useState } from 'react'
import { Copy, Check, RotateCcw, ArrowRight } from 'lucide-react'

export default function PercentageCalculator() {
  const [mode, setMode] = useState<'percentOf' | 'isWhatPercent' | 'change' | 'addPercent' | 'subtractPercent'>('percentOf')
  const [copied, setCopied] = useState(false)

  // Mode 1: What is X% of Y?
  const [p1, setP1] = useState<string>('15')
  const [total1, setTotal1] = useState<string>('240')

  // Mode 2: X is what % of Y?
  const [part2, setPart2] = useState<string>('45')
  const [total2, setTotal2] = useState<string>('180')

  // Mode 3: Percentage increase/decrease from X to Y
  const [oldVal, setOldVal] = useState<string>('80')
  const [newVal, setNewVal] = useState<string>('100')

  // Mode 4: Add X% to Y (Markup / Tax)
  const [base4, setBase4] = useState<string>('50')
  const [tax4, setTax4] = useState<string>('18')

  // Mode 5: Subtract X% from Y (Discount)
  const [base5, setBase5] = useState<string>('120')
  const [disc5, setDisc5] = useState<string>('20')

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  // Calculations
  const res1 = () => {
    const p = parseFloat(p1) || 0
    const t = parseFloat(total1) || 0
    return ((p / 100) * t)
  }

  const res2 = () => {
    const part = parseFloat(part2) || 0
    const tot = parseFloat(total2) || 0
    if (tot === 0) return 0
    return (part / tot) * 100
  }

  const res3 = () => {
    const o = parseFloat(oldVal) || 0
    const n = parseFloat(newVal) || 0
    if (o === 0) return { pct: 0, diff: 0, isIncrease: true }
    const diff = n - o
    const pct = (diff / Math.abs(o)) * 100
    return { pct, diff, isIncrease: diff >= 0 }
  }

  const res4 = () => {
    const b = parseFloat(base4) || 0
    const r = parseFloat(tax4) || 0
    const add = (b * r) / 100
    return { added: add, total: b + add }
  }

  const res5 = () => {
    const b = parseFloat(base5) || 0
    const d = parseFloat(disc5) || 0
    const saved = (b * d) / 100
    return { saved, final: b - saved }
  }

  return (
    <div className="bg-white dark:bg-[#080809] border border-border dark:border-neutral-800 rounded-3xl p-6 sm:p-8 shadow-xl space-y-6">
      {/* Mode Selection Tabs */}
      <div className="flex flex-wrap gap-2 p-1.5 bg-neutral-100 dark:bg-neutral-900 rounded-2xl">
        {[
          { id: 'percentOf', label: 'What is X% of Y?' },
          { id: 'isWhatPercent', label: 'X is what % of Y?' },
          { id: 'change', label: '% Increase / Decrease' },
          { id: 'addPercent', label: 'Add % (Markup)' },
          { id: 'subtractPercent', label: 'Subtract % (Sale)' },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setMode(tab.id as any)}
            className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all ${
              mode === tab.id
                ? 'bg-[#FF5A00] text-white shadow-xs'
                : 'text-medium-gray dark:text-neutral-400 hover:text-charcoal dark:hover:text-white'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Mode 1 */}
      {mode === 'percentOf' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-xs font-bold text-charcoal dark:text-white uppercase tracking-wider">
                Percentage (%)
              </label>
              <div className="relative">
                <input
                  type="number"
                  value={p1}
                  onChange={(e) => setP1(e.target.value)}
                  placeholder="e.g. 15"
                  className="w-full bg-neutral-50 dark:bg-neutral-900 border border-border dark:border-neutral-800 rounded-xl px-4 py-3 text-sm font-semibold focus:outline-none focus:border-[#FF5A00]"
                />
                <span className="absolute right-3.5 top-3 text-xs font-bold text-medium-gray">%</span>
              </div>
              <div className="flex gap-2 pt-1">
                {['5', '10', '15', '20', '25', '50'].map((val) => (
                  <button
                    key={val}
                    onClick={() => setP1(val)}
                    className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-neutral-200 dark:bg-neutral-800 text-charcoal dark:text-white hover:bg-[#FF5A00] hover:text-white transition-colors"
                  >
                    {val}%
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold text-charcoal dark:text-white uppercase tracking-wider">
                Total Amount (Of What Number?)
              </label>
              <input
                type="number"
                value={total1}
                onChange={(e) => setTotal1(e.target.value)}
                placeholder="e.g. 240"
                className="w-full bg-neutral-50 dark:bg-neutral-900 border border-border dark:border-neutral-800 rounded-xl px-4 py-3 text-sm font-semibold focus:outline-none focus:border-[#FF5A00]"
              />
            </div>
          </div>

          {/* Result Card */}
          <div className="bg-gradient-to-br from-[#FF5A00]/10 via-white dark:via-[#080809] to-transparent border border-[#FF5A00]/30 rounded-2xl p-6 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div>
              <div className="text-xs font-bold text-medium-gray dark:text-neutral-400 uppercase tracking-wider">
                Calculated Result
              </div>
              <div className="text-3xl sm:text-4xl font-extrabold text-charcoal dark:text-white mt-1">
                {res1().toLocaleString(undefined, { maximumFractionDigits: 4 })}
              </div>
              <p className="text-xs text-medium-gray dark:text-neutral-400 mt-1 font-mono">
                Formula: ({p1 || '0'} ÷ 100) × {total1 || '0'} = {res1().toFixed(2)}
              </p>
            </div>
            <button
              onClick={() => copyToClipboard(res1().toString())}
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#FF5A00] hover:bg-[#E65100] text-white text-xs font-bold transition-all shadow-xs shrink-0"
            >
              {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? 'Copied' : 'Copy Answer'}</span>
            </button>
          </div>
        </div>
      )}

      {/* Mode 2 */}
      {mode === 'isWhatPercent' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-xs font-bold text-charcoal dark:text-white uppercase tracking-wider">
                Portion / Part (X)
              </label>
              <input
                type="number"
                value={part2}
                onChange={(e) => setPart2(e.target.value)}
                placeholder="e.g. 45"
                className="w-full bg-neutral-50 dark:bg-neutral-900 border border-border dark:border-neutral-800 rounded-xl px-4 py-3 text-sm font-semibold focus:outline-none focus:border-[#FF5A00]"
              />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold text-charcoal dark:text-white uppercase tracking-wider">
                Total / Whole (Y)
              </label>
              <input
                type="number"
                value={total2}
                onChange={(e) => setTotal2(e.target.value)}
                placeholder="e.g. 180"
                className="w-full bg-neutral-50 dark:bg-neutral-900 border border-border dark:border-neutral-800 rounded-xl px-4 py-3 text-sm font-semibold focus:outline-none focus:border-[#FF5A00]"
              />
            </div>
          </div>

          <div className="bg-gradient-to-br from-[#FF5A00]/10 via-white dark:via-[#080809] to-transparent border border-[#FF5A00]/30 rounded-2xl p-6 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div>
              <div className="text-xs font-bold text-medium-gray dark:text-neutral-400 uppercase tracking-wider">
                Percentage Representation
              </div>
              <div className="text-3xl sm:text-4xl font-extrabold text-[#FF5A00] mt-1">
                {res2().toLocaleString(undefined, { maximumFractionDigits: 3 })}%
              </div>
              <p className="text-xs text-medium-gray dark:text-neutral-400 mt-1 font-mono">
                Formula: ({part2 || '0'} ÷ {total2 || '0'}) × 100 = {res2().toFixed(2)}%
              </p>
            </div>
            <button
              onClick={() => copyToClipboard(`${res2().toFixed(2)}%`)}
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#FF5A00] hover:bg-[#E65100] text-white text-xs font-bold transition-all shadow-xs shrink-0"
            >
              {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? 'Copied' : 'Copy Answer'}</span>
            </button>
          </div>
        </div>
      )}

      {/* Mode 3 */}
      {mode === 'change' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-xs font-bold text-charcoal dark:text-white uppercase tracking-wider">
                Original Value (From)
              </label>
              <input
                type="number"
                value={oldVal}
                onChange={(e) => setOldVal(e.target.value)}
                placeholder="e.g. 80"
                className="w-full bg-neutral-50 dark:bg-neutral-900 border border-border dark:border-neutral-800 rounded-xl px-4 py-3 text-sm font-semibold focus:outline-none focus:border-[#FF5A00]"
              />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold text-charcoal dark:text-white uppercase tracking-wider">
                New Value (To)
              </label>
              <input
                type="number"
                value={newVal}
                onChange={(e) => setNewVal(e.target.value)}
                placeholder="e.g. 100"
                className="w-full bg-neutral-50 dark:bg-neutral-900 border border-border dark:border-neutral-800 rounded-xl px-4 py-3 text-sm font-semibold focus:outline-none focus:border-[#FF5A00]"
              />
            </div>
          </div>

          {(() => {
            const data = res3()
            return (
              <div className="bg-gradient-to-br from-[#FF5A00]/10 via-white dark:via-[#080809] to-transparent border border-[#FF5A00]/30 rounded-2xl p-6 flex flex-col sm:flex-row items-center justify-between gap-4">
                <div>
                  <div className="text-xs font-bold text-medium-gray dark:text-neutral-400 uppercase tracking-wider">
                    Percentage {data.isIncrease ? 'Increase' : 'Decrease'}
                  </div>
                  <div className={`text-3xl sm:text-4xl font-extrabold mt-1 ${data.isIncrease ? 'text-emerald-500' : 'text-rose-500'}`}>
                    {data.isIncrease ? '+' : ''}{data.pct.toLocaleString(undefined, { maximumFractionDigits: 3 })}%
                  </div>
                  <p className="text-xs text-medium-gray dark:text-neutral-400 mt-1 font-mono">
                    Absolute Difference: {data.diff > 0 ? `+${data.diff}` : data.diff}
                  </p>
                </div>
                <button
                  onClick={() => copyToClipboard(`${data.isIncrease ? '+' : ''}${data.pct.toFixed(2)}%`)}
                  className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#FF5A00] hover:bg-[#E65100] text-white text-xs font-bold transition-all shadow-xs shrink-0"
                >
                  {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copied ? 'Copied' : 'Copy Answer'}</span>
                </button>
              </div>
            )
          })()}
        </div>
      )}

      {/* Mode 4 */}
      {mode === 'addPercent' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-xs font-bold text-charcoal dark:text-white uppercase tracking-wider">
                Base Amount ($)
              </label>
              <input
                type="number"
                value={base4}
                onChange={(e) => setBase4(e.target.value)}
                placeholder="e.g. 50"
                className="w-full bg-neutral-50 dark:bg-neutral-900 border border-border dark:border-neutral-800 rounded-xl px-4 py-3 text-sm font-semibold focus:outline-none focus:border-[#FF5A00]"
              />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold text-charcoal dark:text-white uppercase tracking-wider">
                Percentage to Add (%)
              </label>
              <div className="relative">
                <input
                  type="number"
                  value={tax4}
                  onChange={(e) => setTax4(e.target.value)}
                  placeholder="e.g. 18"
                  className="w-full bg-neutral-50 dark:bg-neutral-900 border border-border dark:border-neutral-800 rounded-xl px-4 py-3 text-sm font-semibold focus:outline-none focus:border-[#FF5A00]"
                />
                <span className="absolute right-3.5 top-3 text-xs font-bold text-medium-gray">%</span>
              </div>
            </div>
          </div>

          {(() => {
            const data = res4()
            return (
              <div className="bg-gradient-to-br from-[#FF5A00]/10 via-white dark:via-[#080809] to-transparent border border-[#FF5A00]/30 rounded-2xl p-6 flex flex-col sm:flex-row items-center justify-between gap-4">
                <div>
                  <div className="text-xs font-bold text-medium-gray dark:text-neutral-400 uppercase tracking-wider">
                    Total with Markup Added
                  </div>
                  <div className="text-3xl sm:text-4xl font-extrabold text-charcoal dark:text-white mt-1">
                    {data.total.toLocaleString(undefined, { maximumFractionDigits: 2 })}
                  </div>
                  <p className="text-xs text-medium-gray dark:text-neutral-400 mt-1 font-mono">
                    Markup Added: +{data.added.toFixed(2)}
                  </p>
                </div>
                <button
                  onClick={() => copyToClipboard(data.total.toFixed(2))}
                  className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#FF5A00] hover:bg-[#E65100] text-white text-xs font-bold transition-all shadow-xs shrink-0"
                >
                  {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copied ? 'Copied' : 'Copy Answer'}</span>
                </button>
              </div>
            )
          })()}
        </div>
      )}

      {/* Mode 5 */}
      {mode === 'subtractPercent' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-xs font-bold text-charcoal dark:text-white uppercase tracking-wider">
                Original Price ($)
              </label>
              <input
                type="number"
                value={base5}
                onChange={(e) => setBase5(e.target.value)}
                placeholder="e.g. 120"
                className="w-full bg-neutral-50 dark:bg-neutral-900 border border-border dark:border-neutral-800 rounded-xl px-4 py-3 text-sm font-semibold focus:outline-none focus:border-[#FF5A00]"
              />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold text-charcoal dark:text-white uppercase tracking-wider">
                Discount Percentage (%)
              </label>
              <div className="relative">
                <input
                  type="number"
                  value={disc5}
                  onChange={(e) => setDisc5(e.target.value)}
                  placeholder="e.g. 20"
                  className="w-full bg-neutral-50 dark:bg-neutral-900 border border-border dark:border-neutral-800 rounded-xl px-4 py-3 text-sm font-semibold focus:outline-none focus:border-[#FF5A00]"
                />
                <span className="absolute right-3.5 top-3 text-xs font-bold text-medium-gray">%</span>
              </div>
            </div>
          </div>

          {(() => {
            const data = res5()
            return (
              <div className="bg-gradient-to-br from-[#FF5A00]/10 via-white dark:via-[#080809] to-transparent border border-[#FF5A00]/30 rounded-2xl p-6 flex flex-col sm:flex-row items-center justify-between gap-4">
                <div>
                  <div className="text-xs font-bold text-medium-gray dark:text-neutral-400 uppercase tracking-wider">
                    Final Discounted Price
                  </div>
                  <div className="text-3xl sm:text-4xl font-extrabold text-charcoal dark:text-white mt-1">
                    {data.final.toLocaleString(undefined, { maximumFractionDigits: 2 })}
                  </div>
                  <p className="text-xs text-emerald-500 dark:text-emerald-400 mt-1 font-semibold">
                    You Save: -{data.saved.toFixed(2)} ({disc5}% off)
                  </p>
                </div>
                <button
                  onClick={() => copyToClipboard(data.final.toFixed(2))}
                  className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#FF5A00] hover:bg-[#E65100] text-white text-xs font-bold transition-all shadow-xs shrink-0"
                >
                  {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copied ? 'Copied' : 'Copy Answer'}</span>
                </button>
              </div>
            )
          })()}
        </div>
      )}
    </div>
  )
}
