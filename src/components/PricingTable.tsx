'use client'

import Link from 'next/link'

const Check = () => (
  <svg width="18" height="18" viewBox="0 0 16 16" className="mx-auto text-emerald-400" fill="currentColor">
    <path d="M6.5 11.5L3 8l1-1 2.5 2.5L11 5l1 1-5.5 5.5z"/>
  </svg>
)

const Dash = () => <span className="text-neutral-600 dark:text-neutral-700 block text-center font-bold text-[16px]">—</span>

function renderCell(value: string | boolean | undefined) {
  if (value === true) return <Check />
  if (value === false) return <Dash />
  return <span className="text-[13px] font-bold text-center block text-neutral-800 dark:text-neutral-200">{value}</span>
}

export default function PricingTable({ comparisonSections }: { comparisonSections: any[] }) {
  return (
    <div className="space-y-16">
      {comparisonSections.map((section) => (
        <div key={section.title} className="space-y-4">
          {/* Category Heading Label */}
          <div className="flex items-center gap-3">
            <span className="h-6 w-1 bg-[#FF5A00] rounded-full"></span>
            <h3 className="text-lg font-extrabold text-neutral-900 dark:text-white tracking-tight">{section.title}</h3>
          </div>

          {/* Minimal table matrix rows */}
          <div className="overflow-hidden border border-neutral-200/80 dark:border-neutral-800/80 rounded-2xl bg-neutral-50/30 dark:bg-[#070708] shadow-sm">
            <div className="overflow-x-auto">
              <table className="w-full border-collapse">
                <thead>
                  <tr className="border-b border-neutral-200 dark:border-neutral-800 bg-neutral-100 dark:bg-neutral-900/40">
                    <th className="text-left px-6 py-4.5 text-[14px] font-extrabold text-neutral-800 dark:text-neutral-200 min-w-[240px]">Feature Matrix</th>
                    <th className="px-5 py-4.5 text-[14px] font-extrabold text-neutral-800 dark:text-neutral-200 text-center w-[110px]">Lite</th>
                    <th className="px-5 py-4.5 text-[14px] font-extrabold text-neutral-800 dark:text-neutral-200 text-center w-[110px]">Core</th>
                    <th className="px-5 py-4.5 text-[14.5px] font-extrabold text-[#FF5A00] text-center bg-[#FF5A00]/[0.08] dark:bg-[#FF5A00]/[0.03] border-x border-[#FF5A00]/20 w-[115px]">Plus</th>
                    <th className="px-5 py-4.5 text-[14px] font-extrabold text-neutral-800 dark:text-neutral-200 text-center w-[110px]">Max</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-neutral-200/70 dark:divide-neutral-800/50">
                  {section.rows.map((row: any, rIdx: number) => {
                    const rowBgClass = rIdx % 2 === 0 
                      ? "bg-white dark:bg-[#070708]" 
                      : "bg-neutral-50/50 dark:bg-[#0c0c0e]/30";
                    return (
                      <tr key={row.feature} className={`${rowBgClass} hover:bg-neutral-50/80 dark:hover:bg-neutral-900/10 transition-colors`}>
                        <td className="px-6 py-4 text-[13.5px] text-neutral-700 dark:text-neutral-300 font-semibold">
                          <div className="flex items-center gap-1.5">
                            {row.feature}
                            {row.tooltip && (
                              <span className="group relative cursor-help shrink-0">
                                <svg className="w-4 h-4 text-neutral-400 dark:text-neutral-500 hover:text-[#FF5A00] transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                                  <path strokeLinecap="round" strokeLinejoin="round" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                </svg>
                                <span className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-52 p-2 bg-neutral-900 text-white dark:bg-white dark:text-black text-[10.5px] rounded-lg shadow-lg opacity-0 pointer-events-none group-hover:opacity-100 transition-opacity duration-200 z-30 text-center font-normal leading-normal">
                                  {row.tooltip}
                                  <span className="absolute top-full left-1/2 -translate-x-1/2 border-4 border-transparent border-t-neutral-900 dark:border-t-white"></span>
                                </span>
                              </span>
                            )}
                          </div>
                        </td>
                        <td className="px-5 py-4 text-center">{renderCell(row.lite)}</td>
                        <td className="px-5 py-4 text-center">{renderCell(row.core)}</td>
                        <td className="px-5 py-4 text-center bg-[#FF5A00]/[0.015] dark:bg-[#FF5A00]/[0.005] border-x border-[#FF5A00]/10">{renderCell(row.plus)}</td>
                        <td className="px-5 py-4 text-center">{renderCell(row.max)}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      ))}

      {/* Global Footer Buttons Bar below comparison */}
      <div className="overflow-hidden border border-neutral-200/80 dark:border-neutral-800/80 rounded-2xl bg-neutral-100/50 dark:bg-neutral-900/20 shadow-sm max-w-5xl mx-auto p-4.5 flex flex-wrap items-center justify-around gap-4 text-center">
        <div>
          <span className="text-[14px] font-bold text-neutral-800 dark:text-white">Ready to choose?</span>
        </div>
        <div className="flex gap-3">
          <a href="https://dashboard.wyori.app/signup" className="text-[11.5px] font-extrabold text-neutral-800 dark:text-white border border-neutral-355 dark:border-neutral-700 rounded-lg px-4 py-2 hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-all bg-white dark:bg-[#070708]">Start free</a>
          <a href="https://dashboard.wyori.app/signup" className="text-[11.5px] font-extrabold text-white bg-neutral-900 dark:bg-neutral-100 dark:text-black rounded-lg px-4 py-2 hover:opacity-90 transition-all">Get Core</a>
          <a href="https://dashboard.wyori.app/signup" className="text-[11.5px] font-extrabold text-white bg-[#FF5A00] hover:bg-[#E65100] rounded-lg px-4 py-2 hover:opacity-90 transition-all">Get Plus</a>
          <a href="https://dashboard.wyori.app/signup" className="text-[11.5px] font-extrabold text-white bg-neutral-900 dark:bg-neutral-100 dark:text-black rounded-lg px-4 py-2 hover:opacity-90 transition-all">Get Max</a>
        </div>
      </div>
    </div>
  )
}
