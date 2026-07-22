'use client'

import { useEffect, useState, useRef } from 'react'

export function useInView(threshold = 0.3) {
  const ref = useRef<HTMLDivElement>(null)
  const [inView, setInView] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setInView(true) },
      { threshold }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [threshold])

  return { ref, inView }
}

export function AnimatedCounter({ target, suffix = '', prefix = '', duration = 1500 }: { target: number; suffix?: string; prefix?: string; duration?: number }) {
  const [count, setCount] = useState(0)
  const { ref, inView } = useInView()

  useEffect(() => {
    if (!inView) return
    let start = 0
    const step = target / (duration / 16)
    const timer = setInterval(() => {
      start += step
      if (start >= target) {
        setCount(target)
        clearInterval(timer)
      } else {
        setCount(start)
      }
    }, 16)
    return () => clearInterval(timer)
  }, [inView, target, duration])

  const formattedCount = target % 1 !== 0 
    ? count.toFixed(1) 
    : Math.floor(count).toLocaleString('en-US')

  return (
    <span ref={ref}>
      {prefix}{formattedCount}{suffix}
    </span>
  )
}

export function FadeInOnScroll({ children, className = '', delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  const { ref, inView } = useInView(0.15)

  return (
    <div
      ref={ref}
      className={`transition-all duration-700 ease-out ${className} ${inView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  )
}

export function TypingText({ texts, className = '' }: { texts: string[]; className?: string }) {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [displayed, setDisplayed] = useState('')
  const [isDeleting, setIsDeleting] = useState(false)

  useEffect(() => {
    const current = texts[currentIndex]
    let timeout: NodeJS.Timeout

    if (!isDeleting && displayed.length < current.length) {
      timeout = setTimeout(() => setDisplayed(current.slice(0, displayed.length + 1)), 80)
    } else if (!isDeleting && displayed.length === current.length) {
      timeout = setTimeout(() => setIsDeleting(true), 2000)
    } else if (isDeleting && displayed.length > 0) {
      timeout = setTimeout(() => setDisplayed(displayed.slice(0, -1)), 40)
    } else if (isDeleting && displayed.length === 0) {
      setIsDeleting(false)
      setCurrentIndex((prev) => (prev + 1) % texts.length)
    }

    return () => clearTimeout(timeout)
  }, [displayed, isDeleting, currentIndex, texts])

  return (
    <span className={className}>
      {displayed}
      <span className="animate-pulse">|</span>
    </span>
  )
}

export function LinkShortenerDemo() {
  const [url, setUrl] = useState('')
  const [shortened, setShortened] = useState<{ short: string; clicks: number } | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [copied, setCopied] = useState(false)

  const handleShorten = () => {
    if (!url.trim()) return
    setIsLoading(true)
    setTimeout(() => {
      const slug = url.replace(/https?:\/\//, '').split('/')[1]?.slice(0, 8) || Math.random().toString(36).slice(2, 8)
      setShortened({ short: `wyori.app/${slug}`, clicks: Math.floor(Math.random() * 5000) + 100 })
      setIsLoading(false)
    }, 800)
  }

  const handleCopy = () => {
    if (shortened) {
      navigator.clipboard.writeText(`https://${shortened.short}`)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    }
  }

  return (
    <div className="bg-white border border-border/80 rounded-2xl shadow-[0_32px_64px_rgba(0,0,0,0.07),0_2px_8px_rgba(0,0,0,0.04)] overflow-hidden">
      <div className="flex items-center gap-2 px-5 py-3 border-b border-border/60 bg-light-gray/50">
        <div className="flex gap-1.5">
          <div className="w-2.5 h-2.5 rounded-full bg-[#FF5F57]"></div>
          <div className="w-2.5 h-2.5 rounded-full bg-[#FFBD2E]"></div>
          <div className="w-2.5 h-2.5 rounded-full bg-[#28CA41]"></div>
        </div>
        <div className="flex-1 flex justify-center">
          <div className="bg-white border border-border rounded-lg px-4 py-1 text-[11px] text-medium-gray font-mono">app.wyori.app</div>
        </div>
      </div>
      <div className="p-6 md:p-8">
        <h3 className="text-sm font-bold text-charcoal mb-1">Try it now</h3>
        <p className="text-xs text-medium-gray mb-5">Paste any URL below — this is a working demo.</p>

        <div className="flex items-center gap-2 mb-4">
          <input
            type="url"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleShorten()}
            placeholder="https://your-long-url.com/paste-it-here"
            className="flex-1 bg-light-gray rounded-xl px-4 py-3.5 text-[13px] text-charcoal placeholder:text-medium-gray/60 focus:outline-none focus:ring-2 focus:ring-orange/20 transition-all font-mono"
          />
          <button
            onClick={handleShorten}
            disabled={isLoading || !url.trim()}
            className="shrink-0 bg-orange hover:bg-orange-hover disabled:opacity-50 disabled:cursor-not-allowed text-white px-5 py-3.5 rounded-xl text-[13px] font-semibold transition-all"
          >
            {isLoading ? (
              <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/></svg>
            ) : 'Shorten'}
          </button>
        </div>

        {shortened && (
          <div className="animate-in fade-in slide-in-from-bottom-2 duration-300">
            <div className="flex items-center justify-between px-4 py-3.5 border border-border rounded-xl bg-light-gray/30">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-orange/10 flex items-center justify-center">
                  <svg className="w-4 h-4 text-orange" fill="none" viewBox="0 0 16 16" stroke="currentColor" strokeWidth="1.5"><path d="M6 10l-2 2M10 6l2-2M6.5 9.5l3-3M4.5 7.5a3 3 0 010-4.24l1-1a3 3 0 014.24 0M7.76 12.74a3 3 0 004.24 0l1-1a3 3 0 000-4.24"/></svg>
                </div>
                <div>
                  <div className="text-[13px] font-semibold text-orange">{shortened.short}</div>
                  <div className="text-[11px] text-medium-gray">Created just now</div>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-[11px] text-medium-gray"><strong className="text-charcoal font-bold">{shortened.clicks.toLocaleString()}</strong> clicks</span>
                <button
                  onClick={handleCopy}
                  className={`px-3 py-1.5 rounded-lg text-[11px] font-semibold transition-all ${copied ? 'bg-green-100 text-green-700' : 'bg-white border border-border text-charcoal hover:bg-light-gray'}`}
                >
                  {copied ? 'Copied!' : 'Copy'}
                </button>
              </div>
            </div>

            {/* Fake analytics preview */}
            <div className="mt-4 grid grid-cols-3 gap-2">
              <div className="bg-light-gray rounded-lg p-3 text-center">
                <div className="text-[11px] text-medium-gray mb-0.5">Clicks today</div>
                <div className="text-sm font-bold text-charcoal">{Math.floor(shortened.clicks * 0.12)}</div>
              </div>
              <div className="bg-light-gray rounded-lg p-3 text-center">
                <div className="text-[11px] text-medium-gray mb-0.5">Top country</div>
                <div className="text-sm font-bold text-charcoal">India</div>
              </div>
              <div className="bg-light-gray rounded-lg p-3 text-center">
                <div className="text-[11px] text-medium-gray mb-0.5">Top device</div>
                <div className="text-sm font-bold text-charcoal">Mobile 72%</div>
              </div>
            </div>
          </div>
        )}

        {!shortened && (
          <div className="text-[11px] text-medium-gray text-center mt-2">Try: https://example.com/my-really-long-url-that-nobody-wants-to-share</div>
        )}
      </div>
    </div>
  )
}

export function LiveClickFeed() {
  const [clicks, setClicks] = useState<{ id: number; url: string; country: string; device: string; time: string }[]>([])

  useEffect(() => {
    const urls = ['go.acme.co/launch', 'links.brand.io/sale', 's.agency.co/deck', 'wyori.app/demo', 'go.startup.com/pricing']
    const countries = ['India', 'US', 'UK', 'Germany', 'Canada', 'Australia', 'Brazil', 'Japan', 'France', 'Singapore']
    const devices = ['iPhone', 'Android', 'Chrome/Mac', 'Safari/iOS', 'Chrome/Win', 'Firefox/Linux']

    const addClick = () => {
      setClicks(prev => {
        const newClick = {
          id: Date.now() + Math.random(),
          url: urls[Math.floor(Math.random() * urls.length)],
          country: countries[Math.floor(Math.random() * countries.length)],
          device: devices[Math.floor(Math.random() * devices.length)],
          time: 'just now',
        }
        return [newClick, ...prev].slice(0, 5)
      })
    }

    addClick()
    const interval = setInterval(addClick, 3000 + Math.random() * 2000)
    return () => clearInterval(interval)
  }, [])

  return (
    <div className="bg-[#0D0D0E]/60 border border-white/[0.06] rounded-2xl overflow-hidden">
      <div className="px-5 py-3 border-b border-white/[0.06] bg-white/[0.01] flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
          <span className="text-[12px] font-semibold text-white">Live click stream</span>
        </div>
        <span className="text-[10px] text-[#A3A3A3]">Real-time preview</span>
      </div>
      <div className="divide-y divide-white/[0.04]">
        {clicks.map((click, i) => (
          <div
            key={click.id}
            className="flex items-center justify-between px-5 py-3 hover:bg-white/[0.02] transition-all"
            style={{ animation: i === 0 ? 'fadeSlideIn 0.3s ease-out' : undefined }}
          >
            <div className="flex items-center gap-3">
              <div className="w-6 h-6 rounded-md bg-orange/10 flex items-center justify-center">
                <svg className="w-3 h-3 text-orange" fill="none" viewBox="0 0 16 16" stroke="currentColor" strokeWidth="2"><path d="M4 12l4-4 4 4M4 8l4-4 4 4"/></svg>
              </div>
              <div>
                <div className="text-[12px] font-medium text-white">{click.url}</div>
                <div className="text-[10px] text-[#A3A3A3]">{click.country} · {click.device}</div>
              </div>
            </div>
            <span className="text-[10px] text-[#737373]">{click.time}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

export function PricingCalculator() {
  const [links, setLinks] = useState(50)
  const [domains, setDomains] = useState(0)
  const [members, setMembers] = useState(1)

  const getRecommended = () => {
    if (links > 2000 || domains > 5 || members > 5) return { plan: 'Max', price: '₹1,999' }
    if (links > 500 || domains > 1 || members > 2) return { plan: 'Plus', price: '₹799' }
    if (links > 50 || domains > 0 || members > 1) return { plan: 'Core', price: '₹299' }
    return { plan: 'Lite', price: 'Free' }
  }

  const rec = getRecommended()

  return (
    <div className="bg-[#0D0D0E] border border-white/[0.08] rounded-3xl p-8 text-white">
      <h3 className="text-base font-bold text-white mb-1">Find your plan</h3>
      <p className="text-[11px] text-[#737373] mb-6">Drag the sliders to match your needs.</p>

      <div className="space-y-6">
        <div>
          <div className="flex items-center justify-between mb-2">
            <label className="text-[11px] font-medium text-[#A3A3A3]">Links per month</label>
            <span className="text-[12px] font-bold text-[#FF5A00]">{links > 2000 ? '2,000+' : links}</span>
          </div>
          <input
            type="range"
            min="10"
            max="2500"
            step="10"
            value={links}
            onChange={(e) => setLinks(Number(e.target.value))}
            className="w-full h-1.5 rounded-full bg-white/[0.06] appearance-none cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-[#FF5A00] [&::-webkit-slider-thumb]:shadow-md [&::-webkit-slider-thumb]:cursor-pointer"
          />
          <div className="flex justify-between text-[9px] text-[#737373] mt-1 font-mono">
            <span>10</span><span>500</span><span>1k</span><span>2k+</span>
          </div>
        </div>

        <div>
          <div className="flex items-center justify-between mb-2">
            <label className="text-[11px] font-medium text-[#A3A3A3]">Custom domains</label>
            <span className="text-[12px] font-bold text-[#FF5A00]">{domains}</span>
          </div>
          <input
            type="range"
            min="0"
            max="20"
            value={domains}
            onChange={(e) => setDomains(Number(e.target.value))}
            className="w-full h-1.5 rounded-full bg-white/[0.06] appearance-none cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-[#FF5A00] [&::-webkit-slider-thumb]:shadow-md [&::-webkit-slider-thumb]:cursor-pointer"
          />
          <div className="flex justify-between text-[9px] text-[#737373] mt-1 font-mono">
            <span>0</span><span>5</span><span>10</span><span>20</span>
          </div>
        </div>

        <div>
          <div className="flex items-center justify-between mb-2">
            <label className="text-[11px] font-medium text-[#A3A3A3]">Team members</label>
            <span className="text-[12px] font-bold text-[#FF5A00]">{members}</span>
          </div>
          <input
            type="range"
            min="1"
            max="20"
            value={members}
            onChange={(e) => setMembers(Number(e.target.value))}
            className="w-full h-1.5 rounded-full bg-white/[0.06] appearance-none cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-[#FF5A00] [&::-webkit-slider-thumb]:shadow-md [&::-webkit-slider-thumb]:cursor-pointer"
          />
          <div className="flex justify-between text-[9px] text-[#737373] mt-1 font-mono">
            <span>1</span><span>5</span><span>10</span><span>20</span>
          </div>
        </div>
      </div>

      <div className="mt-6 p-4 bg-white/[0.02] border border-white/[0.06] rounded-xl flex items-center justify-between">
        <div>
          <div className="text-[10px] text-[#737373] mb-0.5">Recommended plan</div>
          <div className="text-base font-bold text-white">{rec.plan}</div>
        </div>
        <div className="text-right">
          <div className="text-base font-bold text-[#FF5A00]">{rec.price}</div>
          {rec.price !== 'Free' && <div className="text-[9px] text-[#737373]">/ month</div>}
        </div>
      </div>
    </div>
  )
}
