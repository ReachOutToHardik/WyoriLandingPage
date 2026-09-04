'use client'

import React, { useState, useEffect, useRef } from 'react'
import {
  Calendar as CalendarIcon,
  Clock,
  Sparkles,
  Copy,
  Check,
  Hourglass,
} from 'lucide-react'

export default function AgeCalculator() {
  const [dob, setDob] = useState<string>('2000-01-15')
  const [useCurrentTime, setUseCurrentTime] = useState<boolean>(true)
  const [customDate, setCustomDate] = useState<string>('')
  const [currentTime, setCurrentTime] = useState<Date>(new Date())
  const [copied, setCopied] = useState<boolean>(false)

  const dateInputRef = useRef<HTMLInputElement>(null)
  const targetDateInputRef = useRef<HTMLInputElement>(null)

  // Live real-time tick every second
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date())
    }, 1000)
    return () => clearInterval(timer)
  }, [])

  const openDobPicker = () => {
    if (dateInputRef.current) {
      if (typeof dateInputRef.current.showPicker === 'function') {
        dateInputRef.current.showPicker()
      } else {
        dateInputRef.current.focus()
      }
    }
  }

  const openTargetPicker = () => {
    if (targetDateInputRef.current) {
      if (typeof targetDateInputRef.current.showPicker === 'function') {
        targetDateInputRef.current.showPicker()
      } else {
        targetDateInputRef.current.focus()
      }
    }
  }

  const calculateAge = () => {
    if (!dob) return null

    const birth = new Date(`${dob}T00:00:00`)
    const target = useCurrentTime || !customDate ? currentTime : new Date(`${customDate}T00:00:00`)

    if (isNaN(birth.getTime()) || isNaN(target.getTime())) return null
    if (target < birth) return null

    let years = target.getFullYear() - birth.getFullYear()
    let months = target.getMonth() - birth.getMonth()
    let days = target.getDate() - birth.getDate()
    let hours = target.getHours()
    let minutes = target.getMinutes()
    let seconds = target.getSeconds()

    if (days < 0) {
      months -= 1
      const prevMonthLastDay = new Date(target.getFullYear(), target.getMonth(), 0).getDate()
      days += prevMonthLastDay
    }

    if (months < 0) {
      years -= 1
      months += 12
    }

    const diffMs = target.getTime() - birth.getTime()
    const totalSeconds = Math.floor(diffMs / 1000)
    const totalMinutes = Math.floor(totalSeconds / 60)
    const totalHours = Math.floor(totalMinutes / 60)
    const totalDays = Math.floor(totalHours / 24)
    const totalWeeks = Math.floor(totalDays / 7)
    const totalMonths = (years * 12) + months

    // Next birthday countdown
    const currentYear = target.getFullYear()
    let nextBday = new Date(currentYear, birth.getMonth(), birth.getDate(), 0, 0, 0)
    if (nextBday.getTime() <= target.getTime()) {
      nextBday = new Date(currentYear + 1, birth.getMonth(), birth.getDate(), 0, 0, 0)
    }

    const msUntilBday = nextBday.getTime() - target.getTime()
    const bdayDays = Math.floor(msUntilBday / (1000 * 60 * 60 * 24))
    const bdayHours = Math.floor((msUntilBday / (1000 * 60 * 60)) % 24)
    const bdayMins = Math.floor((msUntilBday / (1000 * 60)) % 60)
    const bdaySecs = Math.floor((msUntilBday / 1000) % 60)

    // Day of week born
    const daysOfWeek = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']
    const dayBorn = daysOfWeek[birth.getDay()]

    // Zodiac sign
    const getZodiac = (m: number, d: number) => {
      const z = [
        { sign: 'Capricorn', from: [1, 1], to: [1, 19] },
        { sign: 'Aquarius', from: [1, 20], to: [2, 18] },
        { sign: 'Pisces', from: [2, 19], to: [3, 20] },
        { sign: 'Aries', from: [3, 21], to: [4, 19] },
        { sign: 'Taurus', from: [4, 20], to: [5, 20] },
        { sign: 'Gemini', from: [5, 21], to: [6, 20] },
        { sign: 'Cancer', from: [6, 21], to: [7, 22] },
        { sign: 'Leo', from: [7, 23], to: [8, 22] },
        { sign: 'Virgo', from: [8, 23], to: [9, 22] },
        { sign: 'Libra', from: [9, 23], to: [10, 22] },
        { sign: 'Scorpio', from: [10, 23], to: [11, 21] },
        { sign: 'Sagittarius', from: [11, 22], to: [12, 21] },
        { sign: 'Capricorn', from: [12, 22], to: [12, 31] },
      ]
      const bMonth = m + 1
      for (const item of z) {
        if (
          (bMonth === item.from[0] && d >= item.from[1]) ||
          (bMonth === item.to[0] && d <= item.to[1])
        ) {
          return item.sign
        }
      }
      return 'Capricorn'
    }

    const zodiac = getZodiac(birth.getMonth(), birth.getDate())

    return {
      years,
      months,
      days,
      hours,
      minutes,
      seconds,
      totalMonths,
      totalWeeks,
      totalDays,
      totalHours,
      totalMinutes,
      totalSeconds,
      bdayDays,
      bdayHours,
      bdayMins,
      bdaySecs,
      dayBorn,
      zodiac,
    }
  }

  const result = calculateAge()

  const copyResult = () => {
    if (!result) return
    const text = `${result.years} years, ${result.months} months, ${result.days} days, ${result.hours} hours, ${result.minutes} minutes, ${result.seconds} seconds (${result.totalSeconds.toLocaleString()} total seconds)`
    navigator.clipboard.writeText(text)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="bg-white dark:bg-[#080809] border border-border dark:border-neutral-800 rounded-3xl p-6 sm:p-8 shadow-xl space-y-6">
      {/* Date Pickers */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {/* Date of Birth Box with Calendar Button */}
        <div className="space-y-2">
          <label className="text-xs font-bold text-charcoal dark:text-white uppercase tracking-wider flex items-center gap-1.5">
            <CalendarIcon className="w-3.5 h-3.5 text-[#FF5A00]" />
            <span>Date of Birth</span>
          </label>
          <div className="relative flex items-center">
            <input
              ref={dateInputRef}
              type="date"
              value={dob}
              onChange={(e) => setDob(e.target.value)}
              className="w-full bg-neutral-50 dark:bg-neutral-900 border border-border dark:border-neutral-800 rounded-xl px-4 py-3 text-sm font-semibold focus:outline-none focus:border-[#FF5A00] pr-14 text-charcoal dark:text-white"
            />
            <button
              type="button"
              onClick={openDobPicker}
              title="Click to open calendar"
              className="absolute right-2.5 px-2.5 py-1.5 rounded-lg bg-neutral-200 dark:bg-neutral-800 hover:bg-[#FF5A00] text-charcoal dark:text-white hover:text-white transition-colors flex items-center gap-1 text-xs font-bold shadow-xs"
            >
              <CalendarIcon className="w-4 h-4 text-[#FF5A00] group-hover:text-white" />
            </button>
          </div>
        </div>

        {/* Target Date Box */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <label className="text-xs font-bold text-charcoal dark:text-white uppercase tracking-wider flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-[#FF5A00]" />
              <span>Target / Cutoff Date</span>
            </label>
            <button
              onClick={() => setUseCurrentTime(!useCurrentTime)}
              className="text-[10px] font-bold text-[#FF5A00] hover:underline"
            >
              {useCurrentTime ? 'Pick specific date' : 'Use live clock'}
            </button>
          </div>
          {useCurrentTime ? (
            <div className="w-full bg-neutral-50 dark:bg-neutral-900 border border-border dark:border-neutral-800 rounded-xl px-4 py-3 text-sm font-semibold flex items-center justify-between">
              <span className="text-charcoal dark:text-white">
                {currentTime.toLocaleDateString()} {currentTime.toLocaleTimeString()}
              </span>
              <span className="flex items-center gap-1.5 text-[11px] font-bold text-emerald-500">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                Live Clock
              </span>
            </div>
          ) : (
            <div className="relative flex items-center">
              <input
                ref={targetDateInputRef}
                type="date"
                value={customDate}
                onChange={(e) => setCustomDate(e.target.value)}
                className="w-full bg-neutral-50 dark:bg-neutral-900 border border-border dark:border-neutral-800 rounded-xl px-4 py-3 text-sm font-semibold focus:outline-none focus:border-[#FF5A00] pr-14 text-charcoal dark:text-white"
              />
              <button
                type="button"
                onClick={openTargetPicker}
                title="Click to open calendar"
                className="absolute right-2.5 px-2.5 py-1.5 rounded-lg bg-neutral-200 dark:bg-neutral-800 hover:bg-[#FF5A00] text-charcoal dark:text-white hover:text-white transition-colors flex items-center gap-1 text-xs font-bold shadow-xs"
              >
                <CalendarIcon className="w-4 h-4 text-[#FF5A00]" />
              </button>
            </div>
          )}
        </div>
      </div>

      {result ? (
        <div className="space-y-6 pt-2">
          {/* Main Hero Age Display with Live Seconds */}
          <div className="bg-gradient-to-br from-[#FF5A00]/10 via-white dark:via-[#080809] to-transparent border border-[#FF5A00]/30 rounded-2xl p-6 sm:p-8 relative overflow-hidden">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#FF5A00] bg-[#FF5A00]/10 px-3 py-1 rounded-full border border-[#FF5A00]/20">
                    Exact Chronological Age
                  </span>
                  <span className="flex items-center gap-1 text-[10px] font-bold text-emerald-500">
                    <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                    Ticking Live
                  </span>
                </div>

                <div className="text-3xl sm:text-5xl font-black text-charcoal dark:text-white tracking-tight">
                  {result.years} <span className="text-lg sm:text-2xl font-bold text-medium-gray">years</span> {result.months} <span className="text-lg sm:text-2xl font-bold text-medium-gray">months</span> {result.days} <span className="text-lg sm:text-2xl font-bold text-medium-gray">days</span>
                </div>

                {/* Sub-second precision */}
                <div className="flex items-center gap-2 text-sm sm:text-base font-bold text-[#FF5A00] mt-2 font-mono">
                  <Clock className="w-4 h-4 shrink-0" />
                  <span>
                    {result.hours} hours : {result.minutes} mins : {result.seconds < 10 ? `0${result.seconds}` : result.seconds} secs
                  </span>
                </div>

                <p className="text-xs text-medium-gray dark:text-neutral-400 mt-2">
                  Born on a <strong className="text-charcoal dark:text-white">{result.dayBorn}</strong> • Zodiac: <strong className="text-charcoal dark:text-white">{result.zodiac}</strong>
                </p>
              </div>

              <button
                onClick={copyResult}
                className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#FF5A00] hover:bg-[#E65100] text-white text-xs font-bold transition-all shadow-xs shrink-0"
              >
                {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? 'Copied' : 'Copy Exact Age'}</span>
              </button>
            </div>
          </div>

          {/* Next Birthday Live Countdown Timer */}
          <div className="bg-neutral-50 dark:bg-neutral-900/60 border border-border dark:border-neutral-800 rounded-2xl p-5">
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-bold uppercase tracking-wider text-charcoal dark:text-white flex items-center gap-1.5">
                <Hourglass className="w-4 h-4 text-[#FF5A00]" />
                <span>Next Birthday Countdown</span>
              </span>
              <span className="text-[10px] font-semibold text-medium-gray">
                {result.bdayDays} days remaining
              </span>
            </div>
            <div className="grid grid-cols-4 gap-2 text-center font-mono">
              <div className="bg-white dark:bg-neutral-800 rounded-xl p-2.5 border border-border dark:border-neutral-700">
                <div className="text-xl sm:text-2xl font-black text-charcoal dark:text-white">{result.bdayDays}</div>
                <div className="text-[9px] uppercase tracking-wider text-medium-gray font-sans">Days</div>
              </div>
              <div className="bg-white dark:bg-neutral-800 rounded-xl p-2.5 border border-border dark:border-neutral-700">
                <div className="text-xl sm:text-2xl font-black text-charcoal dark:text-white">{result.bdayHours}</div>
                <div className="text-[9px] uppercase tracking-wider text-medium-gray font-sans">Hours</div>
              </div>
              <div className="bg-white dark:bg-neutral-800 rounded-xl p-2.5 border border-border dark:border-neutral-700">
                <div className="text-xl sm:text-2xl font-black text-charcoal dark:text-white">{result.bdayMins}</div>
                <div className="text-[9px] uppercase tracking-wider text-medium-gray font-sans">Mins</div>
              </div>
              <div className="bg-white dark:bg-neutral-800 rounded-xl p-2.5 border border-[#FF5A00]/40">
                <div className="text-xl sm:text-2xl font-black text-[#FF5A00]">{result.bdaySecs}</div>
                <div className="text-[9px] uppercase tracking-wider text-medium-gray font-sans">Secs</div>
              </div>
            </div>
          </div>

          {/* Granular Lifespan Breakdown Metrics (With Ticking Seconds) */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            {[
              { label: 'Total Months', val: result.totalMonths.toLocaleString() },
              { label: 'Total Weeks', val: result.totalWeeks.toLocaleString() },
              { label: 'Total Days', val: result.totalDays.toLocaleString() },
              { label: 'Total Hours', val: result.totalHours.toLocaleString() },
              { label: 'Total Minutes', val: result.totalMinutes.toLocaleString() },
              { label: 'Total Seconds', val: result.totalSeconds.toLocaleString(), highlight: true },
            ].map((metric) => (
              <div
                key={metric.label}
                className={`rounded-xl p-3.5 text-center border ${
                  metric.highlight
                    ? 'bg-[#FF5A00]/5 border-[#FF5A00]/40'
                    : 'bg-neutral-50 dark:bg-neutral-900/60 border-border dark:border-neutral-800'
                }`}
              >
                <div className={`text-base sm:text-lg font-bold font-mono ${metric.highlight ? 'text-[#FF5A00]' : 'text-charcoal dark:text-white'}`}>
                  {metric.val}
                </div>
                <div className="text-[10px] text-medium-gray dark:text-neutral-400 mt-0.5">{metric.label}</div>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="p-6 text-center text-xs text-medium-gray bg-neutral-50 dark:bg-neutral-900 rounded-2xl">
          Please select a valid date of birth.
        </div>
      )}
    </div>
  )
}
