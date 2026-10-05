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
import { Spotlight } from '@/components/ui/Spotlight'
import { InteractiveShortenerHero } from '@/components/InteractiveShortenerHero'

export const metadata: Metadata = {
  title: 'Wyori  - Free URL Shortener, Link Tracker & Custom Branded Domains',
  description: 'Free URL shortener with real-time link tracker analytics, custom branded domains, QR codes, and team workspaces. Better than Bitly. No signup needed to start.',
  alternates: { canonical: 'https://www.wyori.app' },
  keywords: [
    'url shortener',
    'free url shortener',
    'link tracker',
    'link shortener',
    'branded short links',
    'custom domain url shortener',
    'url shortener with analytics',
    'bitly alternative',
    'short link tracker',
    'click tracker',
    'link analytics',
    'short url',
    'custom short links',
    'qr code generator',
    'url shortener india',
    'free link shortener',
    'url shortener no signup',
    'link management platform',
    'best url shortener 2025',
    'shorten url free',
  ],
}

export default function HomePage() {
  return (
    <div className="relative overflow-hidden antialiased">
      {/* Aceternity Spotlight Cursor Light */}
      <Spotlight className="hidden dark:md:block" />

      {/* Decorative SVG Glow + Noisy/Dithered Texture Background */}
      <div className="absolute inset-0 -z-10 overflow-hidden pointer-events-none">
        {/* SVG Radial Glow */}
        <svg
          className="absolute top-[-10%] left-1/2 -translate-x-1/2 w-[1000px] h-[650px] opacity-70 dark:opacity-50 blur-[80px]"
          viewBox="0 0 1000 650"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <ellipse cx="500" cy="250" rx="380" ry="200" fill="url(#hero-glow-grad)" />
          <defs>
            <radialGradient id="hero-glow-grad" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(500 250) rotate(90) scale(200 380)">
              <stop stopColor="#FF5A00" stopOpacity="0.45" />
              <stop offset="0.5" stopColor="#FF5A00" stopOpacity="0.15" />
              <stop offset="1" stopColor="#FF5A00" stopOpacity="0" />
            </radialGradient>
          </defs>
        </svg>

        {/* SVG Noise / Dither Texture Filter Overlay */}
        <svg className="absolute inset-0 w-full h-full opacity-[0.06] dark:opacity-[0.12] mix-blend-overlay">
          <filter id="noiseFilter">
            <feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="3" stitchTiles="stitch" />
            <feColorMatrix type="saturate" values="0" />
          </filter>
          <rect width="100%" height="100%" filter="url(#noiseFilter)" />
        </svg>

        {/* Grid pattern overlay */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808008_1px,transparent_1px),linear-gradient(to_bottom,#80808008_1px,transparent_1px)] bg-[size:24px_24px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]"></div>
      </div>

      {/* Hero Section */}
      <section className="relative pt-16 md:pt-24 pb-16 md:pb-24">
        <div className="max-w-7xl mx-auto px-6 text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FF5A00]/5 border border-[#FF5A00]/10 text-[#FF5A00] text-[11px] font-semibold tracking-wider uppercase mb-6 animate-fade-in">
            <span className="w-1.5 h-1.5 rounded-full bg-[#FF5A00] animate-pulse"></span>
            The Link Intelligence Platform
          </div>

          {/* Heading */}
          <h1 className="text-[34px] md:text-[52px] lg:text-[62px] font-serif font-extrabold tracking-tight leading-[1.08] text-charcoal dark:text-white max-w-4xl mx-auto mb-6">
            Shorten, track, and brand your <br className="hidden md:block" />
            <span className="text-[#FF5A00]">
              <TypingText texts={['short links', 'QR codes', 'custom domains', 'click analytics']} />
            </span>
          </h1>

          {/* Subtitle */}
          <p className="text-[15.5px] md:text-[18px] text-medium-gray dark:text-neutral-400 max-w-xl mx-auto mb-6 leading-[1.6]">
            Create, share, and track branded short links that look professional and help you understand exactly who is clicking your content.
          </p>

          {/* Interactive URL Shortener Hero Component */}
          <InteractiveShortenerHero />
          {/* Rated badge */}
          <div className="flex items-center justify-center gap-1.5 text-[11px] text-medium-gray font-medium my-6">
            <div className="flex text-[#FF5A00]">
              {[1, 2, 3, 4, 5].map((s) => (
                <svg key={s} className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/></svg>
              ))}
            </div>
            <span>·</span>
            <span>Used by 10,000+ creators & brands</span>
          </div>

          {/* Interactive Browser Mockup */}
          <div className="max-w-7xl mx-auto relative px-6 mt-10">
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
      {/* Features Bento Grid (Pinterest / Masonry Style) */}
      <section className="py-20 md:py-28 bg-white dark:bg-[#000000] text-charcoal dark:text-white border-t border-border dark:border-neutral-800/40 relative overflow-hidden transition-colors">
        {/* Glow Effects */}
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[700px] h-[350px] bg-[#FF5A00]/5 rounded-full blur-[120px] pointer-events-none"></div>

        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <span className="text-[#FF5A00] font-bold text-[10px] uppercase tracking-wider bg-[#FF5A00]/10 px-3.5 py-1 rounded-full border border-[#FF5A00]/20">
              Advanced Capabilities
            </span>
            <h2 className="text-3xl md:text-[44px] font-serif font-extrabold tracking-tight leading-[1.12] mt-4 mb-4">
              Smart redirection & edge intelligence
            </h2>
            <p className="text-[15px] text-medium-gray dark:text-[#A3A3A3] leading-relaxed max-w-lg mx-auto">
              Every link works smarter. Route traffic based on device OS, country, or app store with near-zero latency.
            </p>
          </div>

          {/* Pinterest-style Masonry Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5 items-stretch">
            
            {/* Tile 1: Dashboard Interactive Preview (Spanning 2 columns) */}
            <div className="bg-card-bg border border-border dark:border-neutral-800 rounded-3xl p-7 flex flex-col justify-between group hover:border-[#FF5A00]/30 transition-all duration-300 shadow-xl lg:col-span-2 overflow-hidden relative min-h-[380px]">
              <div className="mb-4 relative z-10">
                <span className="text-[10px] font-bold text-[#FF5A00] uppercase tracking-wider block mb-1">Unified Control</span>
                <h3 className="text-[20px] font-extrabold text-charcoal dark:text-white tracking-tight">Your Complete Link Hub</h3>
                <p className="text-[13px] text-medium-gray dark:text-[#A3A3A3] mt-1 max-w-lg leading-relaxed">Create custom short links, design dynamic QR codes, and view real-time audience metrics on a clean dashboard built for simplicity.</p>
              </div>
              <div className="relative mt-3 h-[240px] overflow-hidden rounded-xl opacity-90 group-hover:opacity-100 transition-all duration-500 w-full">
                <div className="pointer-events-none scale-[0.62] sm:scale-[0.72] md:scale-[0.78] lg:scale-[0.82] origin-top-left w-[130%]">
                  <DashboardMockup />
                </div>
                {/* Dark/Light Gradient Fade from bottom */}
                <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-white dark:from-[#080809] via-white/80 dark:via-[#080809]/80 to-transparent pointer-events-none z-20"></div>
              </div>
            </div>

            {/* Tile 2: Device Targeting */}
            <div className="bg-card-bg border border-border dark:border-neutral-800 rounded-3xl p-7 flex flex-col justify-between group hover:border-[#FF5A00]/30 transition-all duration-300 shadow-xl min-h-[380px]">
              <div>
                <span className="text-[10px] font-bold text-[#FF5A00] uppercase tracking-wider block mb-1">Smart Routing</span>
                <h3 className="text-[18px] font-extrabold text-charcoal dark:text-white mb-2 tracking-tight">Device Targeting</h3>
                <p className="text-[13px] text-medium-gray dark:text-[#A3A3A3] leading-relaxed mb-6">
                  Automatically send iOS users to App Store, Android users to Google Play, and desktop visitors to your main website.
                </p>
              </div>

              {/* Visual Demo Box */}
              <div className="space-y-2.5 bg-light-gray dark:bg-[#121215] border border-border dark:border-neutral-800/80 rounded-2xl p-4">
                <div className="flex items-center justify-between text-[12px] bg-white dark:bg-black/50 p-2.5 rounded-xl border border-border dark:border-white/[0.04]">
                  <span className="flex items-center gap-2 font-medium text-charcoal dark:text-neutral-200">iPhone OS</span>
                  <span className="text-[#FF5A00] font-mono text-[11px] font-bold">App Store →</span>
                </div>
                <div className="flex items-center justify-between text-[12px] bg-white dark:bg-black/50 p-2.5 rounded-xl border border-border dark:border-white/[0.04]">
                  <span className="flex items-center gap-2 font-medium text-charcoal dark:text-neutral-200">Android OS</span>
                  <span className="text-green-600 dark:text-green-400 font-mono text-[11px] font-bold">Google Play →</span>
                </div>
                <div className="flex items-center justify-between text-[12px] bg-white dark:bg-black/50 p-2.5 rounded-xl border border-border dark:border-white/[0.04]">
                  <span className="flex items-center gap-2 font-medium text-charcoal dark:text-neutral-200">Desktop Web</span>
                  <span className="text-blue-600 dark:text-blue-400 font-mono text-[11px] font-bold">Main Website →</span>
                </div>
              </div>
            </div>

            {/* Tile 3: Sub-50ms Zero Delay (Large Hero Card) */}
            <div className="bg-card-bg border border-border dark:border-neutral-800 rounded-3xl p-7 flex flex-col justify-between group hover:border-[#FF5A00]/30 transition-all duration-300 shadow-xl lg:col-span-2">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4">
                <div>
                  <span className="text-[10px] font-bold text-[#FF5A00] uppercase tracking-wider block mb-1">Global Edge Network</span>
                  <h3 className="text-[20px] font-extrabold text-charcoal dark:text-white tracking-tight">Near-Zero Redirection Lag</h3>
                </div>
                <div className="bg-[#FF5A00]/10 border border-[#FF5A00]/20 rounded-2xl px-4 py-2 text-right shrink-0">
                  <span className="text-2xl font-black text-[#FF5A00] font-mono block">42ms</span>
                  <span className="text-[10px] text-medium-gray dark:text-neutral-400 font-bold uppercase">Average Global Latency</span>
                </div>
              </div>
              <p className="text-[13.5px] text-medium-gray dark:text-[#A3A3A3] leading-relaxed mb-6 max-w-xl">
                Wyori processes redirects directly at the edge in over 280+ cities worldwide. Visitors get redirected instantly without annoying loading screens.
              </p>

              {/* Edge Node Response Meter */}
              <div className="grid sm:grid-cols-3 gap-3 bg-light-gray dark:bg-[#121215] border border-border dark:border-neutral-800/80 rounded-2xl p-4">
                <div className="bg-white dark:bg-black/50 p-3 rounded-xl border border-border dark:border-white/[0.04]">
                  <span className="text-[10px] text-medium-gray dark:text-neutral-400 font-bold block mb-1">US East (N. Virginia)</span>
                  <span className="text-[14px] font-extrabold text-green-600 dark:text-green-400 font-mono">18ms</span>
                </div>
                <div className="bg-white dark:bg-black/50 p-3 rounded-xl border border-border dark:border-white/[0.04]">
                  <span className="text-[10px] text-medium-gray dark:text-neutral-400 font-bold block mb-1">Europe (Frankfurt)</span>
                  <span className="text-[14px] font-extrabold text-green-600 dark:text-green-400 font-mono">24ms</span>
                </div>
                <div className="bg-white dark:bg-black/50 p-3 rounded-xl border border-border dark:border-white/[0.04]">
                  <span className="text-[10px] text-medium-gray dark:text-neutral-400 font-bold block mb-1">Asia (Mumbai)</span>
                  <span className="text-[14px] font-extrabold text-green-600 dark:text-green-400 font-mono">31ms</span>
                </div>
              </div>
            </div>

            {/* Tile 4: Geo Location Targeting */}
            <div className="bg-card-bg border border-border dark:border-neutral-800 rounded-3xl p-7 flex flex-col justify-between group hover:border-[#FF5A00]/30 transition-all duration-300 shadow-xl">
              <div>
                <span className="text-[10px] font-bold text-[#FF5A00] uppercase tracking-wider block mb-1">Geographic Routing</span>
                <h3 className="text-[18px] font-extrabold text-charcoal dark:text-white mb-2 tracking-tight">Geo Location Targeting</h3>
                <p className="text-[13px] text-medium-gray dark:text-[#A3A3A3] leading-relaxed mb-6">
                  Route visitors to localized store pages or regional languages based on their IP location automatically.
                </p>
              </div>

              {/* Geo Routing Pill Visuals */}
              <div className="space-y-2.5 bg-light-gray dark:bg-[#121215] border border-border dark:border-neutral-800/80 rounded-2xl p-4">
                <div className="bg-white dark:bg-black/50 border border-border dark:border-white/10 px-3.5 py-2 rounded-xl text-[12px] font-mono text-charcoal dark:text-white flex items-center justify-between">
                  <span>India</span>
                  <span className="text-[#FF5A00] font-bold">in.store.com</span>
                </div>
                <div className="bg-white dark:bg-black/50 border border-border dark:border-white/10 px-3.5 py-2 rounded-xl text-[12px] font-mono text-charcoal dark:text-white flex items-center justify-between">
                  <span>USA</span>
                  <span className="text-[#FF5A00] font-bold">us.store.com</span>
                </div>
              </div>
            </div>

            {/* Tile 5: Mobile Deep Links */}
            <div className="bg-card-bg border border-border dark:border-neutral-800 rounded-3xl p-7 flex flex-col justify-between group hover:border-[#FF5A00]/30 transition-all duration-300 shadow-xl">
              <div>
                <span className="text-[10px] font-bold text-[#FF5A00] uppercase tracking-wider block mb-1">In-App Directing</span>
                <h3 className="text-[18px] font-extrabold text-charcoal dark:text-white mb-2 tracking-tight">Mobile Deep Links</h3>
                <p className="text-[13.5px] text-medium-gray dark:text-[#A3A3A3] leading-relaxed mb-6">
                  Open installed mobile apps directly (like Instagram, YouTube, or Spotify) instead of generic web browsers.
                </p>
              </div>

              <div className="bg-light-gray dark:bg-[#121215] border border-border dark:border-neutral-800/80 rounded-2xl p-4 text-center">
                <span className="text-[12px] font-mono text-[#FF5A00] font-bold block mb-1">wyori.link/spotify</span>
                <span className="text-[11px] text-medium-gray dark:text-neutral-400 block">Opens directly inside Spotify Mobile App</span>
              </div>
            </div>

            {/* Tile 6: Real-Time Analytics & Logs (Spanning 2 columns) */}
            <div className="bg-card-bg border border-border dark:border-neutral-800 rounded-3xl p-7 flex flex-col justify-between group hover:border-[#FF5A00]/30 transition-all duration-300 shadow-xl lg:col-span-2">
              <div>
                <span className="text-[10px] font-bold text-[#FF5A00] uppercase tracking-wider block mb-1">Live Telemetry</span>
                <h3 className="text-[18px] font-extrabold text-charcoal dark:text-white mb-2 tracking-tight">Real-Time Click Stream</h3>
                <p className="text-[13.5px] text-medium-gray dark:text-[#A3A3A3] leading-relaxed mb-6">
                  Watch live audience clicks stream into your dashboard. Breakdown referrer metrics, device OS types, and exact timestamps.
                </p>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-3 bg-light-gray dark:bg-[#121215] border border-border dark:border-neutral-800/80 rounded-2xl p-4">
                <div className="bg-white dark:bg-black/50 p-2.5 rounded-xl border border-border dark:border-white/[0.04]">
                  <span className="text-[10px] text-medium-gray dark:text-neutral-400 block font-bold">Referrer</span>
                  <span className="text-[12px] text-charcoal dark:text-white font-mono font-bold">Twitter / X</span>
                </div>
                <div className="bg-white dark:bg-black/50 p-2.5 rounded-xl border border-border dark:border-white/[0.04]">
                  <span className="text-[10px] text-medium-gray dark:text-neutral-400 block font-bold">Device</span>
                  <span className="text-[12px] text-charcoal dark:text-white font-mono font-bold">macOS Web</span>
                </div>
                <div className="bg-white dark:bg-black/50 p-2.5 rounded-xl border border-border dark:border-white/[0.04]">
                  <span className="text-[10px] text-medium-gray dark:text-neutral-400 block font-bold">Country</span>
                  <span className="text-[12px] text-charcoal dark:text-white font-mono font-bold">India (IN)</span>
                </div>
                <div className="bg-white dark:bg-black/50 p-2.5 rounded-xl border border-border dark:border-white/[0.04]">
                  <span className="text-[10px] text-medium-gray dark:text-neutral-400 block font-bold">Status</span>
                  <span className="text-[12px] text-green-600 dark:text-green-400 font-mono font-bold">200 OK</span>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Simple 3-step walk-through (Modern Conversion-First Timeline Cards) */}
      <section className="py-20 bg-neutral-50/50 dark:bg-white/[0.01] border-y border-border/80">
        <div className="max-w-7xl mx-auto px-6">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <span className="text-[#FF5A00] font-bold text-[10px] uppercase tracking-wider bg-[#FF5A00]/5 px-3 py-1 rounded-full border border-[#FF5A00]/10">Simple Workflow</span>
            <h2 className="text-2xl md:text-[36px] font-serif font-extrabold tracking-tight leading-[1.15] text-charcoal dark:text-white mt-3 mb-4">
              Get short links in seconds
            </h2>
            <p className="text-[14.5px] text-medium-gray leading-relaxed max-w-md mx-auto">
              Simple, straightforward link management without complicated setup steps.
            </p>
          </div>
          
          <div className="grid lg:grid-cols-3 gap-8 max-w-5xl mx-auto relative">
            {[
              { 
                step: '01', 
                title: 'Paste your long link', 
                desc: 'Drop your long link into the dashboard and add optional custom tracking parameters.', 
                visual: (
                  <div className="bg-neutral-50 dark:bg-black/30 border border-neutral-200 dark:border-white/[0.04] rounded-xl p-3 text-left">
                    <span className="text-[10px] font-bold text-neutral-400 block mb-1">Destination URL</span>
                    <span className="text-[11px] font-mono text-neutral-700 dark:text-neutral-300 block truncate">https://store.myshopify.com/products/sale-autumn-jacket?ref=newsletter</span>
                  </div>
                )
              },
              { 
                step: '02', 
                title: 'Add your custom domain', 
                desc: 'Select your branded domain name and set a custom slug to make the link look professional.', 
                visual: (
                  <div className="bg-neutral-50 dark:bg-black/30 border border-neutral-200 dark:border-white/[0.04] rounded-xl p-3 text-left">
                    <span className="text-[10px] font-bold text-neutral-400 block mb-1">Shortened Result</span>
                    <span className="text-[12px] font-bold text-[#FF5A00] font-mono block">go.mybrand.com/autumn-jacket</span>
                  </div>
                )
              },
              { 
                step: '03', 
                title: 'Track click performance', 
                desc: 'Monitor real-time visitors count, referrer sources, and geographic breakdown of everyone clicking.', 
                visual: (
                  <div className="grid grid-cols-2 gap-2 text-left">
                    <div className="bg-neutral-50 dark:bg-black/30 border border-neutral-200 dark:border-white/[0.04] rounded-xl p-2.5">
                      <span className="text-[9px] font-bold text-neutral-400 block">Total clicks</span>
                      <span className="text-[13px] font-extrabold text-[#FF5A00] font-mono">1,842</span>
                    </div>
                    <div className="bg-neutral-50 dark:bg-black/30 border border-neutral-200 dark:border-white/[0.04] rounded-xl p-2.5">
                      <span className="text-[9px] font-bold text-neutral-400 block">Direct conversion</span>
                      <span className="text-[13px] font-extrabold text-green-500 font-mono">34.8%</span>
                    </div>
                  </div>
                )
              },
            ].map((s) => (
              <div 
                key={s.step} 
                className="relative bg-gradient-to-br from-white to-neutral-50/50 dark:from-[#0d0d0e] dark:to-[#080809] border border-neutral-200/80 dark:border-white/[0.05] rounded-3xl p-7 hover:border-[#FF5A00]/30 transition-all duration-350 shadow-sm flex flex-col justify-between min-h-[260px] overflow-hidden group"
              >
                {/* Large Background Typography Number with low opacity */}
                <div className="absolute -top-6 -right-4 text-[120px] font-black text-neutral-100 dark:text-white/[0.02] select-none pointer-events-none font-sans leading-none tracking-tighter group-hover:text-[#FF5A00]/5 transition-colors duration-300">
                  {s.step}
                </div>

                <div className="relative z-10">
                  <div className="flex items-center gap-2 mb-4">
                    <span className="text-[10px] font-extrabold px-2 py-0.5 rounded-md bg-[#FF5A00]/10 text-[#FF5A00] tracking-wider font-mono">
                      STEP {s.step}
                    </span>
                  </div>
                  <h3 className="text-[16px] font-extrabold text-neutral-900 dark:text-white mb-2 tracking-tight">{s.title}</h3>
                  <p className="text-[13px] text-neutral-500 dark:text-neutral-400 leading-relaxed mb-6 max-w-[200px]">{s.desc}</p>
                </div>
                <div className="relative z-10">
                  {s.visual}
                </div>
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

      {/* FAQ JSON-LD Schema for Google Rich Results */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            mainEntity: [
              { '@type': 'Question', name: 'Is Wyori URL shortener free?', acceptedAnswer: { '@type': 'Answer', text: 'Yes. Wyori is completely free. You can shorten links without an account. The free plan includes click tracking, custom slugs, and QR codes with no link expiry.' } },
              { '@type': 'Question', name: 'Is there a click limit on short links?', acceptedAnswer: { '@type': 'Answer', text: 'No. Every plan including free supports unlimited link clicks. Only the number of links created per month is limited, not traffic.' } },
              { '@type': 'Question', name: 'How do custom domains work?', acceptedAnswer: { '@type': 'Answer', text: 'Point your domain CNAME to Wyori redirect servers. SSL is provisioned automatically. Your branded domain like go.yourbrand.com goes live in minutes.' } },
              { '@type': 'Question', name: 'What does the link tracker show?', acceptedAnswer: { '@type': 'Answer', text: 'Wyori link tracker shows: country, city, device type, browser, OS, referrer source (Instagram, email, direct), and timestamp of each click in real time.' } },
              { '@type': 'Question', name: 'Do Wyori short links expire?', acceptedAnswer: { '@type': 'Answer', text: 'Never. Links on Wyori live forever and stay active even if you downgrade to the free plan.' } },
              { '@type': 'Question', name: 'How is Wyori different from Bitly?', acceptedAnswer: { '@type': 'Answer', text: 'Wyori gives more on the free plan: unlimited clicks, custom slugs, real-time geo analytics, QR code export, and custom domains. Bitly restricts free users to 10 links/month and locks analytics to paid plans.' } },
              { '@type': 'Question', name: 'Can I use Wyori to track links for marketing campaigns?', acceptedAnswer: { '@type': 'Answer', text: 'Yes. Add UTM parameters, track CTR per campaign, compare social channel performance, and export click data as CSV.' } },
              { '@type': 'Question', name: 'Can I export link click analytics?', acceptedAnswer: { '@type': 'Answer', text: 'Yes. Plus, Max, and Enterprise plans support CSV export or programmatic access via REST API.' } },
            ],
          }),
        }}
      />

      {/* SEO Text Section: URL Shortener & Link Tracker */}
      <section className="py-16 md:py-20 border-t border-border dark:border-neutral-800/40 bg-white dark:bg-[#030712]">
        <div className="max-w-4xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <h2 className="text-xl font-bold text-charcoal dark:text-white mb-4">The best free URL shortener for marketers, creators, and developers</h2>
              <p className="text-sm text-medium-gray dark:text-neutral-400 leading-relaxed mb-4">
                Wyori is a <strong className="text-charcoal dark:text-white">free URL shortener</strong> that turns long, messy web addresses into clean, branded short links. 
                Unlike basic URL shorteners, every Wyori link is also a <strong className="text-charcoal dark:text-white">link tracker</strong>  - giving you real-time click data broken down by country, device, browser, and referral source.
              </p>
              <p className="text-sm text-medium-gray dark:text-neutral-400 leading-relaxed">
                Use your own <strong className="text-charcoal dark:text-white">custom domain</strong> so your short links say <em>go.yourbrand.com/sale</em> instead of a generic shortener domain. 
                Every link comes with a <strong className="text-charcoal dark:text-white">QR code</strong> that updates automatically when you change the destination.
              </p>
            </div>
            <div>
              <h2 className="text-xl font-bold text-charcoal dark:text-white mb-4">A link tracker that shows you exactly what&apos;s working</h2>
              <p className="text-sm text-medium-gray dark:text-neutral-400 leading-relaxed mb-4">
                Most URL shorteners just make links shorter. Wyori&apos;s <strong className="text-charcoal dark:text-white">link tracker</strong> shows you who clicked, from where, on which device, 
                and via which platform  - Instagram, email, Google Ads, or direct. Compare campaigns side by side and know exactly what drives traffic.
              </p>
              <p className="text-sm text-medium-gray dark:text-neutral-400 leading-relaxed">
                Whether you&apos;re an <strong className="text-charcoal dark:text-white">affiliate marketer</strong>, social media manager, e-commerce brand, or indie creator  - 
                Wyori gives you Bitly-level features at zero cost. No credit card. No expiry. No upload limits.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section id="pricing" className="py-16 md:py-24 bg-white dark:bg-[#000000] border-t border-border dark:border-neutral-800/40 transition-colors">
        <div className="max-w-7xl mx-auto px-6">
          <PricingSection />
        </div>
      </section>

      {/* Trust Testimonials (Infinite Scrolling Marquee Loop) */}
      <section className="py-16 md:py-24 overflow-hidden relative">
        <div className="max-w-7xl mx-auto px-6 text-center mb-12">
          <span className="text-[#FF5A00] font-bold text-[10px] uppercase tracking-wider bg-[#FF5A00]/5 px-3 py-1 rounded-full border border-[#FF5A00]/10">Testimonials</span>
          <h2 className="text-2xl md:text-[36px] font-serif font-extrabold tracking-tight text-charcoal dark:text-white mt-3">Adopted by scaling teams</h2>
        </div>

        {/* Marquee Row 1 */}
        <div className="relative w-full overflow-hidden flex [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)] mb-6">
          <div className="flex gap-6 animate-marquee whitespace-nowrap shrink-0">
            {[
              { quote: "We migrated our analytics from Bitly to Wyori. Edge redirection resolution was a noticeable drop in redirect lag for our campaigns.", name: 'Priya S.', role: 'Growth Lead, D2C Commerce', avatar: 'PS' },
              { quote: "Integrating programmatic short link generation was incredibly clean. Custom webhooks trigger our analytical pipelines seamlessly.", name: 'Arjun M.', role: 'CTO, SaaS Platforms', avatar: 'AM' },
              { quote: "Creating separate workspaces per client and assigning custom domains has drastically simplified agency link reporting.", name: 'Riya K.', role: 'Managing Partner, Agency Labs', avatar: 'RK' },
              { quote: "Wyori handles millions of dynamic redirects effortlessly with zero downtime. The custom domain SSL provisioning is instant.", name: 'Karan V.', role: 'Lead Architect, FinTech', avatar: 'KV' },
              { quote: "We migrated our analytics from Bitly to Wyori. Edge redirection resolution was a noticeable drop in redirect lag for our campaigns.", name: 'Priya S.', role: 'Growth Lead, D2C Commerce', avatar: 'PS' },
              { quote: "Integrating programmatic short link generation was incredibly clean. Custom webhooks trigger our analytical pipelines seamlessly.", name: 'Arjun M.', role: 'CTO, SaaS Platforms', avatar: 'AM' },
              { quote: "Creating separate workspaces per client and assigning custom domains has drastically simplified agency link reporting.", name: 'Riya K.', role: 'Managing Partner, Agency Labs', avatar: 'RK' },
              { quote: "Wyori handles millions of dynamic redirects effortlessly with zero downtime. The custom domain SSL provisioning is instant.", name: 'Karan V.', role: 'Lead Architect, FinTech', avatar: 'KV' },
            ].map((t, idx) => (
              <div key={idx} className="w-[380px] bg-card-bg border border-border/70 dark:border-white/[0.06] rounded-2xl p-6 flex flex-col justify-between shadow-sm shrink-0 whitespace-normal">
                <div>
                  <div className="flex mb-3 text-[#FF5A00]">
                    {[1,2,3,4,5].map((s) => (
                      <svg key={s} className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/></svg>
                    ))}
                  </div>
                  <p className="text-[13.5px] text-dark-gray dark:text-neutral-300 leading-relaxed mb-5">&ldquo;{t.quote}&rdquo;</p>
                </div>
                <div className="flex items-center gap-3.5 pt-4 border-t border-border/60 dark:border-white/[0.06]">
                  <div className="w-8 h-8 rounded-full bg-light-gray dark:bg-white/[0.08] flex items-center justify-center text-[10px] font-bold text-dark-gray dark:text-white">{t.avatar}</div>
                  <div>
                    <div className="text-[12.5px] font-semibold text-charcoal dark:text-white">{t.name}</div>
                    <div className="text-[10.5px] text-medium-gray dark:text-neutral-400">{t.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Marquee Row 2 (Reverse direction) */}
        <div className="relative w-full overflow-hidden flex [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
          <div className="flex gap-6 animate-marquee-reverse whitespace-nowrap shrink-0">
            {[
              { quote: "Creating separate workspaces per client and assigning custom domains has drastically simplified agency link reporting.", name: 'Riya K.', role: 'Managing Partner, Agency Labs', avatar: 'RK' },
              { quote: "Wyori handles millions of dynamic redirects effortlessly with zero downtime. The custom domain SSL provisioning is instant.", name: 'Karan V.', role: 'Lead Architect, FinTech', avatar: 'KV' },
              { quote: "We migrated our analytics from Bitly to Wyori. Edge redirection resolution was a noticeable drop in redirect lag for our campaigns.", name: 'Priya S.', role: 'Growth Lead, D2C Commerce', avatar: 'PS' },
              { quote: "Integrating programmatic short link generation was incredibly clean. Custom webhooks trigger our analytical pipelines seamlessly.", name: 'Arjun M.', role: 'CTO, SaaS Platforms', avatar: 'AM' },
              { quote: "Creating separate workspaces per client and assigning custom domains has drastically simplified agency link reporting.", name: 'Riya K.', role: 'Managing Partner, Agency Labs', avatar: 'RK' },
              { quote: "Wyori handles millions of dynamic redirects effortlessly with zero downtime. The custom domain SSL provisioning is instant.", name: 'Karan V.', role: 'Lead Architect, FinTech', avatar: 'KV' },
              { quote: "We migrated our analytics from Bitly to Wyori. Edge redirection resolution was a noticeable drop in redirect lag for our campaigns.", name: 'Priya S.', role: 'Growth Lead, D2C Commerce', avatar: 'PS' },
              { quote: "Integrating programmatic short link generation was incredibly clean. Custom webhooks trigger our analytical pipelines seamlessly.", name: 'Arjun M.', role: 'CTO, SaaS Platforms', avatar: 'AM' },
            ].map((t, idx) => (
              <div key={idx} className="w-[380px] bg-card-bg border border-border/70 dark:border-white/[0.06] rounded-2xl p-6 flex flex-col justify-between shadow-sm shrink-0 whitespace-normal">
                <div>
                  <div className="flex mb-3 text-[#FF5A00]">
                    {[1,2,3,4,5].map((s) => (
                      <svg key={s} className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/></svg>
                    ))}
                  </div>
                  <p className="text-[13.5px] text-dark-gray dark:text-neutral-300 leading-relaxed mb-5">&ldquo;{t.quote}&rdquo;</p>
                </div>
                <div className="flex items-center gap-3.5 pt-4 border-t border-border/60 dark:border-white/[0.06]">
                  <div className="w-8 h-8 rounded-full bg-light-gray dark:bg-white/[0.08] flex items-center justify-center text-[10px] font-bold text-dark-gray dark:text-white">{t.avatar}</div>
                  <div>
                    <div className="text-[12.5px] font-semibold text-charcoal dark:text-white">{t.name}</div>
                    <div className="text-[10.5px] text-medium-gray dark:text-neutral-400">{t.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Expandable FAQs */}
      <section className="py-16 md:py-24 bg-light-gray/40 border-t border-border dark:bg-white/[0.01] dark:border-neutral-800/40">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <span className="text-[#FF5A00] font-bold text-[10px] uppercase tracking-wider bg-[#FF5A00]/5 px-3 py-1 rounded-full border border-[#FF5A00]/10">FAQ</span>
            <h2 className="text-2xl md:text-[36px] font-serif font-extrabold tracking-tight text-charcoal dark:text-white mt-3">Frequently asked questions</h2>
            <p className="text-sm text-medium-gray dark:text-neutral-400 mt-3 max-w-md mx-auto">Everything you need to know about Wyori URL shortener and link tracker.</p>
          </div>
          <div className="max-w-3xl mx-auto space-y-0 divide-y divide-border/60 dark:divide-neutral-800">
            {[
              { q: 'Is Wyori URL shortener free?', a: 'Yes. Wyori is completely free. You can shorten links without an account. The free plan includes click tracking, custom slugs, and QR codes with no link expiry ever.' },
              { q: 'Is there a click limit on short links?', a: 'No. Every plan  - including free  - supports unlimited link clicks. Only the number of short links created per month is limited, never the traffic they receive.' },
              { q: 'How do custom domains work?', a: 'Point your domain CNAME to our redirect servers. SSL is provisioned automatically. Your branded domain like go.yourbrand.com/promo goes live in minutes.' },
              { q: 'What does the link tracker show?', a: 'Country, city, device type (mobile/tablet/desktop), browser, OS, referrer source (Instagram, email, direct), and timestamp of each click  - all in real time.' },
              { q: 'Do Wyori short links expire?', a: 'Never. Links on Wyori live forever. All previously created links stay active even if you downgrade to the free plan.' },
              { q: 'How is Wyori different from Bitly?', a: 'Wyori gives more on the free plan: unlimited clicks, custom slugs, real-time geo analytics, QR code export, and custom domains. Bitly restricts free users to 10 links/month and locks analytics behind paid plans.' },
              { q: 'Can I use Wyori to track marketing campaign links?', a: 'Yes. Add UTM parameters, track CTR per campaign, compare performance across social channels, and export click data as CSV.' },
              { q: 'Can I export link click analytics?', a: 'Yes. Plus, Max, and Enterprise plans support full CSV data export or programmatic access via the REST API.' },
            ].map((faq) => (
              <details key={faq.q} className="group py-5">
                <summary className="flex items-center justify-between cursor-pointer list-none">
                  <h3 className="text-[14px] font-semibold text-charcoal dark:text-white pr-4">{faq.q}</h3>
                  <span className="w-6 h-6 rounded-full bg-white dark:bg-neutral-900 border border-border dark:border-neutral-700 group-open:bg-[#FF5A00] group-open:border-[#FF5A00] flex items-center justify-center shrink-0 transition-all">
                    <svg className="w-3 h-3 text-medium-gray transition-transform group-open:rotate-45 group-open:text-white" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="2">
                      <line x1="7" y1="2" x2="7" y2="12" />
                      <line x1="2" y1="7" x2="12" y2="7" />
                    </svg>
                  </span>
                </summary>
                <p className="text-[13px] text-medium-gray dark:text-neutral-400 leading-relaxed mt-3 pr-8">{faq.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Call To Action */}
      <section className="py-16 md:py-24 bg-white dark:bg-black transition-colors">
        <div className="max-w-7xl mx-auto px-6">
          <div className="bg-[#030712] border border-neutral-900 rounded-3xl overflow-hidden shadow-xl grid grid-cols-1 md:grid-cols-12 items-center">
            
            {/* Left Content Side (7 cols) */}
            <div className="p-8 md:p-14 md:col-span-7 space-y-6">
              <h2 className="text-3xl md:text-[40px] font-serif font-extrabold tracking-tight text-white leading-tight">
                Ready to get started?
              </h2>
              <p className="text-[14.5px] text-neutral-300 leading-relaxed">
                Join thousands of creators and teams who trust Wyori for their link management. Build custom branded URLs and track real-time analytics.
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                <a
                  href="https://dashboard.wyori.app/signup"
                  className="px-6 py-3.5 bg-[#FF5A00] hover:bg-[#E65100] text-white font-bold rounded-xl text-xs flex items-center gap-1.5 transition-colors shadow-md hover:-translate-y-0.5"
                >
                  <span>Start for free</span>
                  <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 16 16" stroke="currentColor" strokeWidth="2.5"><path d="M6 3l5 5-5 5"/></svg>
                </a>

                <Link
                  href="#pricing"
                  className="px-6 py-3.5 bg-neutral-900 border border-neutral-800 hover:bg-neutral-800 text-white font-bold rounded-xl text-xs transition-colors shadow-sm"
                >
                  View pricing
                </Link>
              </div>
            </div>

            {/* Right Image Side (5 cols) */}
            <div className="h-[280px] md:h-[400px] md:col-span-5 w-full relative">
              <img
                src="https://images.unsplash.com/photo-1760346738721-235e811f573d?q=80&w=3864&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                alt="Wyori link management graphics"
                className="w-full h-full object-cover"
              />
            </div>

          </div>
        </div>
      </section>
    </div>
  )
}

