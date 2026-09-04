'use client'

import React, { useState } from 'react'
import { Activity, Copy, Check, Scale } from 'lucide-react'

export default function BMICalculator() {
  const [unit, setUnit] = useState<'metric' | 'imperial'>('metric')
  const [copied, setCopied] = useState(false)

  // Metric
  const [heightCm, setHeightCm] = useState<string>('175')
  const [weightKg, setWeightKg] = useState<string>('70')

  // Imperial
  const [heightFt, setHeightFt] = useState<string>('5')
  const [heightIn, setHeightIn] = useState<string>('9')
  const [weightLbs, setWeightLbs] = useState<string>('154')

  const computeBMI = () => {
    let bmi = 0
    let hMeters = 0

    if (unit === 'metric') {
      const cm = parseFloat(heightCm) || 0
      const kg = parseFloat(weightKg) || 0
      if (cm <= 0 || kg <= 0) return null
      hMeters = cm / 100
      bmi = kg / (hMeters * hMeters)
    } else {
      const ft = parseFloat(heightFt) || 0
      const inch = parseFloat(heightIn) || 0
      const lbs = parseFloat(weightLbs) || 0
      const totalInches = (ft * 12) + inch
      if (totalInches <= 0 || lbs <= 0) return null
      hMeters = totalInches * 0.0254
      bmi = 703 * (lbs / (totalInches * totalInches))
    }

    if (bmi <= 0 || isNaN(bmi)) return null

    // Category
    let category = 'Normal weight'
    let colorClass = 'text-emerald-500'
    let bgClass = 'bg-emerald-500'
    let rangeDesc = 'Healthy and lowest cardiovascular risk tier'

    if (bmi < 18.5) {
      category = 'Underweight'
      colorClass = 'text-amber-500'
      bgClass = 'bg-amber-500'
      rangeDesc = 'Below recommended clinical threshold (< 18.5)'
    } else if (bmi >= 18.5 && bmi < 25) {
      category = 'Normal weight'
      colorClass = 'text-emerald-500'
      bgClass = 'bg-emerald-500'
      rangeDesc = 'Optimal WHO target range (18.5 – 24.9)'
    } else if (bmi >= 25 && bmi < 30) {
      category = 'Overweight'
      colorClass = 'text-orange-500'
      bgClass = 'bg-orange-500'
      rangeDesc = 'Slightly above recommended threshold (25.0 – 29.9)'
    } else if (bmi >= 30 && bmi < 35) {
      category = 'Obese Class I'
      colorClass = 'text-rose-500'
      bgClass = 'bg-rose-500'
      rangeDesc = 'Moderate obesity range (30.0 – 34.9)'
    } else {
      category = 'Obese Class II / III'
      colorClass = 'text-purple-500'
      bgClass = 'bg-purple-500'
      rangeDesc = 'Severe clinical obesity range (≥ 35.0)'
    }

    const minHealthyKg = 18.5 * (hMeters * hMeters)
    const maxHealthyKg = 24.9 * (hMeters * hMeters)

    return {
      bmi: parseFloat(bmi.toFixed(1)),
      prime: (bmi / 25).toFixed(2),
      category,
      colorClass,
      bgClass,
      rangeDesc,
      minHealthy: unit === 'metric' ? `${minHealthyKg.toFixed(1)} kg` : `${(minHealthyKg * 2.20462).toFixed(1)} lbs`,
      maxHealthy: unit === 'metric' ? `${maxHealthyKg.toFixed(1)} kg` : `${(maxHealthyKg * 2.20462).toFixed(1)} lbs`,
    }
  }

  const result = computeBMI()

  const copyResult = () => {
    if (!result) return
    navigator.clipboard.writeText(`BMI: ${result.bmi} (${result.category})`)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="bg-white dark:bg-[#080809] border border-border dark:border-neutral-800 rounded-3xl p-6 sm:p-8 shadow-xl space-y-6">
      {/* Unit Switcher */}
      <div className="flex items-center justify-between">
        <div className="flex gap-2 p-1 bg-neutral-100 dark:bg-neutral-900 rounded-xl">
          <button
            onClick={() => setUnit('metric')}
            className={`px-4 py-2 rounded-lg text-xs font-bold transition-all ${
              unit === 'metric' ? 'bg-[#FF5A00] text-white' : 'text-medium-gray hover:text-charcoal dark:hover:text-white'
            }`}
          >
            Metric (cm, kg)
          </button>
          <button
            onClick={() => setUnit('imperial')}
            className={`px-4 py-2 rounded-lg text-xs font-bold transition-all ${
              unit === 'imperial' ? 'bg-[#FF5A00] text-white' : 'text-medium-gray hover:text-charcoal dark:hover:text-white'
            }`}
          >
            Imperial (ft, in, lbs)
          </button>
        </div>
      </div>

      {/* Input Fields */}
      {unit === 'metric' ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-2">
            <label className="text-xs font-bold text-charcoal dark:text-white uppercase tracking-wider">
              Height (Centimeters)
            </label>
            <div className="relative">
              <input
                type="number"
                value={heightCm}
                onChange={(e) => setHeightCm(e.target.value)}
                placeholder="175"
                className="w-full bg-neutral-50 dark:bg-neutral-900 border border-border dark:border-neutral-800 rounded-xl px-4 py-3 text-sm font-semibold focus:outline-none focus:border-[#FF5A00]"
              />
              <span className="absolute right-3.5 top-3 text-xs font-bold text-medium-gray">cm</span>
            </div>
          </div>
          <div className="space-y-2">
            <label className="text-xs font-bold text-charcoal dark:text-white uppercase tracking-wider">
              Weight (Kilograms)
            </label>
            <div className="relative">
              <input
                type="number"
                value={weightKg}
                onChange={(e) => setWeightKg(e.target.value)}
                placeholder="70"
                className="w-full bg-neutral-50 dark:bg-neutral-900 border border-border dark:border-neutral-800 rounded-xl px-4 py-3 text-sm font-semibold focus:outline-none focus:border-[#FF5A00]"
              />
              <span className="absolute right-3.5 top-3 text-xs font-bold text-medium-gray">kg</span>
            </div>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="space-y-2">
            <label className="text-xs font-bold text-charcoal dark:text-white uppercase tracking-wider">
              Height (Feet)
            </label>
            <input
              type="number"
              value={heightFt}
              onChange={(e) => setHeightFt(e.target.value)}
              placeholder="5"
              className="w-full bg-neutral-50 dark:bg-neutral-900 border border-border dark:border-neutral-800 rounded-xl px-4 py-3 text-sm font-semibold focus:outline-none focus:border-[#FF5A00]"
            />
          </div>
          <div className="space-y-2">
            <label className="text-xs font-bold text-charcoal dark:text-white uppercase tracking-wider">
              Height (Inches)
            </label>
            <input
              type="number"
              value={heightIn}
              onChange={(e) => setHeightIn(e.target.value)}
              placeholder="9"
              className="w-full bg-neutral-50 dark:bg-neutral-900 border border-border dark:border-neutral-800 rounded-xl px-4 py-3 text-sm font-semibold focus:outline-none focus:border-[#FF5A00]"
            />
          </div>
          <div className="space-y-2">
            <label className="text-xs font-bold text-charcoal dark:text-white uppercase tracking-wider">
              Weight (Pounds)
            </label>
            <input
              type="number"
              value={weightLbs}
              onChange={(e) => setWeightLbs(e.target.value)}
              placeholder="154"
              className="w-full bg-neutral-50 dark:bg-neutral-900 border border-border dark:border-neutral-800 rounded-xl px-4 py-3 text-sm font-semibold focus:outline-none focus:border-[#FF5A00]"
            />
          </div>
        </div>
      )}

      {/* Result Presentation */}
      {result && (
        <div className="space-y-6">
          <div className="bg-gradient-to-br from-[#FF5A00]/10 via-white dark:via-[#080809] to-transparent border border-[#FF5A00]/30 rounded-2xl p-6 sm:p-8">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#FF5A00] bg-[#FF5A00]/10 px-3 py-1 rounded-full border border-[#FF5A00]/20 mb-2 inline-block">
                  Your BMI Score
                </span>
                <div className="flex items-baseline gap-3 mt-1">
                  <span className="text-4xl sm:text-6xl font-black text-charcoal dark:text-white tracking-tight">
                    {result.bmi}
                  </span>
                  <span className={`text-lg sm:text-xl font-extrabold ${result.colorClass}`}>
                    {result.category}
                  </span>
                </div>
                <p className="text-xs text-medium-gray dark:text-neutral-400 mt-1">
                  {result.rangeDesc} • BMI Prime: <strong className="text-charcoal dark:text-white">{result.prime}</strong>
                </p>
              </div>

              <button
                onClick={copyResult}
                className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#FF5A00] hover:bg-[#E65100] text-white text-xs font-bold transition-all shadow-xs shrink-0"
              >
                {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? 'Copied' : 'Copy BMI'}</span>
              </button>
            </div>

            {/* Visual Color Spectrum Bar */}
            <div className="mt-6 space-y-2">
              <div className="h-3 w-full rounded-full bg-gradient-to-r from-amber-400 via-emerald-500 via-orange-400 to-purple-600 relative overflow-hidden" />
              <div className="flex justify-between text-[10px] font-bold text-medium-gray px-1">
                <span>Underweight (&lt;18.5)</span>
                <span>Normal (18.5-24.9)</span>
                <span>Overweight (25-29.9)</span>
                <span>Obese (30+)</span>
              </div>
            </div>
          </div>

          {/* Healthy Weight Target */}
          <div className="bg-neutral-50 dark:bg-neutral-900/60 border border-border dark:border-neutral-800 rounded-xl p-4 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
            <div className="flex items-center gap-2">
              <Scale className="w-4 h-4 text-[#FF5A00]" />
              <span className="text-medium-gray dark:text-neutral-300">
                Healthy weight boundary for your height:
              </span>
            </div>
            <span className="font-bold text-charcoal dark:text-white">
              {result.minHealthy} — {result.maxHealthy}
            </span>
          </div>
        </div>
      )}
    </div>
  )
}
