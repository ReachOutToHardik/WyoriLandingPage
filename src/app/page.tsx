import Link from 'next/link'
import type { Metadata } from 'next'
import {
  PricingCalculator,
  AnimatedCounter,
  FadeInOnScroll,
  TypingText,
} from '@/components/Interactive'
import PricingSection from '@/components/PricingSection'
import DashboardMockup from '@/components/DashboardMockup'
import EdgeBentoGlobe from '@/components/EdgeBentoGlobe'
import BrandsMarquee from '@/components/BrandsMarquee'

export const metadata: Metadata = {
  title: 'Wyori — Short Links That Drive Growth | URL Shortener & Link Management',
  description: 'The link management platform for modern teams. Create branded short links, dynamic QR codes, custom domains, and track every click with real-time analytics. Free to start.',
  alternates: { canonical: 'https://wyori.app' },
}

export default function HomePage() {
  return (
    <div className="relative overflow-hidden antialiased">
      {/* Decorative Grid Background (Sleek developer aesthetic) */}
      <div className="absolute inset-0 -z-10 bg-transparent">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808006_1px,transparent_1px),linear-gradient(to_bottom,#80808006_1px,transparent_1px)] bg-[size:16px_16px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]"></div>
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-gradient-to-b from-[#FF5A00]/5 to-transparent rounded-full blur-[100px] pointer-events-none"></div>
      </div>

      {/* Hero Section (Notus layout inspired, refined sizing & margins) */}
      <section className="relative pt-16 md:pt-24 pb-16 md:pb-24">
        <div className="max-w-7xl mx-auto px-6 text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FF5A00]/5 border border-[#FF5A00]/10 text-[#FF5A00] text-[11px] font-semibold tracking-wider uppercase mb-6 animate-fade-in">
            <span className="w-1.5 h-1.5 rounded-full bg-[#FF5A00] animate-pulse"></span>
            The Link Intelligence Platform
          </div>

          {/* Heading (Adjusted sizes and tracking to prevent squashing) */}
          <h1 className="text-[34px] md:text-[52px] lg:text-[62px] font-serif font-extrabold tracking-tight leading-[1.08] text-charcoal max-w-4xl mx-auto mb-6">
            Shorten, track, and brand your <br className="hidden md:block" />
            <span className="text-[#FF5A00]">
              <TypingText texts={['short links', 'QR codes', 'custom domains', 'click analytics']} />
            </span>
          </h1>

          {/* Subtitle (Reduced size and adjusted max-width for better reading flow) */}
          <p className="text-[15px] md:text-[17px] text-medium-gray max-w-xl mx-auto mb-8 leading-[1.6]">
            Empowering developers, marketing agencies, and scaling businesses to run trusted short URLs, dynamic QR codes, and real-time click tracking at the edge.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-row items-center justify-center gap-3 max-w-xs mx-auto mb-8">
            <Link href="/coming-soon" className="flex-1 px-5 py-3 bg-charcoal hover:opacity-90 text-white dark:text-[#0D0D0E] font-semibold rounded-xl transition-all hover:-translate-y-0.5 hover:shadow-md text-[13px] flex items-center justify-center gap-1.5">
              Start building
              <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 16 16" stroke="currentColor" strokeWidth="2"><path d="M3 8h10M9 4l4 4-4 4"/></svg>
            </Link>
            <Link href="#pricing" className="flex-1 px-5 py-3 text-charcoal font-medium rounded-xl transition-all text-[13px] bg-card-bg hover:bg-light-gray border border-border shadow-sm flex items-center justify-center">
              View pricing
            </Link>
          </div>

          {/* Rated badge */}
          <div className="flex items-center justify-center gap-1.5 text-[11px] text-medium-gray font-medium mb-12">
            <div className="flex text-[#FF5A00]">
              {[1, 2, 3, 4, 5].map((s) => (
                <svg key={s} className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/></svg>
              ))}
            </div>
            <span>·</span>
            <span>Used by 10,000+ creators & brands</span>
          </div>

          {/* Interactive Browser Mockup (Widescreen layout for realistic dashboard scale) */}
          <div className="max-w-7xl mx-auto relative px-6">
            <div className="absolute inset-0 bg-[#FF5A00]/5 rounded-3xl blur-xl -z-10 pointer-events-none"></div>
            <DashboardMockup />
          </div>
        </div>
      </section>

      {/* Trust Logo Wall / Marquee */}
      <BrandsMarquee />

      {/* Value Propositions */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <span className="text-[#FF5A00] font-bold text-[10px] uppercase tracking-wider bg-[#FF5A00]/5 px-3 py-1 rounded-full border border-[#FF5A00]/10">Features</span>
            <h2 className="text-2xl md:text-[36px] font-serif font-extrabold tracking-tight leading-[1.15] text-charcoal mt-3 mb-4">
              Branded links built for conversion
            </h2>
            <p className="text-[14px] md:text-[15px] text-medium-gray leading-relaxed max-w-lg mx-auto">
              Generic links cause marketing blindspots. Wyori packages edge-powered redirects, customizable dynamic QR codes, and analytics in one clean suite.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-5">
            {[
              {
                number: '01',
                title: 'Custom Domains',
                desc: 'Configure custom domains easily. Boost click rates by brand association and build visual trust with audiences.',
                stat: '34%',
                statLabel: 'average CTR increase',
              },
              {
                number: '02',
                title: 'Vector QR Codes',
                desc: 'Export flexible vector QR codes. Seamlessly bridge print-to-digital campaigns with real-time scan metrics.',
                stat: 'Real-time',
                statLabel: 'scan analytics tracking',
              },
              {
                number: '03',
                title: 'Team Workspaces',
                desc: 'Collaborate with your marketing team or clients. Share custom domains, link tags, and custom roles.',
                stat: '5 → 1',
                statLabel: 'point solutions replaced',
              },
            ].map((item) => (
              <FadeInOnScroll key={item.number} className="group relative bg-card-bg border border-border/70 rounded-2xl p-6 hover:border-[#FF5A00]/30 hover:shadow-md transition-all duration-300">
                <span className="text-[10px] font-bold text-[#FF5A00] tracking-wider">{item.number}</span>
                <h3 className="text-[16px] font-bold text-charcoal mt-2 mb-1.5">{item.title}</h3>
                <p className="text-[13px] text-medium-gray leading-relaxed mb-4">{item.desc}</p>
                <div className="pt-4 border-t border-border/40">
                  <span className="text-xl font-extrabold text-charcoal tracking-tight">{item.stat}</span>
                  <span className="block text-[10px] text-medium-gray mt-0.5">{item.statLabel}</span>
                </div>
              </FadeInOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* Developer Features Bento Grid */}
      <section className="py-16 md:py-24 bg-neutral-950 text-white relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-[#FF5A00]/5 rounded-full blur-[100px] pointer-events-none"></div>

        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <span className="text-[#FF5A00] font-bold text-[10px] uppercase tracking-wider bg-[#FF5A00]/10 px-3 py-1 rounded-full border border-[#FF5A00]/20">Built for Growth</span>
            <h2 className="text-2xl md:text-[36px] font-serif font-extrabold tracking-tight leading-[1.15] mt-3 mb-4">
              Everything you need to grow your brand
            </h2>
            <p className="text-[14px] text-[#A3A3A3] leading-relaxed max-w-md mx-auto">
              Create fast, trusted short links that stand out, track real-time audience analytics, and automate your daily workflow.
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-5 items-stretch">
            {/* Edge Node Card with 3D Globe */}
            <EdgeBentoGlobe />

            {/* Custom Domain Card */}
            <div className="bg-white/[0.02] border border-white/[0.06] rounded-2xl p-6 backdrop-blur-sm flex flex-col justify-between relative overflow-hidden group hover:border-[#FF5A00]/30 transition-all duration-300 shadow-[inset_0_1px_1px_rgba(255,255,255,0.02)] h-full min-h-[215px]">
              <div className="absolute top-0 right-0 w-[120px] h-[120px] bg-[#FF5A00]/5 rounded-full blur-[40px] pointer-events-none"></div>
              <div>
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-9 h-9 rounded-xl bg-[#FF5A00]/10 flex items-center justify-center shadow-[inset_0_1px_1px_rgba(255,90,0,0.2)]">
                    <svg className="w-4 h-4 text-[#FF5A00]" fill="none" viewBox="0 0 20 20" stroke="currentColor" strokeWidth="2"><circle cx="10" cy="10" r="8"/><path d="M2 10h16M10 2a12 12 0 014 8 12 12 0 01-4 8 12 12 0 01-4-8 12 12 0 014-8z"/></svg>
                  </div>
                  <h3 className="text-[16px] font-bold text-white tracking-tight">Your Brand, Your Trust</h3>
                </div>
                <p className="text-[13px] text-[#A3A3A3] leading-relaxed mb-6">
                  Use your own custom domain names (like <code className="text-white bg-white/5 px-1 py-0.5 rounded font-mono text-xs">go.yourbrand.com</code>) to look professional and boost trust.
                </p>
              </div>
              <div className="space-y-2 relative z-10">
                {['links.brand.com', 'go.startup.io'].map((d) => (
                  <div key={d} className="flex items-center justify-between bg-black/30 border border-white/[0.03] rounded-lg px-3 py-2 text-[11px] font-mono text-[#A3A3A3] transition-all group-hover:border-white/[0.08]">
                    <span>{d}</span>
                    <span className="text-green-400 font-medium flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></span>Secure & Active
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="grid lg:grid-cols-3 gap-5 mt-5 items-stretch">
            {/* Dashboard Cutout Bento Card */}
            <div className="bg-white/[0.02] border border-white/[0.06] rounded-2xl p-6 backdrop-blur-sm lg:col-span-2 text-white overflow-hidden h-[360px] relative group hover:border-[#FF5A00]/30 transition-all duration-300 shadow-[inset_0_1px_1px_rgba(255,255,255,0.02)]">
              <div className="absolute top-0 left-1/3 w-[250px] h-[150px] bg-[#FF5A00]/5 rounded-full blur-[80px] pointer-events-none"></div>
              <div className="mb-4 relative z-10">
                <h3 className="text-[16px] font-bold text-white tracking-tight">Your Complete Link Hub</h3>
                <p className="text-[11px] text-[#A3A3A3] mt-0.5 max-w-lg">Create custom short links, design dynamic QR codes, and see where your audience is coming from on a clean dashboard built for simplicity.</p>
              </div>
              <div className="absolute top-[85px] left-6 right-6 h-[400px] overflow-hidden rounded-t-xl opacity-75 group-hover:opacity-100 group-hover:translate-y-[-8px] transition-all duration-500 shadow-2xl border border-white/[0.04]">
                <div className="pointer-events-none scale-[0.82] origin-top">
                  <DashboardMockup />
                </div>
              </div>
            </div>

            {/* API Integration Card */}
            <div className="bg-white/[0.02] border border-white/[0.06] rounded-2xl p-6 backdrop-blur-sm flex flex-col justify-between relative overflow-hidden group hover:border-[#FF5A00]/30 transition-all duration-300 shadow-[inset_0_1px_1px_rgba(255,255,255,0.02)] h-[360px]">
              <div className="absolute bottom-0 right-0 w-[120px] h-[120px] bg-blue-500/5 rounded-full blur-[40px] pointer-events-none"></div>
              <div>
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-9 h-9 rounded-xl bg-[#FF5A00]/10 flex items-center justify-center shadow-[inset_0_1px_1px_rgba(255,90,0,0.2)]">
                    <span className="text-[#FF5A00] font-mono font-bold text-xs">&#123;&#125;</span>
                  </div>
                  <h3 className="text-[16px] font-bold text-white tracking-tight">Automations Made Simple</h3>
                </div>
                <p className="text-[13px] text-[#A3A3A3] leading-relaxed mb-6">
                  Connect your daily apps. Automatically shorten URLs when publishing posts, and sync results instantly.
                </p>
              </div>
              <div className="bg-black/30 border border-white/[0.03] rounded-xl p-4 md:p-5 font-mono text-[12px] md:text-[13px] leading-relaxed text-[#A3A3A3] transition-all group-hover:border-white/[0.08] relative z-10 mb-2">
                <div><span className="text-[#737373]">const</span> link = <span className="text-[#737373]">await</span> wyori.<span className="text-[#FF5A00]">create</span>({`{`}</div>
                <div className="pl-4">url: <span className="text-green-400">'https://site.com'</span>,</div>
                <div className="pl-4">slug: <span className="text-green-400">'launch'</span></div>
                <div>{`}`})</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Simple 3-step walk-through */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <span className="text-[#FF5A00] font-bold text-[10px] uppercase tracking-wider bg-[#FF5A00]/5 px-3 py-1 rounded-full border border-[#FF5A00]/10">Workflow</span>
            <h2 className="text-2xl md:text-[36px] font-serif font-extrabold tracking-tight leading-[1.15] text-charcoal mt-3 mb-4">
              Three steps. Fast setup.
            </h2>
            <p className="text-[14px] text-medium-gray leading-relaxed max-w-md mx-auto">
              Get short links configured in under 30 seconds. No onboarding required.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {[
              { step: '1', title: 'Paste long URL', desc: 'Paste your destination URL. Add tracking params.', visual: 'https://site.com/promo?utm_source=twitter' },
              { step: '2', title: 'Pick branding', desc: 'Select your CNAME domain and customize slug.', visual: 'go.brand.com/spring-sale' },
              { step: '3', title: 'Measure results', desc: 'Aggregate real-time device and referrer logs.', visual: '42,912 clicks · 84 countries' },
            ].map((s) => (
              <div key={s.step} className="text-center">
                <div className="w-10 h-10 rounded-full bg-[#FF5A00] text-white flex items-center justify-center text-[13px] font-bold mx-auto mb-4 shadow-[0_3px_8px_rgba(255,90,0,0.15)]">{s.step}</div>
                <h3 className="text-[15px] font-bold text-charcoal mb-1">{s.title}</h3>
                <p className="text-[13px] text-medium-gray leading-relaxed mb-3">{s.desc}</p>
                <div className="bg-light-gray rounded-xl px-3 py-2 text-[11px] font-mono text-[#FF5A00] border border-border/30 select-none overflow-hidden text-ellipsis whitespace-nowrap">{s.visual}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Statistics Grid (Adjusted values & sizing to fit nicely) */}
      <section className="py-16 md:py-24 bg-light-gray/20 border-y border-border/80">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <span className="text-[#FF5A00] font-bold text-[10px] uppercase tracking-wider bg-[#FF5A00]/5 px-3 py-1 rounded-full border border-[#FF5A00]/10">Metrics</span>
            <h2 className="text-2xl md:text-[36px] font-serif font-extrabold tracking-tight text-charcoal mt-3">Platform scale</h2>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { value: 2.4, label: 'Links created', sub: 'and redirecting daily', suffix: 'M+' },
              { value: 180, label: 'Clicks tracked', sub: 'zero service downtime', suffix: 'M+' },
              { value: 42, label: 'Average redirect', sub: 'global edge nodes', suffix: 'ms' },
              { value: 10, label: 'Active teams', sub: 'across 90 countries', suffix: 'k+' },
            ].map((stat) => (
              <div key={stat.label} className="bg-card-bg border border-border/70 rounded-2xl p-5 text-center shadow-sm hover:shadow-md transition-all duration-300">
                <div className="text-[26px] md:text-[32px] font-bold text-[#FF5A00] tracking-tight mb-1">
                  <AnimatedCounter target={stat.value} suffix={stat.suffix} />
                </div>
                <div className="text-[12.5px] font-semibold text-charcoal mb-0.5">{stat.label}</div>
                <div className="text-[10.5px] text-medium-gray">{stat.sub}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Competitor Comparison Matrix (Redesigned with Premium Design System) */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <span className="text-[#FF5A00] font-bold text-[10px] uppercase tracking-wider bg-[#FF5A00]/5 px-3 py-1 rounded-full border border-[#FF5A00]/10">Comparison</span>
            <h2 className="text-2xl md:text-[36px] font-serif font-extrabold tracking-tight text-charcoal mt-3 mb-3">
              How Wyori compares
            </h2>
            <p className="text-[14px] text-medium-gray max-w-sm mx-auto">Compare redirection limits and developer analytics directly.</p>
          </div>

          <div className="overflow-hidden border border-border/70 rounded-3xl bg-card-bg shadow-[0_16px_48px_-12px_rgba(0,0,0,0.05)] dark:shadow-[0_16px_48px_-12px_rgba(0,0,0,0.3)] backdrop-blur-sm">
            <div className="overflow-x-auto">
              <table className="w-full border-collapse">
                <thead>
                  <tr className="border-b border-border bg-light-gray/40 dark:bg-white/[0.01]">
                    <th className="text-left px-5 py-4 text-[13px] font-bold text-charcoal">Feature Matrix</th>
                    <th className="px-5 py-4 text-[13px] font-extrabold text-[#FF5A00] text-center bg-[#FF5A00]/5 border-x border-[#FF5A00]/10 relative">
                      <div className="absolute top-0 left-0 right-0 h-1 bg-[#FF5A00]"></div>
                      Wyori
                    </th>
                    <th className="px-5 py-4 text-[13px] font-bold text-medium-gray text-center">Bitly</th>
                    <th className="px-5 py-4 text-[13px] font-bold text-medium-gray text-center">Dub.co</th>
                    <th className="px-5 py-4 text-[13px] font-bold text-medium-gray text-center">Short.io</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border/40">
                  {[
                    { feature: 'Free Plan Link Limit', wyori: '50/mo', bitly: '10/mo', dubco: '25/mo', shortio: '50/mo' },
                    { feature: 'Unlimited Clicks (All plans)', wyori: true, bitly: false, dubco: true, shortio: true },
                    { feature: 'Custom Domain SSL cost', wyori: 'Included', bitly: '$35/mo+', dubco: 'Included', shortio: 'Included' },
                    { feature: 'Redirect Latency (Global)', wyori: '42ms', bitly: '~140ms', dubco: '38ms', shortio: '~85ms' },
                    { feature: 'Real-time Geo & Device Data', wyori: true, bitly: 'Paid only', dubco: true, shortio: true },
                    { feature: 'Vector QR Code export', wyori: true, bitly: 'Paid only', dubco: true, shortio: false },
                    { feature: 'Custom Slugs (Free)', wyori: true, bitly: false, dubco: true, shortio: true },
                    { feature: 'Webhooks & Event payloads', wyori: true, bitly: 'Paid only', dubco: true, shortio: true },
                    { feature: 'Custom UTM Parameter builder', wyori: true, bitly: true, dubco: true, shortio: true },
                  ].map((row) => (
                    <tr key={row.feature} className="hover:bg-light-gray/10 dark:hover:bg-white/[0.01] transition-colors group">
                      <td className="px-5 py-4 text-[13px] font-semibold text-charcoal">{row.feature}</td>
                      {[row.wyori, row.bitly, row.dubco, row.shortio].map((val, i) => (
                        <td key={i} className={`px-5 py-4 text-[13px] text-center ${i === 0 ? 'bg-[#FF5A00]/[0.02] border-x border-[#FF5A00]/10 font-bold text-charcoal' : 'text-medium-gray'}`}>
                          {val === true ? (
                            <div className="flex items-center justify-center">
                              <svg className="w-5 h-5 text-emerald-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="3">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                              </svg>
                            </div>
                          ) : val === false ? (
                            <div className="flex items-center justify-center">
                              <svg className="w-4 h-4 text-neutral-300 dark:text-neutral-700" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                              </svg>
                            </div>
                          ) : (
                            <span className={i === 0 ? 'text-[#FF5A00] font-semibold' : ''}>{val}</span>
                          )}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      <section id="pricing" className="py-16 md:py-24 bg-light-gray/20 border-t border-border">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <span className="text-[#FF5A00] font-bold text-[10px] uppercase tracking-wider bg-[#FF5A00]/5 px-3 py-1 rounded-full border border-[#FF5A00]/10">Pricing</span>
            <h2 className="text-2xl md:text-[36px] font-serif font-extrabold tracking-tight text-charcoal mt-3 mb-3">Choose your Pricing Plan</h2>
            <p className="text-[14px] text-medium-gray max-w-md mx-auto">Get started with our flexible pricing plans designed to scale with your business needs.</p>
          </div>

          {/* Pricing Cards (Spanning full width across 4 columns) */}
          <div className="w-full">
            <PricingSection />
          </div>
        </div>
      </section>

      {/* Trust Testimonials */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <span className="text-[#FF5A00] font-bold text-[10px] uppercase tracking-wider bg-[#FF5A00]/5 px-3 py-1 rounded-full border border-[#FF5A00]/10">Testimonials</span>
            <h2 className="text-2xl md:text-[36px] font-serif font-extrabold tracking-tight text-charcoal mt-3">Adopted by scaling teams</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-5">
            {[
              { quote: "We migrated our analytics from Bitly to Wyori. Edge redirection resolution was a noticeable drop in redirect lag for our campaigns.", name: 'Priya S.', role: 'Growth Lead, D2C Commerce', avatar: 'PS' },
              { quote: "Integrating programmatic short link generation was incredibly clean. Custom webhooks trigger our analytical pipelines seamlessly.", name: 'Arjun M.', role: 'CTO, SaaS Platforms', avatar: 'AM' },
              { quote: "Creating separate workspaces per client and assigning custom domains has drastically simplified agency link reporting.", name: 'Riya K.', role: 'Managing Partner, Agency Labs', avatar: 'RK' },
            ].map((t) => (
              <div key={t.name} className="bg-card-bg border border-border/70 rounded-2xl p-6 flex flex-col justify-between shadow-sm">
                <div>
                  <div className="flex mb-3 text-[#FF5A00]">
                    {[1,2,3,4,5].map((s) => (
                      <svg key={s} className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/></svg>
                    ))}
                  </div>
                  <p className="text-[13.5px] text-dark-gray leading-relaxed mb-5">&ldquo;{t.quote}&rdquo;</p>
                </div>
                <div className="flex items-center gap-3.5 pt-4 border-t border-border/60">
                  <div className="w-8 h-8 rounded-full bg-light-gray flex items-center justify-center text-[10px] font-bold text-dark-gray">{t.avatar}</div>
                  <div>
                    <div className="text-[12.5px] font-semibold text-charcoal">{t.name}</div>
                    <div className="text-[10.5px] text-medium-gray">{t.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Expandable FAQs */}
      <section className="py-16 md:py-24 bg-light-gray/40 border-t border-border">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-2xl md:text-[36px] font-serif font-extrabold tracking-tight text-charcoal">Frequently asked questions</h2>
          </div>
          <div className="space-y-0 divide-y divide-border/60">
            {[
              { q: 'Is there a limit to how many clicks my links can receive?', a: 'No. Every single plan — including the free Lite tier — supports unlimited link clicks. We only limit the number of short links you can create per month.' },
              { q: 'How do custom domains work with SSL?', a: 'Once you point your domain\'s CNAME to our redirect edge servers, we automatically provision and maintain a secure Let\'s Encrypt SSL certificate for you. Zero manual setup required.' },
              { q: 'What happens to my links if I downgrade or cancel?', a: 'Your short URLs will never expire or be deleted. Even if you downgrade to the free Lite plan, all previously created links remain active and resolve globally.' },
              { q: 'Can I export my link click analytics?', a: 'Yes. Plus, Max, and Enterprise plans support full data export in CSV format, or programmatically querying logs directly via our REST API.' },
            ].map((faq) => (
              <details key={faq.q} className="group py-4">
                <summary className="flex items-center justify-between cursor-pointer list-none">
                  <h4 className="text-[14px] font-semibold text-charcoal pr-4">{faq.q}</h4>
                  <span className="w-6.5 h-6.5 rounded-full bg-white border border-border group-open:bg-[#FF5A00] group-open:border-[#FF5A00] flex items-center justify-center shrink-0 transition-all">
                    <svg className="w-3 h-3 text-medium-gray transition-transform group-open:rotate-45 group-open:text-white" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="2">
                      <line x1="7" y1="2" x2="7" y2="12" />
                      <line x1="2" y1="7" x2="12" y2="7" />
                    </svg>
                  </span>
                </summary>
                <p className="text-[13px] text-medium-gray leading-relaxed mt-2 pr-8">{faq.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Call To Action */}
      <section className="py-20 md:py-28 relative overflow-hidden bg-neutral-950 text-white text-center">
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[250px] bg-[#FF5A00]/10 rounded-full blur-[90px] pointer-events-none"></div>

        <div className="relative max-w-5xl mx-auto px-6 z-10">
          <h2 className="text-2xl md:text-[44px] font-serif font-extrabold tracking-tight mb-5 leading-[1.1]">
            Build branded short URLs today
          </h2>
          <p className="text-[14px] md:text-[15px] text-[#A3A3A3] mb-8 max-w-sm mx-auto">
            Get started with 50 links per month free. Build, measure, and scale with Wyori.
          </p>
          <Link href="/coming-soon" className="group inline-flex items-center gap-1.5 px-7 py-3.5 bg-[#FF5A00] hover:bg-[#E65100] text-white font-semibold rounded-xl transition-all hover:-translate-y-0.5 hover:shadow-[0_8px_20px_rgba(255,90,0,0.2)] text-[14px]">
            Reserve your waitlist spot
            <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 16 16" stroke="currentColor" strokeWidth="2"><path d="M3 8h10M9 4l4 4-4 4"/></svg>
          </Link>
          <div className="flex flex-wrap items-center justify-center gap-6 mt-6 text-[12px] md:text-[13px] font-medium text-white/80">
            <span className="flex items-center gap-1.5 bg-white/[0.06] border border-white/10 px-3 py-1 rounded-full">
              <svg className="w-3.5 h-3.5 text-[#22c55e]" fill="currentColor" viewBox="0 0 16 16"><path d="M6.5 11.5L3 8l1-1 2.5 2.5L11 5l1 1-5.5 5.5z"/></svg>
              No credit card needed
            </span>
            <span className="flex items-center gap-1.5 bg-white/[0.06] border border-white/10 px-3 py-1 rounded-full">
              <svg className="w-3.5 h-3.5 text-[#22c55e]" fill="currentColor" viewBox="0 0 16 16"><path d="M6.5 11.5L3 8l1-1 2.5 2.5L11 5l1 1-5.5 5.5z"/></svg>
              Unlimited clicks
            </span>
          </div>
        </div>
      </section>
    </div>
  )
}
