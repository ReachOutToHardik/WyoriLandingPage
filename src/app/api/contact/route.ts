import { NextResponse } from 'next/server'
import { supabase } from '@/lib/supabase'

// Fallback in-memory store for development/testing when Supabase is not configured
let mockMessages: any[] = []

export async function POST(request: Request) {
  try {
    const { name, email, message } = await request.json()

    if (!name || !email || !message) {
      return NextResponse.json({ error: 'All fields are required' }, { status: 400 })
    }

    if (supabase) {
      const { data, error } = await supabase
        .from('contact_messages')
        .insert([{ name, email, message }])
        .select()

      if (error) {
        console.error('Supabase Contact POST Error:', error)
        return NextResponse.json({ error: error.message }, { status: 500 })
      }

      return NextResponse.json({ success: true, data })
    } else {
      // Mock flow
      const newEntry = {
        id: Math.random().toString(36).slice(2),
        name,
        email,
        message,
        created_at: new Date().toISOString(),
      }
      mockMessages.push(newEntry)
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
        .from('contact_messages')
        .select('*')
        .order('created_at', { ascending: false })

      if (error) {
        return NextResponse.json({ error: error.message }, { status: 500 })
      }

      return NextResponse.json({ data })
    } else {
      return NextResponse.json({ data: [...mockMessages].reverse(), mocked: true })
    }
  } catch (err: any) {
    return NextResponse.json({ error: err.message || 'Internal Server Error' }, { status: 500 })
  }
}
