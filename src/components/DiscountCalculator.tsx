'use client'

import React, { useState } from 'react'
import { Tag, Copy, Check, Sparkles } from 'lucide-react'

export default function DiscountCalculator() {
  const [originalPrice, setOriginalPrice] = useState<string>('120')
  const [discount1, setDiscount1] = useState<string>('25')
  const [discount2, setDiscount2] = useState<string>('10')
  const [taxRate, setTaxRate] = useState<string>('8')
  const [copied, setCopied] = useState(false)

  const computeDiscount = () => {
    const orig = parseFloat(originalPrice) || 0
    const d1 = parseFloat(discount1) || 0
    const d2 = parseFloat(discount2) || 0
    const tax = parseFloat(taxRate) || 0

    if (orig <= 0) return null

    // Step 1: primary discount
    const save1 = (orig * d1) / 100
    const priceAfter1 = orig - save1

    // Step 2: secondary stacked coupon on reduced price
    const save2 = (priceAfter1 * d2) / 100
    const priceAfter2 = priceAfter1 - save2

    const totalSaved = save1 + save2
    const effectiveDiscountPercent = (totalSaved / orig) * 100

    // Step 3: tax on discounted amount
    const taxAmount = (priceAfter2 * tax) / 100
    const finalPrice = priceAfter2 + taxAmount

    return {
      save1: parseFloat(save1.toFixed(2)),
      priceAfter1: parseFloat(priceAfter1.toFixed(2)),
      save2: parseFloat(save2.toFixed(2)),
      subtotalAfterDiscounts: parseFloat(priceAfter2.toFixed(2)),
      totalSaved: parseFloat(totalSaved.toFixed(2)),
      effectiveDiscountPercent: parseFloat(effectiveDiscountPercent.toFixed(1)),
      taxAmount: parseFloat(taxAmount.toFixed(2)),
      finalPrice: parseFloat(finalPrice.toFixed(2)),
    }
  }

  const result = computeDiscount()

  const copyResult = () => {
    if (!result) return
    navigator.clipboard.writeText(`Final Price: $${result.finalPrice} (Saved: $${result.totalSaved} / ${result.effectiveDiscountPercent}%)`)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="bg-white dark:bg-[#080809] border border-border dark:border-neutral-800 rounded-3xl p-6 sm:p-8 shadow-xl space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
        {/* Original Price */}
        <div className="space-y-2">
          <label className="text-xs font-bold text-charcoal dark:text-white uppercase tracking-wider">
            Original Price ($)
          </label>
          <input
            type="number"
            value={originalPrice}
            onChange={(e) => setOriginalPrice(e.target.value)}
            placeholder="120"
            className="w-full bg-neutral-50 dark:bg-neutral-900 border border-border dark:border-neutral-800 rounded-xl px-4 py-3 text-sm font-semibold focus:outline-none focus:border-[#FF5A00]"
          />
        </div>

        {/* Primary Discount */}
        <div className="space-y-2">
          <label className="text-xs font-bold text-charcoal dark:text-white uppercase tracking-wider">
            Primary Discount (%)
          </label>
          <div className="relative">
            <input
              type="number"
              value={discount1}
              onChange={(e) => setDiscount1(e.target.value)}
              placeholder="25"
              className="w-full bg-neutral-50 dark:bg-neutral-900 border border-border dark:border-neutral-800 rounded-xl px-4 py-3 text-sm font-semibold focus:outline-none focus:border-[#FF5A00]"
            />
            <span className="absolute right-3.5 top-3 text-xs font-bold text-medium-gray">%</span>
          </div>
        </div>

        {/* Stacked Coupon */}
        <div className="space-y-2">
          <label className="text-xs font-bold text-charcoal dark:text-white uppercase tracking-wider">
            Extra Coupon (%)
          </label>
          <div className="relative">
            <input
              type="number"
              value={discount2}
              onChange={(e) => setDiscount2(e.target.value)}
              placeholder="10"
              className="w-full bg-neutral-50 dark:bg-neutral-900 border border-border dark:border-neutral-800 rounded-xl px-4 py-3 text-sm font-semibold focus:outline-none focus:border-[#FF5A00]"
            />
            <span className="absolute right-3.5 top-3 text-xs font-bold text-medium-gray">%</span>
          </div>
        </div>

        {/* Tax */}
        <div className="space-y-2">
          <label className="text-xs font-bold text-charcoal dark:text-white uppercase tracking-wider">
            Sales Tax (%)
          </label>
          <div className="relative">
            <input
              type="number"
              value={taxRate}
              onChange={(e) => setTaxRate(e.target.value)}
              placeholder="8"
              className="w-full bg-neutral-50 dark:bg-neutral-900 border border-border dark:border-neutral-800 rounded-xl px-4 py-3 text-sm font-semibold focus:outline-none focus:border-[#FF5A00]"
            />
            <span className="absolute right-3.5 top-3 text-xs font-bold text-medium-gray">%</span>
          </div>
        </div>
      </div>

      {result && (
        <div className="space-y-6">
          {/* Final Price Banner */}
          <div className="bg-gradient-to-br from-[#FF5A00]/10 via-white dark:via-[#080809] to-transparent border border-[#FF5A00]/30 rounded-2xl p-6 sm:p-8">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#FF5A00] bg-[#FF5A00]/10 px-3 py-1 rounded-full border border-[#FF5A00]/20 mb-2 inline-block">
                  Final Checkout Price
                </span>
                <div className="text-4xl sm:text-5xl font-black text-charcoal dark:text-white tracking-tight">
                  ${result.finalPrice.toFixed(2)}
                </div>
                <p className="text-xs text-emerald-500 font-bold mt-1">
                  You Save: ${result.totalSaved.toFixed(2)} ({result.effectiveDiscountPercent}% effective total discount)
                </p>
              </div>

              <button
                onClick={copyResult}
                className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#FF5A00] hover:bg-[#E65100] text-white text-xs font-bold transition-all shadow-xs shrink-0"
              >
                {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? 'Copied' : 'Copy Deal Details'}</span>
              </button>
            </div>
          </div>

          {/* Breakdown cards */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="bg-neutral-50 dark:bg-neutral-900/60 border border-border dark:border-neutral-800 rounded-xl p-3.5 text-center">
              <div className="text-xs text-medium-gray">Initial Markdown</div>
              <div className="text-base font-bold text-emerald-500 mt-0.5">-${result.save1.toFixed(2)}</div>
            </div>
            <div className="bg-neutral-50 dark:bg-neutral-900/60 border border-border dark:border-neutral-800 rounded-xl p-3.5 text-center">
              <div className="text-xs text-medium-gray">Stacked Coupon</div>
              <div className="text-base font-bold text-emerald-500 mt-0.5">-${result.save2.toFixed(2)}</div>
            </div>
            <div className="bg-neutral-50 dark:bg-neutral-900/60 border border-border dark:border-neutral-800 rounded-xl p-3.5 text-center">
              <div className="text-xs text-medium-gray">Sales Tax ({taxRate}%)</div>
              <div className="text-base font-bold text-charcoal dark:text-white mt-0.5">+${result.taxAmount.toFixed(2)}</div>
            </div>
            <div className="bg-neutral-50 dark:bg-neutral-900/60 border border-border dark:border-neutral-800 rounded-xl p-3.5 text-center">
              <div className="text-xs text-medium-gray">Net Subtotal</div>
              <div className="text-base font-bold text-[#FF5A00] mt-0.5">${result.subtotalAfterDiscounts.toFixed(2)}</div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
