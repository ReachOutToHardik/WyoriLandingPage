'use client'

import Link from 'next/link'
import Image from 'next/image'
import { useState, useEffect } from 'react'

const navLinks = [
  { href: '/features', label: 'Features' },
  { href: '/pricing', label: 'Pricing' },
  { href: '/url-shortener', label: 'URL Shortener' },
  { href: '/docs', label: 'Docs' },
  { href: '/blog', label: 'Blog' },
]

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [theme, setTheme] = useState('light')

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 15)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    const saved = localStorage.getItem('theme') || 'light'
    setTheme(saved)
    if (saved === 'dark') {
      document.documentElement.classList.add('dark')
    } else {
      document.documentElement.classList.remove('dark')
    }
  }, [])

  const toggleTheme = () => {
    const next = theme === 'light' ? 'dark' : 'light'
    setTheme(next)
    localStorage.setItem('theme', next)
    if (next === 'dark') {
      document.documentElement.classList.add('dark')
    } else {
      document.documentElement.classList.remove('dark')
    }
  }

  return (
    <div className="fixed top-0 left-0 right-0 z-50 flex justify-center px-6 pt-4 pointer-events-none select-none">
      <header className={`w-full max-w-7xl rounded-2xl transition-all duration-300 pointer-events-auto ${
        scrolled 
          ? 'bg-white/85 dark:bg-[#0B0B0C]/85 border border-border dark:border-white/[0.08] shadow-[0_12px_40px_rgba(0,0,0,0.08)] backdrop-blur-md' 
          : 'bg-transparent border border-transparent'
      }`}>
        <div className="px-8 h-[64px] flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Link href="/" className="flex items-center gap-2">
              <Image
                src="/wyori-logo-lightmode.png"
                alt="Wyori Logo"
                width={120}
                height={32}
                className="h-8 w-auto object-contain dark:hidden"
                priority
              />
              <Image
                src="/wyori-logo-darkmode.png"
                alt="Wyori Logo"
                width={120}
                height={32}
                className="h-8 w-auto object-contain hidden dark:block"
                priority
              />
            </Link>
            <span className="text-[9px] font-bold px-2 py-0.5 rounded bg-[#FF5A00]/10 text-[#FF5A00] uppercase tracking-wider scale-90">Beta</span>
          </div>

          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-[13.5px] font-semibold text-medium-gray hover:text-charcoal transition-colors relative py-1 group"
              >
                {link.label}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#FF5A00] transition-all group-hover:w-full"></span>
              </Link>
            ))}
          </nav>

          <div className="hidden md:flex items-center gap-4">
            {/* Theme Toggle Button */}
            <button
              onClick={toggleTheme}
              className="p-2 rounded-lg text-medium-gray hover:text-charcoal hover:bg-light-gray dark:hover:bg-white/[0.04] transition-all cursor-pointer"
              aria-label="Toggle Theme"
            >
              {theme === 'light' ? (
                <svg className="w-[18px] h-[18px]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
                </svg>
              ) : (
                <svg className="w-[18px] h-[18px] text-[#FF5A00]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364-6.364l-.707.707M6.343 17.657l-.707.707m12.728 0l-.707-.707M6.343 6.343l-.707-.707M14 12a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              )}
            </button>

            <Link
              href="/coming-soon"
              className="text-[13.5px] font-medium text-dark-gray px-4 py-2 rounded-lg hover:bg-light-gray dark:hover:bg-white/[0.04] transition-all"
            >
              Log in
            </Link>
            <Link
              href="/coming-soon"
              className="text-[13.5px] font-bold text-white px-5 py-2.5 rounded-lg bg-[#FF5A00] hover:bg-[#E65100] transition-all shadow-[0_4px_12px_rgba(255,90,0,0.15)] hover:shadow-[0_4px_16px_rgba(255,90,0,0.25)]"
            >
              Get started
            </Link>
          </div>

          <button
            className="md:hidden p-2 text-charcoal"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            <div className="space-y-1.5">
              <span className={`block w-5 h-0.5 bg-charcoal rounded transition-all ${mobileOpen ? 'rotate-45 translate-y-2' : ''}`} />
              <span className={`block w-5 h-0.5 bg-charcoal rounded transition-all ${mobileOpen ? 'opacity-0' : ''}`} />
              <span className={`block w-5 h-0.5 bg-charcoal rounded transition-all ${mobileOpen ? '-rotate-45 -translate-y-2' : ''}`} />
            </div>
          </button>
        </div>

        {mobileOpen && (
          <div className="md:hidden border-t border-border dark:border-white/[0.08] bg-white dark:bg-[#0B0B0C] rounded-b-2xl px-6 py-5 space-y-1 animate-in fade-in slide-in-from-top-2 duration-200 pointer-events-auto">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="block text-[14px] font-medium text-medium-gray py-2.5 hover:text-charcoal transition-colors"
                onClick={() => setMobileOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <div className="pt-4 mt-2 border-t border-border dark:border-white/[0.08] space-y-2.5">
              <div className="flex items-center justify-between py-2">
                <span className="text-[14px] font-medium text-medium-gray">Theme</span>
                <button
                  onClick={toggleTheme}
                  className="text-xs font-semibold px-3 py-1.5 rounded-lg border border-border dark:border-white/[0.08] hover:bg-light-gray dark:hover:bg-white/[0.04] text-charcoal transition-all"
                >
                  {theme === 'light' ? 'Dark Mode 🌙' : 'Light Mode ☀️'}
                </button>
              </div>
              <Link href="/coming-soon" onClick={() => setMobileOpen(false)} className="block text-[14px] font-medium text-center text-charcoal py-2 rounded-lg border border-border dark:border-white/[0.08] hover:bg-light-gray transition-all">
                Log in
              </Link>
              <Link href="/coming-soon" onClick={() => setMobileOpen(false)} className="block text-[14px] font-semibold text-center text-white py-2 rounded-lg bg-[#FF5A00] hover:bg-[#E65100] transition-all">
                Get started free
              </Link>
            </div>
          </div>
        )}
      </header>
    </div>
  )
}
