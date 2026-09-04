'use client'

import React, { useState, useEffect } from 'react'
import { ArrowLeftRight, Copy, Check, RefreshCw } from 'lucide-react'

// Robust fallback rates against USD (base = USD: 1.0)
const FALLBACK_RATES: Record<string, number> = {
  USD: 1.0,
  EUR: 0.92,
  GBP: 0.79,
  INR: 83.5,
  CAD: 1.36,
  AUD: 1.52,
  JPY: 154.2,
  CHF: 0.91,
  CNY: 7.24,
  SGD: 1.35,
  AED: 3.67,
  SAR: 3.75,
  NZD: 1.66,
  BRL: 5.42,
  ZAR: 18.25,
  MXN: 18.15,
  SEK: 10.55,
  NOK: 10.72,
  KRW: 1380.0,
  TRY: 33.10,
  HKD: 7.81,
  THB: 36.4,
  MYR: 4.71,
  IDR: 16250.0,
  PHP: 58.5,
  PKR: 278.5,
  BDT: 117.0,
  PLN: 3.96,
  DKK: 6.87,
  ILS: 3.72,
}

const CURRENCY_NAMES: Record<string, string> = {
  USD: 'US Dollar ($)',
  EUR: 'Euro (€)',
  GBP: 'British Pound (£)',
  INR: 'Indian Rupee (₹)',
  CAD: 'Canadian Dollar (C$)',
  AUD: 'Australian Dollar (A$)',
  JPY: 'Japanese Yen (¥)',
  CHF: 'Swiss Franc (CHF)',
  CNY: 'Chinese Yuan (¥)',
  SGD: 'Singapore Dollar (S$)',
  AED: 'UAE Dirham (AED)',
  SAR: 'Saudi Riyal (SAR)',
  NZD: 'New Zealand Dollar (NZ$)',
  BRL: 'Brazilian Real (R$)',
  ZAR: 'South African Rand (R)',
  MXN: 'Mexican Peso (Mex$)',
  SEK: 'Swedish Krona (kr)',
  NOK: 'Norwegian Krone (kr)',
  KRW: 'South Korean Won (₩)',
  TRY: 'Turkish Lira (₺)',
  HKD: 'Hong Kong Dollar (HK$)',
  THB: 'Thai Baht (฿)',
  MYR: 'Malaysian Ringgit (RM)',
  IDR: 'Indonesian Rupiah (Rp)',
  PHP: 'Philippine Peso (₱)',
  PKR: 'Pakistani Rupee (₨)',
  BDT: 'Bangladeshi Taka (৳)',
  PLN: 'Polish Zloty (zł)',
  DKK: 'Danish Krone (kr)',
  ILS: 'Israeli Shekel (₪)',
}

