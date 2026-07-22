'use client'

import Link from 'next/link'
import Image from 'next/image'
import { useState, useEffect } from 'react'

const navLinks = [
  { href: '/pricing', label: 'Pricing' },
  { href: '/features', label: 'Features' },
  { href: '/blog', label: 'Blogs' },
  { href: '/docs', label: 'Docs' },
  { href: '/contact', label: 'Contact' },
]

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [theme, setTheme] = useState('light')

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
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
    <div className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      scrolled ? 'pt-3 px-4 md:px-8' : 'pt-2 px-0'
    }`}>
      <header className={`mx-auto transition-all duration-300 ${
        scrolled
          ? 'max-w-6xl rounded-2xl bg-white/90 dark:bg-[#080809]/90 border border-neutral-200 dark:border-neutral-800 shadow-xl backdrop-blur-md'
          : 'w-full max-w-7xl bg-transparent border-b border-transparent'
      }`}>
        <div className={`px-6 md:px-8 flex items-center justify-between transition-all duration-300 ${
          scrolled ? 'h-[64px]' : 'h-[72px]'
        }`}>
          <div className="flex items-center gap-3">
            <Link href="/" className="flex items-center gap-2">
              <Image
                src="/wyori-logo-lightmode.png"
                alt="Wyori Logo"
                width={130}
                height={36}
                className="h-9 w-auto object-contain dark:hidden"
                priority
              />
              <Image
                src="/wyori-logo-darkmode.png"
                alt="Wyori Logo"
                width={130}
                height={36}
                className="h-9 w-auto object-contain hidden dark:block"
                priority
              />
            </Link>
            <span className="text-[10px] font-extrabold px-2 py-0.5 rounded bg-[#FF5A00]/10 text-[#FF5A00] uppercase tracking-wider">Beta</span>
          </div>

          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-[14px] font-bold text-neutral-600 dark:text-neutral-300 hover:text-[#FF5A00] dark:hover:text-[#FF5A00] transition-colors relative py-1"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="hidden md:flex items-center gap-4">
            {/* Theme Toggle Button */}
            <button
              onClick={toggleTheme}
              className="p-2 rounded-lg text-neutral-600 dark:text-neutral-300 hover:bg-neutral-100 dark:hover:bg-neutral-800/60 transition-all cursor-pointer"
              aria-label="Toggle Theme"
            >
              {theme === 'light' ? (
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
                </svg>
              ) : (
                <svg className="w-5 h-5 text-[#FF5A00]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364-6.364l-.707.707M6.343 17.657l-.707.707m12.728 0l-.707-.707M6.343 6.343l-.707-.707M14 12a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              )}
            </button>

            <Link
              href="/coming-soon"
              className="text-[13.5px] font-bold text-neutral-700 dark:text-neutral-200 px-4 py-2 rounded-lg hover:bg-neutral-100 dark:hover:bg-neutral-800/60 transition-all"
            >
              Log in
            </Link>
            <Link
              href="/coming-soon"
              className="text-[13.5px] font-bold text-white px-5 py-2.5 rounded-xl bg-[#FF5A00] hover:bg-[#E65100] transition-all"
            >
              Get started
            </Link>
          </div>

          <button
            className="md:hidden p-2 text-neutral-900 dark:text-white"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            <div className="space-y-1.5">
              <span className={`block w-5 h-0.5 bg-current rounded transition-all ${mobileOpen ? 'rotate-45 translate-y-2' : ''}`} />
              <span className={`block w-5 h-0.5 bg-current rounded transition-all ${mobileOpen ? 'opacity-0' : ''}`} />
              <span className={`block w-5 h-0.5 bg-current rounded transition-all ${mobileOpen ? '-rotate-45 -translate-y-2' : ''}`} />
            </div>
          </button>
        </div>

        {mobileOpen && (
          <div className="md:hidden border-t border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#080809] px-6 py-5 space-y-1 rounded-b-2xl">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="block text-[14px] font-bold text-neutral-700 dark:text-neutral-200 py-2.5 hover:text-[#FF5A00] transition-colors"
                onClick={() => setMobileOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <div className="pt-4 mt-2 border-t border-neutral-200 dark:border-neutral-800 space-y-2.5">
              <div className="flex items-center justify-between py-2">
                <span className="text-[14px] font-bold text-neutral-700 dark:text-neutral-200">Theme</span>
                <button
                  onClick={toggleTheme}
                  className="text-xs font-bold px-3 py-1.5 rounded-lg border border-neutral-200 dark:border-neutral-800 text-neutral-800 dark:text-white transition-all"
                >
                  {theme === 'light' ? 'Dark Mode 🌙' : 'Light Mode ☀️'}
                </button>
              </div>
              <Link href="/coming-soon" onClick={() => setMobileOpen(false)} className="block text-[14px] font-bold text-center text-neutral-800 dark:text-white py-2 rounded-lg border border-neutral-200 dark:border-neutral-800">
                Log in
              </Link>
              <Link href="/coming-soon" onClick={() => setMobileOpen(false)} className="block text-[14px] font-bold text-center text-white py-2 rounded-lg bg-[#FF5A00]">
                Get started free
              </Link>
            </div>
          </div>
        )}
      </header>
    </div>
  )
}
