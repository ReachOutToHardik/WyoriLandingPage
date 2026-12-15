import { ogFor } from '@/lib/toolMeta'
import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'About Wyori — Our Mission & Story',
  description: 'Wyori is the link intelligence platform for modern creators and teams. Learn about our mission to make link management simple, powerful, and accessible.',
  alternates: { canonical: 'https://www.wyori.app/about' },
  ...ogFor("/about", "About Wyori — Our Mission & Story", "Wyori is the link intelligence platform for modern creators and teams. Learn about our mission to make link management simple, powerful, and accessible."),
}

export default function AboutPage() {
  return (
    <>
      <section className="py-24 md:py-32">
        <div className="max-w-4xl mx-auto px-6">
          <div className="text-center mb-16">
            <p className="text-xs font-semibold text-orange uppercase tracking-widest mb-4">About</p>
            <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight text-charcoal mb-5">
              Making links<br />work harder
            </h1>
            <p className="text-lg text-medium-gray leading-relaxed max-w-2xl mx-auto">
              We built Wyori because link management shouldn't be complicated, expensive, or ugly. Every creator and team deserves professional tools to track and grow their online presence.
            </p>
          </div>

          <div className="prose prose-lg max-w-none">
            <div className="grid md:grid-cols-2 gap-8 mb-16">
              <div className="bg-light-gray rounded-2xl p-8">
                <h3 className="text-lg font-bold text-charcoal mb-3">Our mission</h3>
                <p className="text-sm text-medium-gray leading-relaxed">
                  To give every creator, marketer, and team the power to understand and optimize their links. We believe data should be accessible, tools should be intuitive, and pricing should be fair.
                </p>
              </div>
              <div className="bg-light-gray rounded-2xl p-8">
                <h3 className="text-lg font-bold text-charcoal mb-3">Built in India</h3>
                <p className="text-sm text-medium-gray leading-relaxed">
                  Wyori is proudly built in India, serving teams worldwide. Our infrastructure spans the globe with edge nodes on every continent for sub-50ms redirects anywhere.
                </p>
              </div>
            </div>

            <div className="mb-16">
              <h2 className="text-2xl font-extrabold tracking-tight text-charcoal text-center mb-10">What we believe</h2>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {[
                  { title: 'Links are brand assets', desc: 'Every link you share represents your brand. They should be clean, professional, and memorable.' },
                  { title: 'Data belongs to you', desc: 'Your analytics data is yours. Export anytime, access via API, never locked in.' },
                  { title: 'Fair pricing always', desc: 'Unlimited clicks on every plan. We charge for features, not for traffic.' },
                  { title: 'Speed is non-negotiable', desc: 'Sub-50ms redirects globally. Your visitors should never wait for a link to resolve.' },
                  { title: 'Privacy first', desc: 'We track clicks, not people. No cookies, no fingerprinting, GDPR compliant by design.' },
                  { title: 'Teams deserve better', desc: 'Link management is a team sport. Collaboration features are built in, not bolted on.' },
                ].map((v) => (
                  <div key={v.title} className="border border-border rounded-xl p-6">
                    <h4 className="text-base font-bold text-charcoal mb-2">{v.title}</h4>
                    <p className="text-sm text-medium-gray leading-relaxed">{v.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
              {[
                { value: '2.4M+', label: 'Links created' },
                { value: '10K+', label: 'Active teams' },
                { value: '99.99%', label: 'Uptime' },
                { value: '42ms', label: 'Avg latency' },
              ].map((s) => (
                <div key={s.label} className="text-center p-6 bg-light-gray rounded-xl">
                  <div className="text-2xl font-extrabold text-charcoal tracking-tight">{s.value}</div>
                  <div className="text-xs text-medium-gray mt-1">{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-light-gray text-center">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-2xl md:text-4xl font-extrabold tracking-tight text-charcoal mb-4">Join us</h2>
          <p className="text-base text-medium-gray mb-8">Start using Wyori today and see the difference professional link management makes.</p>
          <Link href="/signup" className="inline-block px-8 py-3.5 bg-orange hover:bg-orange-hover text-white font-semibold rounded-xl transition-all">
            Get started free
          </Link>
        </div>
      </section>
    </>
  )
}
