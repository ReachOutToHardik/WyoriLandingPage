import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Coming Soon — Wyori is Launching',
  description: 'Wyori is launching soon. Join the waitlist to get early access to branded short links, custom domains, click analytics, and team workspaces.',
  robots: { index: false, follow: false },
}

export default function ComingSoonLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
