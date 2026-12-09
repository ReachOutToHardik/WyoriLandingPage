import type { Metadata } from 'next'
import Link from 'next/link'
import { RechartsAnalyticsGraph } from '@/components/RechartsAnalyticsGraph'

export const metadata: Metadata = {
  // Link-shortener product page: kept reachable, but out of the index while Wyori focuses on tools
  robots: { index: false, follow: true },
  title: 'Link Analytics — Real-Time Click Tracking & Insights',
  description: 'Track every click on your short links with real-time analytics. Geographic data, device breakdown, referrer tracking, UTM parameters, and exportable reports.',
  alternates: { canonical: 'https://www.wyori.app/link-analytics' },
  keywords: [
    'link analytics', 'click tracking', 'url analytics', 'link click counter',
    'short link analytics', 'link performance tracking', 'click analytics dashboard',
    'real time link tracking', 'link metrics', 'url click tracker',
    'link tracking tool', 'link statistics', 'url performance analytics',
  ],
}

export default function LinkAnalyticsPage() {
  return (
    <div className="bg-[#000000] text-white min-h-screen">
      <section className="py-20 md:py-28 relative overflow-hidden">
        {/* Ambient Glow */}
        <div className="absolute top-10 left-1/2 -translate-x-1/2 w-[700px] h-[350px] bg-[#FF5A00]/10 rounded-full blur-[140px] pointer-events-none"></div>

        <div className="max-w-7xl mx-auto px-6 relative z-10">
          {/* Header */}
          <div className="max-w-3xl mx-auto text-center mb-16">
            <span className="text-[#FF5A00] font-bold text-[10px] uppercase tracking-wider bg-[#FF5A00]/10 px-3.5 py-1 rounded-full border border-[#FF5A00]/20">
              Link Analytics
            </span>
            <h1 className="text-4xl md:text-[56px] font-serif font-extrabold tracking-tight leading-[1.08] mt-4 mb-4 text-white">
              Know exactly who<br />clicks your links
            </h1>
            <p className="text-[15px] md:text-[16px] text-neutral-400 leading-relaxed max-w-xl mx-auto">
              Real-time analytics for every link you create. Understand your audience with geographic, device, referrer, and time-based data.
            </p>
          </div>

          {/* Interactive Bento Analytics Showcase */}
          <div className="max-w-5xl mx-auto mb-20">
            {/* Top Row: Metric Cards */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-5">
              <div className="bg-[#080809] border border-neutral-800 rounded-2xl p-6 group hover:border-[#FF5A00]/30 transition-all duration-300 shadow-xl">
                <span className="text-[11px] font-semibold text-neutral-400 uppercase tracking-wider block mb-1">Total Clicks</span>
                <div className="text-3xl md:text-4xl font-extrabold text-white tracking-tight font-mono">48,291</div>
                <span className="text-[11px] text-emerald-400 font-bold mt-2 inline-flex items-center gap-1">
                  ↑ +24.8% <span className="text-neutral-500 font-normal">vs last week</span>
                </span>
              </div>

              <div className="bg-[#080809] border border-neutral-800 rounded-2xl p-6 group hover:border-[#FF5A00]/30 transition-all duration-300 shadow-xl">
                <span className="text-[11px] font-semibold text-neutral-400 uppercase tracking-wider block mb-1">Unique Visitors</span>
                <div className="text-3xl md:text-4xl font-extrabold text-white tracking-tight font-mono">31,847</div>
                <span className="text-[11px] text-emerald-400 font-bold mt-2 inline-flex items-center gap-1">
                  ↑ +18.2% <span className="text-neutral-500 font-normal">unique IPs</span>
                </span>
              </div>

              <div className="bg-[#080809] border border-neutral-800 rounded-2xl p-6 group hover:border-[#FF5A00]/30 transition-all duration-300 shadow-xl">
                <span className="text-[11px] font-semibold text-neutral-400 uppercase tracking-wider block mb-1">Top Country</span>
                <div className="text-2xl md:text-3xl font-extrabold text-white tracking-tight flex items-center gap-2">
                  <svg className="w-6 h-6 text-[#FF5A00]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                    <circle cx="12" cy="12" r="10" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M2 12h20M12 2a15.3 15.3 0 014 10 15.3 15.3 0 01-4 10 15.3 15.3 0 01-4-10 15.3 15.3 0 014-10z" />
                  </svg>
                  India
                </div>
                <span className="text-[11px] text-neutral-400 mt-2 block">42.5% total traffic</span>
              </div>

              <div className="bg-[#080809] border border-neutral-800 rounded-2xl p-6 group hover:border-[#FF5A00]/30 transition-all duration-300 shadow-xl">
                <span className="text-[11px] font-semibold text-neutral-400 uppercase tracking-wider block mb-1">Top Device</span>
                <div className="text-2xl md:text-3xl font-extrabold text-white tracking-tight flex items-center gap-2">
                  <svg className="w-6 h-6 text-[#FF5A00]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                    <rect x="5" y="2" width="14" height="20" rx="2" ry="2" />
                    <line x1="12" y1="18" x2="12.01" y2="18" strokeWidth="3" />
                  </svg>
                  Mobile 68%
                </div>
                <span className="text-[11px] text-neutral-400 mt-2 block">iOS & Android</span>
              </div>
            </div>

            {/* Bottom Row: Bar Chart & Real-Time Stream Bento */}
            <div className="grid lg:grid-cols-3 gap-5">
              {/* Animated Column Bar Chart (Spans 2 Cols) */}
              <div className="bg-[#080809] border border-neutral-800 rounded-3xl p-7 lg:col-span-2 group hover:border-[#FF5A00]/30 transition-all duration-300 shadow-xl flex flex-col justify-between">
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <h3 className="text-lg font-extrabold text-white">Click Volume Trend</h3>
                    <p className="text-[12px] text-neutral-400">Monthly traffic distribution & peak campaign spikes</p>
                  </div>
                  <span className="text-[10px] font-mono text-[#FF5A00] bg-[#FF5A00]/10 border border-[#FF5A00]/20 px-2.5 py-1 rounded-lg font-bold">
                    LIVE UPDATE
                  </span>
                </div>

                <RechartsAnalyticsGraph />
              </div>

              {/* Real-time Click Stream Side Tile */}
              <div className="bg-[#080809] border border-neutral-800 rounded-3xl p-7 group hover:border-[#FF5A00]/30 transition-all duration-300 shadow-xl flex flex-col justify-between">
                <div>
                  <span className="text-[10px] font-bold text-[#FF5A00] uppercase tracking-wider block mb-1">Live Telemetry</span>
                  <h3 className="text-lg font-extrabold text-white mb-2">Real-Time Activity</h3>
                  <p className="text-[12px] text-neutral-400 leading-relaxed mb-5">Recent clicks logged across global edge nodes.</p>
                </div>

                <div className="space-y-2.5">
                  {[
                    { source: 'Twitter / X', loc: 'US', os: 'iOS', status: '200 OK' },
                    { source: 'LinkedIn', loc: 'IN', os: 'macOS', status: '200 OK' },
                    { source: 'Instagram Bio', loc: 'UK', os: 'Android', status: '200 OK' },
                  ].map((row, idx) => (
                    <div key={idx} className="bg-[#121215] border border-neutral-800/80 p-2.5 rounded-xl flex items-center justify-between text-[11.5px]">
                      <div>
                        <span className="font-semibold text-white block">{row.source}</span>
                        <span className="text-[10px] text-neutral-500 font-mono">{row.loc} • {row.os}</span>
                      </div>
                      <span className="text-emerald-400 font-mono text-[10px] font-bold bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
                        {row.status}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Pinterest-Style Bento Feature Cards */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5 mb-24 items-stretch">
            {[
              { title: 'Geographic data', desc: 'See clicks by country, city, and region. Understand where your audience is located worldwide.', tag: 'LOCATION', visual: '190+ Countries' },
              { title: 'Device & browser', desc: 'Mobile vs desktop breakdown, OS versions, and browser types. Optimize for your audience.', tag: 'HARDWARE', visual: '68% Mobile Traffic' },
              { title: 'Referrer tracking', desc: 'Know exactly where traffic comes from — social media, email, websites, or direct.', tag: 'ATTRIBUTION', visual: 'Twitter, IG, Email' },
              { title: 'Time-based insights', desc: 'Hourly, daily, and weekly click patterns. Find the best times to share content.', tag: 'TIMING', visual: 'Peak at 4 PM EST' },
              { title: 'UTM parameters', desc: 'Auto-detect and report on UTM tags. Track campaign performance without extra setup.', tag: 'CAMPAIGNS', visual: 'utm_source=campaign' },
              { title: 'Real-time dashboard', desc: 'Watch clicks happen live. No delay, no sampling. Every click counted instantly.', tag: 'TELEMETRY', visual: 'Sub-50ms Edge Sync' },
            ].map((f) => (
              <div key={f.title} className="bg-[#080809] border border-neutral-800 rounded-3xl p-7 flex flex-col justify-between group hover:border-[#FF5A00]/30 transition-all duration-300 shadow-xl">
                <div>
                  <span className="text-[10px] font-bold text-[#FF5A00] uppercase tracking-wider block mb-1">{f.tag}</span>
                  <h3 className="text-lg font-extrabold text-white mb-2">{f.title}</h3>
                  <p className="text-[13.5px] text-neutral-400 leading-relaxed mb-6">{f.desc}</p>
                </div>
                <div className="bg-[#121215] border border-neutral-800/80 rounded-xl p-3 text-[12px] font-mono font-bold text-neutral-300 text-center">
                  {f.visual}
                </div>
              </div>
            ))}
          </div>

          {/* Retention Comparison Grid */}
          <div className="max-w-4xl mx-auto text-center mb-24">
            <span className="text-[#FF5A00] font-bold text-[10px] uppercase tracking-wider bg-[#FF5A00]/10 px-3.5 py-1 rounded-full border border-[#FF5A00]/20 mb-3 inline-block">
              Data Policies
            </span>
            <h2 className="text-2xl md:text-3xl font-serif font-extrabold tracking-tight text-white mb-8">Data retention by plan</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                { plan: 'Lite', retention: '7 days' },
                { plan: 'Core', retention: '30 days' },
                { plan: 'Plus', retention: '1 year' },
                { plan: 'Max', retention: 'Forever' },
              ].map((p) => (
                <div key={p.plan} className="bg-[#080809] border border-neutral-800 rounded-2xl p-5 text-center group hover:border-[#FF5A00]/30 transition-all duration-300">
                  <div className="text-[10px] font-bold text-neutral-400 uppercase tracking-widest mb-2">{p.plan}</div>
                  <div className="text-xl font-extrabold text-white group-hover:text-[#FF5A00] transition-colors">{p.retention}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-neutral-950 text-center border-t border-neutral-800/80">
        <div className="max-w-4xl mx-auto px-6">
          <h2 className="text-3xl md:text-4xl font-serif font-extrabold tracking-tight text-white mb-4">Start tracking clicks today</h2>
          <p className="text-[15px] text-neutral-400 mb-8 max-w-md mx-auto">Analytics included on every plan. Even the free one.</p>
          <Link href="/coming-soon" className="inline-block px-8 py-3.5 bg-[#FF5A00] hover:bg-[#E65100] text-white font-bold rounded-xl transition-all shadow-[0_8px_20px_rgba(255,90,0,0.2)]">
            Get started free
          </Link>
        </div>
      </section>
    </div>
  )
}