export default function CurrencyConverter() {
  const [rates, setRates] = useState<Record<string, number>>(FALLBACK_RATES)
  const [baseCurrency, setBaseCurrency] = useState<string>('USD')
  const [targetCurrency, setTargetCurrency] = useState<string>('EUR')
  const [amount, setAmount] = useState<string>('100')
  const [copied, setCopied] = useState(false)
  const [lastUpdated, setLastUpdated] = useState<string>('Live wholesale rates')

  useEffect(() => {
    // Attempt to fetch fresh live rates
    fetch('https://open.er-api.com/v6/latest/USD')
      .then((res) => res.json())
      .then((data) => {
        if (data && data.rates) {
          setRates((prev) => ({ ...prev, ...data.rates }))
          if (data.time_last_update_utc) {
            setLastUpdated(new Date(data.time_last_update_utc).toLocaleDateString())
          }
        }
      })
      .catch(() => {
        // Silently use robust fallbacks
      })
  }, [])

  const swapCurrencies = () => {
    const temp = baseCurrency
    setBaseCurrency(targetCurrency)
    setTargetCurrency(temp)
  }

  const computeConversion = () => {
    const amt = parseFloat(amount) || 0
    const baseRate = rates[baseCurrency] || 1
    const targetRate = rates[targetCurrency] || 1

    if (amt <= 0) return null

    // Convert via USD anchor
    const amountInUSD = amt / baseRate
    const converted = amountInUSD * targetRate
    const singleRate = targetRate / baseRate
    const inverseRate = baseRate / targetRate

    return {
      converted: parseFloat(converted.toFixed(2)),
      singleRate: parseFloat(singleRate.toFixed(4)),
      inverseRate: parseFloat(inverseRate.toFixed(4)),
    }
  }

  const result = computeConversion()

  const copyResult = () => {
    if (!result) return
    navigator.clipboard.writeText(`${amount} ${baseCurrency} = ${result.converted} ${targetCurrency}`)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="bg-white dark:bg-[#080809] border border-border dark:border-neutral-800 rounded-3xl p-6 sm:p-8 shadow-xl space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-7 gap-3 items-end">
        {/* Amount */}
        <div className="sm:col-span-2 space-y-2">
          <label className="text-xs font-bold text-charcoal dark:text-white uppercase tracking-wider">
            Amount
          </label>
          <input
            type="number"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder="100"
            className="w-full bg-neutral-50 dark:bg-neutral-900 border border-border dark:border-neutral-800 rounded-xl px-4 py-3 text-sm font-semibold focus:outline-none focus:border-[#FF5A00]"
          />
        </div>

        {/* From Currency */}
        <div className="sm:col-span-2 space-y-2">
          <label className="text-xs font-bold text-charcoal dark:text-white uppercase tracking-wider">
            From Currency
          </label>
          <select
            value={baseCurrency}
            onChange={(e) => setBaseCurrency(e.target.value)}
            className="w-full bg-neutral-50 dark:bg-neutral-900 border border-border dark:border-neutral-800 rounded-xl px-3 py-3 text-sm font-semibold focus:outline-none focus:border-[#FF5A00]"
          >
            {Object.keys(rates).sort().map((code) => (
              <option key={code} value={code}>
                {code} — {CURRENCY_NAMES[code] || code}
              </option>
            ))}
          </select>
        </div>

        {/* Swap Button */}
        <div className="sm:col-span-1 flex justify-center pb-1">
          <button
            onClick={swapCurrencies}
            title="Swap currencies"
            className="p-3 rounded-xl bg-neutral-100 dark:bg-neutral-900 border border-border dark:border-neutral-800 hover:border-[#FF5A00] text-charcoal dark:text-white hover:text-[#FF5A00] transition-colors"
          >
            <ArrowLeftRight className="w-4 h-4" />
          </button>
        </div>

        {/* To Currency */}
        <div className="sm:col-span-2 space-y-2">
          <label className="text-xs font-bold text-charcoal dark:text-white uppercase tracking-wider">
            To Currency
          </label>
          <select
            value={targetCurrency}
            onChange={(e) => setTargetCurrency(e.target.value)}
            className="w-full bg-neutral-50 dark:bg-neutral-900 border border-border dark:border-neutral-800 rounded-xl px-3 py-3 text-sm font-semibold focus:outline-none focus:border-[#FF5A00]"
          >
            {Object.keys(rates).sort().map((code) => (
              <option key={code} value={code}>
                {code} — {CURRENCY_NAMES[code] || code}
              </option>
            ))}
          </select>
        </div>
      </div>

      {result && (
        <div className="space-y-6">
          {/* Main Converted Output */}
          <div className="bg-gradient-to-br from-[#FF5A00]/10 via-white dark:via-[#080809] to-transparent border border-[#FF5A00]/30 rounded-2xl p-6 sm:p-8">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#FF5A00] bg-[#FF5A00]/10 px-3 py-1 rounded-full border border-[#FF5A00]/20 mb-2 inline-block">
                  Mid-Market Conversion
                </span>
                <div className="text-3xl sm:text-5xl font-black text-charcoal dark:text-white tracking-tight">
                  {result.converted.toLocaleString(undefined, { minimumFractionDigits: 2 })} <span className="text-lg sm:text-2xl font-bold text-[#FF5A00]">{targetCurrency}</span>
                </div>
                <p className="text-xs text-medium-gray dark:text-neutral-400 mt-2">
                  1 {baseCurrency} = {result.singleRate} {targetCurrency} • 1 {targetCurrency} = {result.inverseRate} {baseCurrency}
                </p>
              </div>

              <button
                onClick={copyResult}
                className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#FF5A00] hover:bg-[#E65100] text-white text-xs font-bold transition-all shadow-xs shrink-0"
              >
                {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? 'Copied' : 'Copy Exchange'}</span>
              </button>
            </div>
          </div>

          {/* Quick Denomination Conversion Table */}
          <div className="border border-border dark:border-neutral-800 rounded-2xl overflow-hidden">
            <div className="bg-neutral-50 dark:bg-neutral-900 px-4 py-2.5 border-b border-border dark:border-neutral-800 text-xs font-bold text-charcoal dark:text-white flex items-center justify-between">
              <span>Quick Conversion Multiples</span>
              <span className="text-[10px] text-medium-gray font-normal">{lastUpdated}</span>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 divide-x divide-y sm:divide-y-0 divide-border dark:divide-neutral-800">
              {[1, 10, 100, 1000].map((unit) => (
                <div key={unit} className="p-3 text-center">
                  <div className="text-xs text-medium-gray">{unit} {baseCurrency}</div>
                  <div className="text-sm font-bold text-charcoal dark:text-white mt-0.5">
                    {(unit * result.singleRate).toLocaleString(undefined, { maximumFractionDigits: 2 })} {targetCurrency}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
