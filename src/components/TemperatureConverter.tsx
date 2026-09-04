'use client'

import React, { useState } from 'react'
import { Thermometer, Copy, Check, RotateCcw } from 'lucide-react'

export default function TemperatureConverter() {
  const [celsius, setCelsius] = useState<string>('25')
  const [fahrenheit, setFahrenheit] = useState<string>('77')
  const [kelvin, setKelvin] = useState<string>('298.15')
  const [rankine, setRankine] = useState<string>('536.67')
  const [copied, setCopied] = useState(false)

  const updateFromCelsius = (val: string) => {
    setCelsius(val)
    const c = parseFloat(val)
    if (isNaN(c)) {
      setFahrenheit('')
      setKelvin('')
      setRankine('')
      return
    }
    setFahrenheit(((c * 9) / 5 + 32).toFixed(2))
    setKelvin((c + 273.15).toFixed(2))
    setRankine(((c + 273.15) * 1.8).toFixed(2))
  }

  const updateFromFahrenheit = (val: string) => {
    setFahrenheit(val)
    const f = parseFloat(val)
    if (isNaN(f)) {
      setCelsius('')
      setKelvin('')
      setRankine('')
      return
    }
    const c = ((f - 32) * 5) / 9
    setCelsius(c.toFixed(2))
    setKelvin((c + 273.15).toFixed(2))
    setRankine((f + 459.67).toFixed(2))
  }

  const updateFromKelvin = (val: string) => {
    setKelvin(val)
    const k = parseFloat(val)
    if (isNaN(k)) {
      setCelsius('')
      setFahrenheit('')
      setRankine('')
      return
    }
    const c = k - 273.15
    setCelsius(c.toFixed(2))
    setFahrenheit(((c * 9) / 5 + 32).toFixed(2))
    setRankine((k * 1.8).toFixed(2))
  }

  const updateFromRankine = (val: string) => {
    setRankine(val)
    const r = parseFloat(val)
    if (isNaN(r)) {
      setCelsius('')
      setFahrenheit('')
      setKelvin('')
      return
    }
    const k = r / 1.8
    const c = k - 273.15
    setCelsius(c.toFixed(2))
    setFahrenheit((r - 459.67).toFixed(2))
    setKelvin(k.toFixed(2))
  }

  const setPreset = (cVal: number) => {
    updateFromCelsius(cVal.toString())
  }

  const copyResult = () => {
    navigator.clipboard.writeText(`${celsius}°C = ${fahrenheit}°F = ${kelvin} K = ${rankine}°R`)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="bg-white dark:bg-[#080809] border border-border dark:border-neutral-800 rounded-3xl p-6 sm:p-8 shadow-xl space-y-6">
      {/* Synchronous 4-Way Fields */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Celsius */}
        <div className="space-y-2">
          <label className="text-xs font-bold text-charcoal dark:text-white uppercase tracking-wider flex items-center justify-between">
            <span>Celsius (°C)</span>
            <span className="text-[10px] text-[#FF5A00]">Metric</span>
          </label>
          <div className="relative">
            <input
              type="number"
              step="any"
              value={celsius}
              onChange={(e) => updateFromCelsius(e.target.value)}
              placeholder="0"
              className="w-full bg-neutral-50 dark:bg-neutral-900 border border-border dark:border-neutral-800 rounded-xl px-4 py-3 text-sm font-semibold focus:outline-none focus:border-[#FF5A00]"
            />
            <span className="absolute right-3.5 top-3 text-xs font-bold text-medium-gray">°C</span>
          </div>
        </div>

        {/* Fahrenheit */}
        <div className="space-y-2">
          <label className="text-xs font-bold text-charcoal dark:text-white uppercase tracking-wider flex items-center justify-between">
            <span>Fahrenheit (°F)</span>
            <span className="text-[10px] text-blue-500">US Standard</span>
          </label>
          <div className="relative">
            <input
              type="number"
              step="any"
              value={fahrenheit}
              onChange={(e) => updateFromFahrenheit(e.target.value)}
              placeholder="32"
              className="w-full bg-neutral-50 dark:bg-neutral-900 border border-border dark:border-neutral-800 rounded-xl px-4 py-3 text-sm font-semibold focus:outline-none focus:border-[#FF5A00]"
            />
            <span className="absolute right-3.5 top-3 text-xs font-bold text-medium-gray">°F</span>
          </div>
        </div>

        {/* Kelvin */}
        <div className="space-y-2">
          <label className="text-xs font-bold text-charcoal dark:text-white uppercase tracking-wider flex items-center justify-between">
            <span>Kelvin (K)</span>
            <span className="text-[10px] text-purple-500">SI Absolute</span>
          </label>
          <div className="relative">
            <input
              type="number"
              step="any"
              value={kelvin}
              onChange={(e) => updateFromKelvin(e.target.value)}
              placeholder="273.15"
              className="w-full bg-neutral-50 dark:bg-neutral-900 border border-border dark:border-neutral-800 rounded-xl px-4 py-3 text-sm font-semibold focus:outline-none focus:border-[#FF5A00]"
            />
            <span className="absolute right-3.5 top-3 text-xs font-bold text-medium-gray">K</span>
          </div>
        </div>

        {/* Rankine */}
        <div className="space-y-2">
          <label className="text-xs font-bold text-charcoal dark:text-white uppercase tracking-wider flex items-center justify-between">
            <span>Rankine (°R)</span>
            <span className="text-[10px] text-amber-500">Eng. Absolute</span>
          </label>
          <div className="relative">
            <input
              type="number"
              step="any"
              value={rankine}
              onChange={(e) => updateFromRankine(e.target.value)}
              placeholder="491.67"
              className="w-full bg-neutral-50 dark:bg-neutral-900 border border-border dark:border-neutral-800 rounded-xl px-4 py-3 text-sm font-semibold focus:outline-none focus:border-[#FF5A00]"
            />
            <span className="absolute right-3.5 top-3 text-xs font-bold text-medium-gray">°R</span>
          </div>
        </div>
      </div>

      {/* Preset Thermodynamic Benchmarks */}
      <div className="space-y-2">
        <label className="text-xs font-bold text-medium-gray uppercase tracking-wider">
          Quick Thermal Benchmarks
        </label>
        <div className="flex flex-wrap gap-2">
          {[
            { label: 'Absolute Zero', val: -273.15 },
            { label: '-40 Parity', val: -40 },
            { label: 'Freezing Point (0°C)', val: 0 },
            { label: 'Room Temp (21°C)', val: 21 },
            { label: 'Human Body (37°C)', val: 37 },
            { label: 'Boiling Point (100°C)', val: 100 },
          ].map((preset) => (
            <button
              key={preset.label}
              onClick={() => setPreset(preset.val)}
              className="px-3 py-1.5 rounded-lg text-xs font-bold bg-neutral-100 dark:bg-neutral-900 border border-border dark:border-neutral-800 hover:border-[#FF5A00] text-charcoal dark:text-white hover:text-[#FF5A00] transition-colors"
            >
              {preset.label}
            </button>
          ))}
        </div>
      </div>

      {/* Synchronous Conversion Highlight Banner */}
      <div className="bg-gradient-to-br from-[#FF5A00]/10 via-white dark:via-[#080809] to-transparent border border-[#FF5A00]/30 rounded-2xl p-6 sm:p-8">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <span className="text-[10px] font-bold uppercase tracking-wider text-[#FF5A00] bg-[#FF5A00]/10 px-3 py-1 rounded-full border border-[#FF5A00]/20 mb-2 inline-block">
              Synchronized Temperature
            </span>
            <div className="text-3xl sm:text-4xl font-black text-charcoal dark:text-white tracking-tight">
              {celsius || '0'}°C = {fahrenheit || '0'}°F
            </div>
            <p className="text-xs text-medium-gray dark:text-neutral-400 mt-1">
              Absolute Scales: <strong className="text-purple-500">{kelvin || '0'} K</strong> • <strong className="text-amber-500">{rankine || '0'}°R</strong>
            </p>
          </div>

          <button
            onClick={copyResult}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#FF5A00] hover:bg-[#E65100] text-white text-xs font-bold transition-all shadow-xs shrink-0"
          >
            {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copied ? 'Copied' : 'Copy All Units'}</span>
          </button>
        </div>
      </div>
    </div>
  )
}
