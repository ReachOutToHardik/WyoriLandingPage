import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Link Analytics — Real-Time Click Tracking & Insights',
  description: 'Track every click on your short links with real-time analytics. Geographic data, device breakdown, referrer tracking, UTM parameters, and exportable reports.',
  alternates: { canonical: 'https://wyori.app/link-analytics' },
  keywords: [
    'link analytics', 'click tracking', 'url analytics', 'link click counter',
    'short link analytics', 'link performance tracking', 'click analytics dashboard',
    'real time link tracking', 'link metrics', 'url click tracker',
    'link tracking tool', 'link statistics', 'url performance analytics',
  ],
}

export default function LinkAnalyticsPage() {
  return (
    <>
      <section className="py-24 md:py-32">
        <div className="max-w-7xl mx-auto px-6">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <p className="text-xs font-semibold text-orange uppercase tracking-widest mb-4">Link Analytics</p>
            <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight text-charcoal mb-5">
              Know exactly who<br />clicks your links
            </h1>
            <p className="text-lg text-medium-gray leading-relaxed">
              Real-time analytics for every link you create. Understand your audience with geographic, device, referrer, and time-based data.
            </p>
          </div>

          {/* Stats mockup */}
          <div className="max-w-3xl mx-auto mb-20 bg-white border border-border rounded-2xl p-6 md:p-8 shadow-[0_24px_48px_rgba(0,0,0,0.06)]">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
              {[
                { label: 'Total clicks', value: '48,291' },
                { label: 'Unique visitors', value: '31,847' },
                { label: 'Top country', value: 'India' },
                { label: 'Top device', value: 'Mobile 68%' },
              ].map((s) => (
                <div key={s.label} className="bg-light-gray rounded-xl p-4 text-center">
                  <div className="text-xl font-extrabold text-charcoal tracking-tight">{s.value}</div>
                  <div className="text-xs text-medium-gray mt-1">{s.label}</div>
                </div>
              ))}
            </div>
            <div className="h-32 bg-light-gray rounded-xl flex items-end justify-between px-4 pb-4 gap-1">
              {[40, 55, 35, 70, 85, 60, 90, 75, 95, 80, 65, 50].map((h, i) => (
                <div key={i} className="flex-1 bg-orange/20 rounded-t" style={{ height: `${h}%` }}>
                  <div className="w-full bg-orange rounded-t" style={{ height: '40%' }} />
                </div>
              ))}
            </div>
            <div className="flex justify-between mt-2 text-[10px] text-medium-gray px-2">
              <span>Jan</span><span>Feb</span><span>Mar</span><span>Apr</span><span>May</span><span>Jun</span>
              <span>Jul</span><span>Aug</span><span>Sep</span><span>Oct</span><span>Nov</span><span>Dec</span>
            </div>
          </div>

          {/* Data points */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-20">
            {[
              { title: 'Geographic data', desc: 'See clicks by country, city, and region. Understand where your audience is located worldwide.' },
              { title: 'Device & browser', desc: 'Mobile vs desktop breakdown, OS versions, and browser types. Optimize for your audience.' },
              { title: 'Referrer tracking', desc: 'Know exactly where traffic comes from — social media, email, websites, or direct.' },
              { title: 'Time-based insights', desc: 'Hourly, daily, and weekly click patterns. Find the best times to share content.' },
              { title: 'UTM parameters', desc: 'Auto-detect and report on UTM tags. Track campaign performance without extra setup.' },
              { title: 'Real-time dashboard', desc: 'Watch clicks happen live. No delay, no sampling. Every click counted instantly.' },
            ].map((f) => (
              <div key={f.title} className="bg-light-gray rounded-2xl p-7">
                <h3 className="text-base font-bold text-charcoal mb-2">{f.title}</h3>
                <p className="text-sm text-medium-gray leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>

          {/* Retention comparison */}
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="text-2xl md:text-3xl font-extrabold tracking-tight text-charcoal mb-8">Data retention by plan</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                { plan: 'Lite', retention: '7 days' },
                { plan: 'Core', retention: '30 days' },
                { plan: 'Plus', retention: '1 year' },
                { plan: 'Max', retention: 'Forever' },
              ].map((p) => (
                <div key={p.plan} className="border border-border rounded-xl p-5 text-center">
                  <div className="text-xs font-semibold text-medium-gray uppercase tracking-wide mb-2">{p.plan}</div>
                  <div className="text-lg font-extrabold text-charcoal">{p.retention}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-light-gray text-center">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-2xl md:text-4xl font-extrabold tracking-tight text-charcoal mb-4">Start tracking clicks today</h2>
          <p className="text-base text-medium-gray mb-8">Analytics included on every plan. Even the free one.</p>
          <Link href="/signup" className="inline-block px-8 py-3.5 bg-orange hover:bg-orange-hover text-white font-semibold rounded-xl transition-all">
            Get started free
          </Link>
        </div>
      </section>
    </>
  )
}
