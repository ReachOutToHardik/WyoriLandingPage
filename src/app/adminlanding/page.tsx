'use client'

import React, { useState, useEffect } from 'react'
import Link from 'next/link'
import {
  Users,
  Mail,
  ShieldAlert,
  ArrowRight,
  Download,
  Key,
  Database,
  Inbox,
  RefreshCw,
} from 'lucide-react'

interface WaitlistEntry {
  id: string
  name?: string
  email: string
  created_at: string
}

interface ContactMessage {
  id: string
  name: string
  email: string
  message: string
  created_at: string
}

export default function AdminDashboard() {
  const [passcode, setPasscode] = useState('')
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [authError, setAuthError] = useState('')

  // State Tabs
  const [activeTab, setActiveTab] = useState<'waitlist' | 'messages'>('waitlist')

  // Data states
  const [waitlist, setWaitlist] = useState<WaitlistEntry[]>([])
  const [messages, setMessages] = useState<ContactMessage[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const [isMocked, setIsMocked] = useState(false)
  const [fetchError, setFetchError] = useState('')

  // Verify auth on mount if stored in session
  useEffect(() => {
    const savedPass = localStorage.getItem('wyori_admin_pass')
    if (savedPass === 'wyoriadmin2026') {
      setIsAuthenticated(true)
      fetchData('wyoriadmin2026')
    }
  }, [])

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (passcode === 'wyoriadmin2026') {
      localStorage.setItem('wyori_admin_pass', passcode)
      setIsAuthenticated(true)
      setAuthError('')
      fetchData(passcode)
    } else {
      setAuthError('Incorrect passcode. Please try again.')
    }
  }

  const fetchData = async (authPass: string) => {
    setIsLoading(true)
    setFetchError('')
    try {
      // Fetch waitlist
      const waitlistRes = await fetch(`/api/waitlist?passcode=${authPass}`)
      const waitlistData = await waitlistRes.json()

      // Fetch messages
      const messagesRes = await fetch(`/api/contact?passcode=${authPass}`)
      const messagesData = await messagesRes.json()

      if (waitlistRes.ok && messagesRes.ok) {
        setWaitlist(waitlistData.data || [])
        setMessages(messagesData.data || [])
        if (waitlistData.mocked || messagesData.mocked) {
          setIsMocked(true)
        } else {
          setIsMocked(false)
        }
      } else {
        setFetchError('Failed to retrieve dashboard records. Please verify API configuration.')
      }
    } catch (err) {
      setFetchError('Connection error occurred while fetching submissions.')
    } finally {
      setIsLoading(false)
    }
  }

  const handleLogout = () => {
    localStorage.removeItem('wyori_admin_pass')
    setIsAuthenticated(false)
    setPasscode('')
    setWaitlist([])
    setMessages([])
  }

  // Export to CSV helper
  const exportToCSV = (type: 'waitlist' | 'messages') => {
    let csvContent = 'data:text/csv;charset=utf-8,'
    if (type === 'waitlist') {
      csvContent += 'ID,Name,Email Address,Registered Time\n'
      waitlist.forEach((entry) => {
        csvContent += `"${entry.id}","${entry.name || ''}","${entry.email}","${entry.created_at}"\n`
      })
    } else {
      csvContent += 'ID,Sender Name,Email Address,Message Content,Submission Time\n'
      messages.forEach((msg) => {
        const cleanMsg = msg.message.replace(/"/g, '""')
        csvContent += `"${msg.id}","${msg.name}","${msg.email}","${cleanMsg}","${msg.created_at}"\n`
      })
    }

    const encodedUri = encodeURI(csvContent)
    const link = document.createElement('a')
    link.setAttribute('href', encodedUri)
    link.setAttribute('download', `wyori_${type}_export_${new Date().toISOString().slice(0, 10)}.csv`)
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }

  // Passcode Lock Overlay UI
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-[#030712] flex items-center justify-center px-6 relative overflow-hidden text-white">
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[500px] h-[250px] bg-[#FF5A00]/10 rounded-full blur-[100px] pointer-events-none"></div>

        <div className="max-w-md w-full bg-[#080809] border border-neutral-800 rounded-3xl p-8 shadow-2xl relative z-10 space-y-6">
          <div className="text-center space-y-2">
            <div className="w-12 h-12 rounded-2xl bg-[#FF5A00]/10 border border-[#FF5A00]/20 flex items-center justify-center mx-auto mb-3">
              <Key className="w-6 h-6 text-[#FF5A00]" />
            </div>
            <h1 className="text-2xl font-serif font-extrabold tracking-tight">Admin Gatekeeper</h1>
            <p className="text-xs text-neutral-400">
              Access restricted. Please submit admin passcode to load database submissions.
            </p>
          </div>

          <form onSubmit={handleLoginSubmit} className="space-y-4">
            <input
              type="password"
              required
              value={passcode}
              onChange={(e) => setPasscode(e.target.value)}
              placeholder="Enter passcode"
              className="w-full bg-neutral-900 border border-neutral-800 rounded-xl px-4 py-3 text-sm placeholder:text-neutral-500 focus:outline-none focus:border-[#FF5A00] text-center tracking-widest font-mono"
            />
            {authError && <p className="text-xs text-red-500 text-center font-bold">{authError}</p>}

            <button
              type="submit"
              className="w-full py-3 bg-[#FF5A00] hover:bg-[#E65100] text-white font-bold rounded-xl text-xs transition-colors shadow-md flex items-center justify-center gap-1.5"
            >
              <span>Unlock Admin Panel</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </form>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-[#030712] text-white p-6 md:p-12 relative overflow-hidden transition-colors">
      <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-[#FF5A00]/5 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto space-y-8 relative z-10">
        
        {/* Header Block */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-b border-neutral-900 pb-6">
          <div>
            <div className="flex items-center gap-2 mb-1.5">
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider text-[#FF5A00] bg-[#FF5A00]/10 border border-[#FF5A00]/20">
                System Console
              </span>
            </div>
            <h1 className="text-3xl font-serif font-extrabold tracking-tight">Wyori Admin Central</h1>
            <p className="text-xs text-neutral-400 mt-1">
              Analyze leads, manage customer conversations, and monitor active waitlists.
            </p>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              onClick={() => fetchData(localStorage.getItem('wyori_admin_pass') || '')}
              className="p-3 bg-neutral-900 border border-neutral-800 rounded-xl hover:bg-neutral-800 transition-colors text-neutral-400 hover:text-white"
              title="Refresh database entries"
            >
              <RefreshCw className={`w-4 h-4 ${isLoading ? 'animate-spin text-[#FF5A00]' : ''}`} />
            </button>
            <button
              onClick={handleLogout}
              className="px-4 py-2.5 bg-neutral-900 border border-neutral-800 rounded-xl text-xs font-bold hover:bg-neutral-800 transition-colors text-neutral-300 hover:text-white"
            >
              Lock Console
            </button>
          </div>
        </div>

        {/* Warning Banner if Supabase keys missing */}
        {isMocked && (
          <div className="bg-amber-500/10 border border-amber-500/20 rounded-2xl p-4 text-amber-400 text-xs leading-relaxed flex items-start gap-3">
            <ShieldAlert className="w-5 h-5 shrink-0 mt-0.5" />
            <div>
              <strong className="font-bold text-amber-300 block mb-0.5">Warning: Running in Simulated Memory Mode</strong>
              Supabase environment variables (<code className="bg-black/50 px-1 py-0.5 rounded text-[11px] font-mono">NEXT_PUBLIC_SUPABASE_URL</code> & <code className="bg-black/50 px-1 py-0.5 rounded text-[11px] font-mono">NEXT_PUBLIC_SUPABASE_ANON_KEY</code>) are missing on your production host (Vercel). Data stored in memory resets whenever the server restarts. Add these keys to Vercel Project Settings to persist to Supabase permanently.
            </div>
          </div>
        )}

        {/* Stats Blocks */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          <div className="bg-[#080809] border border-neutral-900 rounded-2xl p-6 flex items-center justify-between shadow-sm">
            <div className="space-y-1">
              <span className="text-[10px] font-bold text-neutral-500 uppercase tracking-widest">Waitlist Submissions</span>
              <h3 className="text-3xl font-extrabold">{waitlist.length}</h3>
            </div>
            <div className="w-12 h-12 rounded-xl bg-[#FF5A00]/10 flex items-center justify-center text-[#FF5A00]">
              <Users className="w-5 h-5" />
            </div>
          </div>

          <div className="bg-[#080809] border border-neutral-900 rounded-2xl p-6 flex items-center justify-between shadow-sm">
            <div className="space-y-1">
              <span className="text-[10px] font-bold text-neutral-500 uppercase tracking-widest">Customer Messages</span>
              <h3 className="text-3xl font-extrabold">{messages.length}</h3>
            </div>
            <div className="w-12 h-12 rounded-xl bg-cyan-500/10 flex items-center justify-center text-cyan-400">
              <Mail className="w-5 h-5" />
            </div>
          </div>

          <div className="bg-[#080809] border border-neutral-900 rounded-2xl p-6 flex items-center justify-between shadow-sm">
            <div className="space-y-1">
              <span className="text-[10px] font-bold text-neutral-500 uppercase tracking-widest">Database Connection</span>
              <h3 className={`text-base font-bold flex items-center gap-1.5 mt-1.5 ${isMocked ? 'text-amber-400' : 'text-emerald-400'}`}>
                <Database className="w-4 h-4" />
                <span>{isMocked ? 'Simulated (In-Memory)' : 'Active (Supabase)'}</span>
              </h3>
            </div>
            <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${isMocked ? 'bg-amber-500/10 text-amber-400' : 'bg-emerald-500/10 text-emerald-400'}`}>
              <Database className="w-5 h-5" />
            </div>
          </div>
        </div>

        {/* Dynamic Tab Switchers */}
        <div className="flex border-b border-neutral-900 gap-1.5">
          <button
            onClick={() => setActiveTab('waitlist')}
            className={`px-5 py-3 text-xs font-bold transition-all border-b-2 tracking-wider ${
              activeTab === 'waitlist'
                ? 'border-[#FF5A00] text-[#FF5A00]'
                : 'border-transparent text-neutral-400 hover:text-white'
            }`}
          >
            Waitlist Entries ({waitlist.length})
          </button>
          <button
            onClick={() => setActiveTab('messages')}
            className={`px-5 py-3 text-xs font-bold transition-all border-b-2 tracking-wider ${
              activeTab === 'messages'
                ? 'border-[#FF5A00] text-[#FF5A00]'
                : 'border-transparent text-neutral-400 hover:text-white'
            }`}
          >
            Contact Messages ({messages.length})
          </button>
        </div>

        {/* Content Screens */}
        {fetchError ? (
          <div className="bg-red-500/10 border border-red-500/20 rounded-2xl p-6 text-center space-y-3">
            <ShieldAlert className="w-8 h-8 text-red-500 mx-auto" />
            <p className="text-xs text-red-400">{fetchError}</p>
          </div>
        ) : isLoading ? (
          <div className="py-20 text-center space-y-4">
            <RefreshCw className="w-8 h-8 text-[#FF5A00] animate-spin mx-auto" />
            <p className="text-xs text-neutral-400">Retrieving active submissions...</p>
          </div>
        ) : activeTab === 'waitlist' ? (
          <div className="bg-[#080809] border border-neutral-900 rounded-3xl overflow-hidden shadow-sm p-6 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h3 className="text-base font-bold">Waitlist Submissions</h3>
                <p className="text-xs text-neutral-400 mt-0.5">Leads expressing interest in the product beta.</p>
              </div>
              {waitlist.length > 0 && (
                <button
                  onClick={() => exportToCSV('waitlist')}
                  className="px-4 py-2 bg-neutral-900 hover:bg-neutral-800 border border-neutral-800 text-white rounded-xl text-xs font-bold flex items-center gap-1.5 transition-colors self-start sm:self-auto"
                >
                  <Download className="w-3.5 h-3.5" /> Export Waitlist CSV
                </button>
              )}
            </div>

            {waitlist.length === 0 ? (
              <div className="py-14 text-center space-y-2">
                <Inbox className="w-8 h-8 text-neutral-600 mx-auto" />
                <p className="text-xs text-neutral-400 font-bold">No waitlist submissions found.</p>
              </div>
            ) : (
              <div className="overflow-x-auto border border-neutral-900 rounded-2xl">
                <table className="w-full border-collapse text-left">
                  <thead>
                    <tr className="border-b border-neutral-900 bg-neutral-950 text-neutral-400 text-[10px] font-bold uppercase tracking-wider">
                      <th className="px-5 py-3">#</th>
                      <th className="px-5 py-3">Name</th>
                      <th className="px-5 py-3">Email Address</th>
                      <th className="px-5 py-3 text-right">Registered Date</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-neutral-900/60 text-xs">
                    {waitlist.map((entry, idx) => (
                      <tr key={entry.id} className="hover:bg-neutral-900/25 transition-colors">
                        <td className="px-5 py-3.5 text-neutral-500 font-mono">{idx + 1}</td>
                        <td className="px-5 py-3.5 font-bold text-neutral-200">{entry.name || '—'}</td>
                        <td className="px-5 py-3.5 text-neutral-300">{entry.email}</td>
                        <td className="px-5 py-3.5 text-neutral-400 text-right font-mono">
                          {new Date(entry.created_at).toLocaleString()}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        ) : (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h3 className="text-base font-bold">Inbound Contact Messages</h3>
                <p className="text-xs text-neutral-400 mt-0.5">Customer feedback, technical questions, and support tickets.</p>
              </div>
              {messages.length > 0 && (
                <button
                  onClick={() => exportToCSV('messages')}
                  className="px-4 py-2 bg-neutral-900 hover:bg-neutral-800 border border-neutral-800 text-white rounded-xl text-xs font-bold flex items-center gap-1.5 transition-colors self-start sm:self-auto"
                >
                  <Download className="w-3.5 h-3.5" /> Export Messages CSV
                </button>
              )}
            </div>

            {messages.length === 0 ? (
              <div className="bg-[#080809] border border-neutral-900 rounded-3xl py-14 text-center space-y-2">
                <Inbox className="w-8 h-8 text-neutral-600 mx-auto" />
                <p className="text-xs text-neutral-400 font-bold">No messages found.</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {messages.map((msg) => (
                  <div key={msg.id} className="bg-[#080809] border border-neutral-900 rounded-2xl p-6 space-y-4 shadow-sm flex flex-col justify-between">
                    <div className="space-y-3">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <h4 className="text-sm font-bold text-neutral-200">{msg.name}</h4>
                          <span className="text-[11px] font-mono text-[#FF5A00] font-semibold">{msg.email}</span>
                        </div>
                        <span className="text-[10px] font-mono text-neutral-500 shrink-0">
                          {new Date(msg.created_at).toLocaleDateString()}
                        </span>
                      </div>
                      <p className="text-xs text-neutral-300 bg-neutral-950 p-4 border border-neutral-900/60 rounded-xl leading-relaxed whitespace-pre-wrap">
                        {msg.message}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

      </div>
    </div>
  )
}
