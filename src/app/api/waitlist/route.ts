import { NextResponse } from 'next/server'
import { supabase } from '@/lib/supabase'

// Fallback in-memory store for development/testing when Supabase is not configured
let mockWaitlist: any[] = []

export async function POST(request: Request) {
  try {
    const { email, name } = await request.json()

    if (!name || !name.trim()) {
      return NextResponse.json({ error: 'Name is required' }, { status: 400 })
    }

    if (!email || !email.includes('@')) {
      return NextResponse.json({ error: 'Valid email is required' }, { status: 400 })
    }

    if (supabase) {
      const { data, error } = await supabase
        .from('waitlist')
        .insert([{ email, name }])
        .select()

      if (error) {
        console.error('Supabase Waitlist POST Error:', error)
        // If it's a unique constraint violation (already registered)
        if (error.code === '23505') {
          return NextResponse.json({ error: 'This email is already registered on the waitlist.' }, { status: 409 })
        }
        return NextResponse.json({ error: error.message }, { status: 500 })
      }

      return NextResponse.json({ success: true, data })
    } else {
      // Mock flow
      if (mockWaitlist.some(item => item.email === email)) {
        return NextResponse.json({ error: 'This email is already registered on the waitlist.' }, { status: 409 })
      }
      const newEntry = {
        id: Math.random().toString(36).slice(2),
        email,
        name,
        created_at: new Date().toISOString(),
      }
      mockWaitlist.push(newEntry)
      return NextResponse.json({ success: true, data: [newEntry], mocked: true })
    }
  } catch (err: any) {
    return NextResponse.json({ error: err.message || 'Internal Server Error' }, { status: 500 })
  }
}

export async function GET(request: Request) {
  try {
    // Basic passcode check for security
    const { searchParams } = new URL(request.url)
    const passcode = searchParams.get('passcode')

    if (passcode !== 'wyoriadmin2026') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    if (supabase) {
      const { data, error } = await supabase
        .from('waitlist')
        .select('*')
        .order('created_at', { ascending: false })

      if (error) {
        return NextResponse.json({ error: error.message }, { status: 500 })
      }

      return NextResponse.json({ data })
    } else {
      return NextResponse.json({ data: [...mockWaitlist].reverse(), mocked: true })
    }
  } catch (err: any) {
    return NextResponse.json({ error: err.message || 'Internal Server Error' }, { status: 500 })
  }
}
