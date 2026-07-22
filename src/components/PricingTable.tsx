'use client'

import { useState } from 'react'
import Link from 'next/link'

const Check = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" className="mx-auto" fill="#FF5A00">
    <path d="M6.5 11.5L3 8l1-1 2.5 2.5L11 5l1 1-5.5 5.5z"/>
  </svg>
)

const Dash = () => <span className="text-[#DDD] dark:text-neutral-700 block text-center font-medium">—</span>

function renderCell(value: string | boolean | undefined) {
  if (value === true) return <Check />
  if (value === false) return <Dash />
  return <span className="text-[12px] font-bold text-center block text-charcoal dark:text-white">{value}</span>
}

export default function PricingTable({ comparisonSections }: { comparisonSections: any[] }) {
  const [activeTab, setActiveTab] = useState(0)

  return (
    <div className="space-y-6">
      {/* Category Tabs Bar */}
      <div className="flex flex-wrap justify-center gap-1.5 p-1 bg-light-gray dark:bg-white/[0.02] border border-border dark:border-white/[0.06] rounded-2xl max-w-3xl mx-auto">
        {comparisonSections.map((section, idx) => (
          <button
            key={section.title}
            onClick={() => setActiveTab(idx)}
            className={`px-4 py-2 text-[12.5px] font-bold rounded-xl transition-all duration-200 cursor-pointer ${
              activeTab === idx
                ? 'bg-white dark:bg-neutral-800 text-charcoal dark:text-white shadow-sm border border-border/10'
                : 'text-medium-gray hover:text-charcoal dark:hover:text-white'
            }`}
          >
            {section.title}
          </button>
        ))}
      </div>

      {/* Modern Card Table Layout */}
      <div className="overflow-hidden border border-border dark:border-white/[0.08] rounded-3xl bg-card-bg shadow-[0_16px_48px_-12px_rgba(0,0,0,0.04)] dark:shadow-[0_16px_48px_-12px_rgba(0,0,0,0.4)]">
        <div className="overflow-x-auto">
          <table className="w-full border-collapse">
            <thead>
              <tr className="border-b border-border dark:border-white/[0.08] bg-light-gray/40 dark:bg-white/[0.01]">
                <th className="text-left px-6 py-4 text-[13px] font-bold text-charcoal dark:text-white min-w-[240px]">
                  {comparisonSections[activeTab].title} Features
                </th>
                <th className="px-5 py-4 text-[13px] font-bold text-charcoal dark:text-white text-center w-[110px]">Lite</th>
                <th className="px-5 py-4 text-[13px] font-bold text-charcoal dark:text-white text-center w-[110px]">Core</th>
                <th className="px-5 py-4 text-[13px] font-extrabold text-[#FF5A00] text-center bg-[#FF5A00]/[0.03] border-x border-[#FF5A00]/10 relative w-[115px]">
                  <div className="absolute top-0 left-0 right-0 h-1 bg-[#FF5A00]"></div>
                  Plus
                </th>
                <th className="px-5 py-4 text-[13px] font-bold text-charcoal dark:text-white text-center w-[110px]">Max</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border/40 dark:divide-white/[0.04]">
              {comparisonSections[activeTab].rows.map((row: any) => (
                <tr key={row.feature} className="hover:bg-light-gray/10 dark:hover:bg-white/[0.01] transition-colors">
                  <td className="px-6 py-4 text-[13px] text-charcoal dark:text-white font-semibold">
                    <div className="flex items-center gap-1.5">
                      {row.feature}
                      {row.tooltip && (
                        <span className="group relative cursor-help shrink-0">
                          <svg className="w-3.5 h-3.5 text-medium-gray/50 hover:text-[#FF5A00] transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                          </svg>
                          <span className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-48 p-2 bg-[#1A1A1A] text-white dark:bg-neutral-900 dark:text-white text-[10px] rounded-lg shadow-lg opacity-0 pointer-events-none group-hover:opacity-100 transition-opacity duration-200 z-30 text-center font-normal leading-normal">
                            {row.tooltip}
                            <span className="absolute top-full left-1/2 -translate-x-1/2 border-4 border-transparent border-t-[#1A1A1A] dark:border-t-neutral-900"></span>
                          </span>
                        </span>
                      )}
                    </div>
                  </td>
                  <td className="px-5 py-4 text-center">{renderCell(row.lite)}</td>
                  <td className="px-5 py-4 text-center">{renderCell(row.core)}</td>
                  <td className="px-5 py-4 text-center bg-[#FF5A00]/[0.01] border-x border-[#FF5A00]/5">{renderCell(row.plus)}</td>
                  <td className="px-5 py-4 text-center">{renderCell(row.max)}</td>
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr className="border-t border-border dark:border-white/[0.08] bg-light-gray/20 dark:bg-white/[0.01]">
                <td className="px-6 py-5"></td>
                <td className="px-5 py-5 text-center">
                  <Link href="/signup" className="inline-block text-[11px] font-bold text-charcoal dark:text-white border border-border dark:border-white/[0.12] rounded-lg px-3 py-1.5 hover:bg-light-gray dark:hover:bg-white/[0.05] transition-all">Start free</Link>
                </td>
                <td className="px-5 py-5 text-center">
                  <Link href="/signup" className="inline-block text-[11px] font-bold text-white bg-charcoal dark:bg-neutral-800 rounded-lg px-3 py-1.5 hover:opacity-90 transition-all">Get Core</Link>
                </td>
                <td className="px-5 py-5 text-center bg-[#FF5A00]/[0.02] border-x border-[#FF5A00]/10">
                  <Link href="/signup" className="inline-block text-[11px] font-bold text-white bg-[#FF5A00] hover:bg-[#E65100] rounded-lg px-3 py-1.5 hover:scale-[1.02] transition-all shadow-[0_4px_12px_rgba(255,90,0,0.15)]">Get Plus</Link>
                </td>
                <td className="px-5 py-5 text-center">
                  <Link href="/signup" className="inline-block text-[11px] font-bold text-white bg-charcoal dark:bg-neutral-800 rounded-lg px-3 py-1.5 hover:opacity-90 transition-all">Get Max</Link>
                </td>
              </tr>
            </tfoot>
          </table>
        </div>
      </div>
    </div>
  )
}
