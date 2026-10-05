'use client'

import { useState, useEffect } from 'react'

export default function DashboardMockup() {
  const [clicks, setClicks] = useState([
    { id: 1, slug: '/launch', country: 'US', device: 'Desktop', time: '9:09 PM', clicks: 1 },
    { id: 2, slug: '/pricing', country: 'India', device: 'Mobile', time: '7:27 PM', clicks: 1 },
  ])
  const [totalClicks, setTotalClicks] = useState(2)

  // Live click simulation matching user's real-time dashboard feel
  useEffect(() => {
    const slugs = ['/launch', '/pricing', '/api-docs', '/docs', '/setup']
    const countries = ['India', 'US', 'Germany', 'Singapore', 'UK', 'Canada']
    const devices = ['Desktop', 'Mobile', 'Tablet']

    const timer = setInterval(() => {
      const now = new Date()
      const timeString = now.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' })
      
      setClicks(prev => {
        const newClick = {
          id: Date.now(),
          slug: slugs[Math.floor(Math.random() * slugs.length)],
          country: countries[Math.floor(Math.random() * countries.length)],
          device: devices[Math.floor(Math.random() * devices.length)],
          time: timeString,
          clicks: 1,
        }
        return [newClick, ...prev].slice(0, 4)
      })
      setTotalClicks(prev => prev + 1)
    }, 4000)

    return () => clearInterval(timer)
  }, [])

  return (
    <div className="w-full bg-white dark:bg-[#0D0D0E] border border-border/80 dark:border-white/[0.08] rounded-2xl shadow-[0_20px_40px_-15px_rgba(0,0,0,0.05),0_1px_3px_rgba(0,0,0,0.02)] overflow-hidden text-left text-charcoal">
      {/* Top Navbar Chrome */}
      <div className="flex items-center gap-2 px-5 py-3 border-b border-border/60 dark:border-white/[0.06] bg-light-gray/40 dark:bg-white/[0.01]">
        <div className="flex gap-1.5 shrink-0">
          <div className="w-2.5 h-2.5 rounded-full bg-[#FF5F57]"></div>
          <div className="w-2.5 h-2.5 rounded-full bg-[#FFBD2E]"></div>
          <div className="w-2.5 h-2.5 rounded-full bg-[#28CA41]"></div>
        </div>
        <div className="flex-1 flex justify-center">
          <div className="bg-white dark:bg-[#161618] border border-border dark:border-white/[0.08] rounded-lg px-4 py-1 text-[11px] text-medium-gray font-mono select-none">
            app.wyori.app/dashboard
          </div>
        </div>
      </div>

      <div className="flex min-h-[500px] text-xs">
        {/* Left Sidebar Mockup */}
        <aside className="w-[180px] border-r border-border dark:border-white/[0.06] bg-[#FCFCFC] dark:bg-[#09090A] p-4 flex flex-col justify-between shrink-0 hidden sm:flex select-none">
          <div className="space-y-6">
            <div className="flex items-center gap-1.5 px-1">
              <span className="text-[15px] font-extrabold tracking-tight text-charcoal">Wyori</span>
              <span className="text-[#FF5A00] font-black text-sm">.</span>
            </div>
            
            <button className="w-full bg-charcoal dark:bg-white/[0.08] hover:bg-black dark:hover:bg-white/[0.12] text-white py-2 rounded-lg font-semibold text-[11px] transition-all flex items-center justify-center gap-1">
              <span>+</span> Create Link
            </button>

            <div>
              <div className="text-[9px] font-bold text-medium-gray uppercase tracking-wider mb-2 px-1">Main</div>
              <nav className="space-y-1">
                {[
                  { 
                    name: 'Overview', 
                    active: true, 
                    icon: (
                      <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M4 6a2 2 0 012-2h2a2 2 0 012 2v4a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v4a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
                      </svg>
                    ) 
                  },
                  { 
                    name: 'Links', 
                    icon: (
                      <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
                      </svg>
                    ) 
                  },
                  { 
                    name: 'Analytics', 
                    icon: (
                      <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2h2a2 2 0 002-2zm10 0V5a2 2 0 00-2-2h-2a2 2 0 00-2 2v14a2 2 0 002 2h2a2 2 0 002-2z" />
                      </svg>
                    ) 
                  },
                  { 
                    name: 'QR Codes', 
                    icon: (
                      <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v1m6 11h2m-6 0h-2v4m0-11v3m0 0h.01M12 12h4.01M16 20h4M4 12h4m12 0h.01M5 8h2a1 1 0 001-1V5a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1zm12 0h2a1 1 0 001-1V5a1 1 0 00-1-1h-2a1 1 0 00-1 1v2a1 1 0 001 1zM5.01 16h2a1 1 0 001-1v-2a1 1 0 00-1-1h-2a1 1 0 00-1 1v2a1 1 0 001 1z" />
                      </svg>
                    ) 
                  },
                ].map((item) => (
                  <div
                    key={item.name}
                    className={`flex items-center gap-2 px-2.5 py-2 rounded-lg cursor-pointer transition-colors ${
                      item.active ? 'bg-[#FF5A00]/5 dark:bg-[#FF5A00]/10 text-[#FF5A00] font-semibold' : 'text-medium-gray hover:bg-light-gray/60 dark:hover:bg-white/[0.03]'
                    }`}
                  >
                    <span>{item.icon}</span>
                    <span>{item.name}</span>
                  </div>
                ))}
              </nav>
            </div>

            <div>
              <div className="text-[9px] font-bold text-medium-gray uppercase tracking-wider mb-2 px-1">Tools</div>
              <nav className="space-y-1">
                {[
                  { 
                    name: 'Domains', 
                    icon: (
                      <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
                      </svg>
                    ) 
                  },
                  { 
                    name: 'Team', 
                    icon: (
                      <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                      </svg>
                    ) 
                  },
                  { 
                    name: 'API Keys', 
                    icon: (
                      <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M15 7a2 2 0 012 2m-3.414-1.414A2 2 0 1119 13V15a1 1 0 01-1 1h-2a1 1 0 01-1-1v-2a1 1 0 01-1-1h-2a1 0 00-1 1v4a1 1 0 01-1 1H5a1 1 0 01-1-1v-4a5 5 0 019.049-2.927z" />
                      </svg>
                    ) 
                  },
                  { 
                    name: 'Settings', 
                    icon: (
                      <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" /><circle cx="12" cy="12" r="3" />
                      </svg>
                    ) 
                  },
                ].map((item) => (
                  <div
                    key={item.name}
                    className="flex items-center gap-2 px-2.5 py-2 rounded-lg text-medium-gray hover:bg-light-gray/60 dark:hover:bg-white/[0.03] cursor-pointer transition-colors"
                  >
                    <span>{item.icon}</span>
                    <span>{item.name}</span>
                  </div>
                ))}
              </nav>
            </div>
          </div>

          <div className="flex items-center gap-2 pt-4 border-t border-border/60 dark:border-white/[0.06]">
            <div className="w-7 h-7 rounded-full bg-orange-light dark:bg-[#FF5A00]/10 text-[#FF5A00] font-bold flex items-center justify-center text-[10px]">
              HJ
            </div>
            <div>
              <div className="font-semibold text-charcoal text-[11px] leading-tight">Hardik Joshi</div>
              <div className="text-[9px] text-medium-gray">Lite Plan</div>
            </div>
          </div>
        </aside>

        {/* Dashboard Main Content */}
        <main className="flex-1 p-5 md:p-6 bg-[#FAFAFA] dark:bg-[#121214] overflow-hidden">
          {/* Top Bar info */}
          <div className="flex items-center justify-between mb-6 border-b border-border/40 dark:border-white/[0.06] pb-4 select-none">
            <div>
              <div className="text-[10px] text-medium-gray uppercase tracking-wider">Overview</div>
              <div className="text-[13px] font-bold text-charcoal">Good evening, Hardik</div>
            </div>
            <div className="flex items-center gap-2">
              <div className="bg-white dark:bg-[#161618] border border-border dark:border-white/[0.06] rounded-lg px-2.5 py-1 text-[10px] text-medium-gray font-mono">
                ⌘K search
              </div>
              <div className="w-6 h-6 rounded-full bg-white dark:bg-[#161618] border border-border dark:border-white/[0.06] flex items-center justify-center text-medium-gray">
                <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
                </svg>
              </div>
            </div>
          </div>

          {/* Metric Cards row */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5 mb-6">
            {[
              { label: 'Total Links', val: '4', change: '2 active' },
              { label: 'Total Clicks', val: totalClicks.toString(), change: '+3 today' },
              { label: 'Active Links', val: '4', change: '100% active' },
              { label: 'Avg CTR', val: '14.5%', change: 'Healthy' },
            ].map((card) => (
              <div key={card.label} className="bg-white dark:bg-[#161618] border border-border/60 dark:border-white/[0.06] rounded-xl p-4 shadow-sm flex flex-col justify-between">
                <div>
                  <div className="text-[10px] font-semibold text-medium-gray uppercase tracking-wider mb-1">{card.label}</div>
                  <div className="text-xl font-bold tracking-tight text-charcoal">{card.val}</div>
                </div>
                <div className="text-[9px] font-medium text-medium-gray mt-1.5">{card.change}</div>
              </div>
            ))}
          </div>

          {/* Graph Section */}
          <div className="bg-white dark:bg-[#161618] border border-border/60 dark:border-white/[0.06] rounded-xl p-4 shadow-sm mb-6 select-none">
            <div className="flex items-center justify-between mb-4">
              <span className="font-bold text-charcoal text-[11px]">Click Activity</span>
              <span className="text-[9px] text-medium-gray bg-light-gray dark:bg-white/[0.04] px-2 py-0.5 rounded">Last 14 days</span>
            </div>
            
            {/* Click Activity Line Graph */}
            <div className="relative h-28 w-full flex items-end">
              {/* Fake grid lines */}
              <div className="absolute inset-0 flex flex-col justify-between pointer-events-none opacity-20">
                <div className="border-b border-dashed border-charcoal w-full h-0"></div>
                <div className="border-b border-dashed border-charcoal w-full h-0"></div>
                <div className="border-b border-dashed border-charcoal w-full h-0"></div>
              </div>

              {/* Chart SVG */}
              <svg className="w-full h-full text-[#FF5A00]" viewBox="0 0 400 100" preserveAspectRatio="none">
                <defs>
                  <linearGradient id="chartGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#FF5A00" stopOpacity="0.15" />
                    <stop offset="100%" stopColor="#FF5A00" stopOpacity="0.0" />
                  </linearGradient>
                </defs>
                {/* Area path */}
                <path d="M0 80 Q 80 50 160 70 T 320 30 T 400 20 L 400 100 L 0 100 Z" fill="url(#chartGrad)"></path>
                {/* Stroke path */}
                <path d="M0 80 Q 80 50 160 70 T 320 30 T 400 20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"></path>
              </svg>
            </div>
            <div className="flex justify-between text-[9px] text-[#A3A3A3] mt-2 font-mono">
              <span>Jul 12</span>
              <span>Jul 14</span>
              <span>Jul 16</span>
            </div>
          </div>

          {/* Bottom Grid */}
          <div className="grid md:grid-cols-2 gap-4">
            {/* Recent Click Table */}
            <div className="bg-white dark:bg-[#161618] border border-border/60 dark:border-white/[0.06] rounded-xl p-4 shadow-sm">
              <div className="flex items-center justify-between mb-3 border-b border-border/40 dark:border-white/[0.06] pb-2">
                <span className="font-bold text-charcoal text-[11px]">Recent Clicks</span>
                <span className="text-[9px] text-green-500 font-medium flex items-center gap-1">
                  <span className="w-1 h-1 rounded-full bg-green-500 animate-pulse"></span>Live
                </span>
              </div>
              <div className="space-y-2">
                {clicks.map((c) => (
                  <div key={c.id} className="flex items-center justify-between py-1 border-b border-border/30 dark:border-white/[0.04] last:border-0">
                    <div>
                      <div className="font-semibold text-charcoal">{c.slug}</div>
                      <div className="text-[9px] text-medium-gray">{c.country} · {c.device}</div>
                    </div>
                    <span className="text-[9px] text-medium-gray font-mono">{c.time}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Top Links list */}
            <div className="bg-white dark:bg-[#161618] border border-border/60 dark:border-white/[0.06] rounded-xl p-4 shadow-sm flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-3 border-b border-border/40 dark:border-white/[0.06] pb-2">
                  <span className="font-bold text-charcoal text-[11px]">Top Links</span>
                  <span className="text-[9px] text-medium-gray cursor-pointer hover:text-charcoal transition-colors">View all →</span>
                </div>
                <div className="space-y-2">
                  {[
                    { slug: '/mywebsite', dest: 'https://www.radicwebs.tech', clicks: '142' },
                    { slug: '/setup', dest: 'https://docs.wyori.app/setup', clicks: '89' },
                    { slug: '/pricing', dest: 'https://www.wyori.app/pricing', clicks: '54' },
                  ].map((l) => (
                    <div key={l.slug} className="flex items-center justify-between py-1 border-b border-border/30 dark:border-white/[0.04] last:border-0">
                      <div>
                        <div className="font-semibold text-charcoal">{l.slug}</div>
                        <div className="text-[9px] text-[#A3A3A3] overflow-hidden text-ellipsis max-w-[120px] whitespace-nowrap">{l.dest}</div>
                      </div>
                      <span className="text-[10px] font-bold text-charcoal bg-light-gray dark:bg-white/[0.04] px-2 py-0.5 rounded font-mono">{l.clicks}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}
