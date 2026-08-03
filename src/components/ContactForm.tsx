'use client'

import React, { useState } from 'react'
import Image from 'next/image'

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [formData, setFormData] = useState({ name: '', email: '', message: '' })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError('')

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      })
      const result = await res.json()

      if (res.ok) {
        setSubmitted(true)
      } else {
        setError(result.error || 'Failed to send message. Please try again.')
      }
    } catch (err) {
      setError('A connection error occurred. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="w-full max-w-5xl mx-auto p-4 md:p-8">
      {/* Outer Card Wrapper matching exact dark theme & rounded style from Aceternity UI reference */}
      <div className="relative overflow-hidden rounded-[28px] border border-neutral-800 bg-[#080809] shadow-2xl grid md:grid-cols-2">
        
        {/* Left Side: Dither Image Banner */}
        <div className="relative min-h-[380px] md:min-h-[580px] p-6 md:p-8 flex flex-col justify-end overflow-hidden m-3 md:m-4 rounded-[20px]">
          <Image
            src="/green-dither-2.webp"
            alt="Wyori Dithered Background"
            fill
            className="object-cover object-center"
            priority
          />
        </div>

        {/* Right Side: Dark Form Section */}
        <div className="p-8 md:p-12 flex flex-col justify-center bg-[#080809]">
          <div className="mb-8">
            {/* Wyori Logo Symbol */}
            <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center mb-6">
              <svg className="w-5 h-5 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <h1 className="text-3xl font-extrabold text-white tracking-tight mb-2">Contact us</h1>
            <p className="text-[14px] text-neutral-400">
              We&apos;re here to help with any questions. Email us at{' '}
              <a href="mailto:contact@wyori.app" className="text-white underline underline-offset-4 font-semibold hover:text-[#FF5A00] transition-colors">
                contact@wyori.app
              </a>
              .
            </p>
          </div>

          {submitted ? (
            <div className="bg-white/5 border border-white/10 rounded-2xl p-6 text-center">
              <span className="w-10 h-10 rounded-full bg-[#FF5A00]/20 text-[#FF5A00] inline-flex items-center justify-center mb-3">
                ✓
              </span>
              <h3 className="text-base font-bold text-white mb-1">Message sent!</h3>
              <p className="text-[13px] text-neutral-400">We&apos;ll get back to you within 4 hours.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label htmlFor="name" className="block text-[13px] font-bold text-neutral-300 mb-2">
                  Name
                </label>
                <input
                  type="text"
                  id="name"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="Alison Burgers"
                  className="w-full px-4 py-3 rounded-xl bg-[#141416] border border-neutral-800 text-white text-[14px] placeholder:text-neutral-600 focus:outline-none focus:border-neutral-600 transition-colors"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-[13px] font-bold text-neutral-300 mb-2">
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="you@email.com"
                  className="w-full px-4 py-3 rounded-xl bg-[#141416] border border-neutral-800 text-white text-[14px] placeholder:text-neutral-600 focus:outline-none focus:border-neutral-600 transition-colors"
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-[13px] font-bold text-neutral-300 mb-2">
                  Message
                </label>
                <textarea
                  id="message"
                  required
                  rows={4}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="How can we help you?"
                  className="w-full px-4 py-3 rounded-xl bg-[#141416] border border-neutral-800 text-white text-[14px] placeholder:text-neutral-600 focus:outline-none focus:border-neutral-600 transition-colors resize-none"
                ></textarea>
              </div>

              {error && (
                <p className="text-[12px] text-red-500 font-medium px-1">{error}</p>
              )}

              <button
                type="submit"
                disabled={loading}
                className="w-full py-3.5 px-6 rounded-xl bg-white hover:bg-neutral-200 text-black font-extrabold text-[14px] transition-all duration-200 shadow-md active:scale-[0.99] disabled:opacity-50"
              >
                {loading ? 'Sending...' : 'Send'}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  )
}
