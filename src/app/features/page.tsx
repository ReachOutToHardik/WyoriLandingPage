import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Features — Everything You Need to Own Your Links',
  description: 'Custom domains, edge redirects, QR codes, bio pages, team collaboration, developer API, real-time analytics, and more. Explore all Wyori features.',
  alternates: { canonical: 'https://wyori.app/features' },
  keywords: ['link shortener features', 'custom domain links', 'link analytics', 'qr code generator', 'bio page builder', 'team link management', 'url shortener features'],
}

const features = [
  {
    icon: (
      <svg className="w-5 h-5 text-[#FF5A00]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
        <path strokeLinecap="round" strokeLinejoin="round" d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
      </svg>
    ),
    title: 'Branded Short Links',
    description: 'Create memorable, branded short links that build trust and increase click-through rates. Custom slugs, bulk creation, and link-in-bio support.',
    href: '/url-shortener',
  },
  {
    icon: (
      <svg className="w-5 h-5 text-[#FF5A00]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
        <circle cx="12" cy="12" r="10" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M2 12h20M12 2a15.3 15.3 0 014 10 15.3 15.3 0 01-4 10 15.3 15.3 0 01-4-10 15.3 15.3 0 014-10z" />
      </svg>
    ),
    title: 'Custom Domains',
    description: 'Use your own domain for all short links. Automatic SSL provisioning, DNS verification, wildcard support, and instant propagation worldwide.',
    href: '/custom-domains',
  },
  {
    icon: (
      <svg className="w-5 h-5 text-[#FF5A00]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
        <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
    title: 'Edge Redirects',
    description: 'Sub-50ms redirect speeds globally via edge network. Your visitors never wait. 99.99% uptime SLA with real-time status monitoring.',
    href: '/features',
  },
  {
    icon: (
      <svg className="w-5 h-5 text-[#FF5A00]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10a2 2 0 01-2 2h-2a2 2 0 01-2-2zm9-1v-6a2 2 0 00-2-2h-2a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2z" />
      </svg>
    ),
    title: 'Real-Time Analytics',
    description: 'Track clicks, geographic data, device types, referrers, and more. Export data via CSV or access it through our API. Retention from 7 days to forever.',
    href: '/link-analytics',
  },
  {
    icon: (
      <svg className="w-5 h-5 text-[#FF5A00]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
        <rect x="3" y="3" width="7" height="7" />
        <rect x="14" y="3" width="7" height="7" />
        <rect x="14" y="14" width="7" height="7" />
        <rect x="3" y="14" width="7" height="7" />
      </svg>
    ),
    title: 'Dynamic QR Codes',
    description: 'Generate QR codes that link to your short URLs. Update the destination anytime without reprinting. Customizable colors, logos, and formats.',
    href: '/qr-code-generator',
  },
  {
    icon: (
      <svg className="w-5 h-5 text-[#FF5A00]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
        <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16m-7 6h7" />
      </svg>
    ),
    title: 'Bio Pages',
    description: 'Create beautiful link-in-bio pages for your social profiles. Custom themes, analytics, and unlimited links. No coding required.',
    href: '/bio-pages',
  },
  {
    icon: (
      <svg className="w-5 h-5 text-[#FF5A00]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
        <path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
      </svg>
    ),
    title: 'Team Collaboration',
    description: 'Invite teammates, assign roles (Admin, Editor, Viewer), share workspaces, and manage permissions. Built for teams from day one.',
    href: '/features',
  },
  {
    icon: (
      <svg className="w-5 h-5 text-[#FF5A00]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
        <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M7 11V7a5 5 0 0110 0v4" />
      </svg>
    ),
    title: 'Link Security',
    description: 'Password-protect sensitive links, set expiration dates, limit click counts, and enable device targeting. Full control over access.',
    href: '/features',
  },
  {
    icon: (
      <svg className="w-5 h-5 text-[#FF5A00]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
        <path strokeLinecap="round" strokeLinejoin="round" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
      </svg>
    ),
    title: 'Developer API',
    description: 'REST API with client SDKs. Programmatically create links, fetch analytics, update domains, and receive webhook notifications.',
    href: '/api-docs',
  },
  {
    icon: (
      <svg className="w-5 h-5 text-[#FF5A00]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
        <path strokeLinecap="round" strokeLinejoin="round" d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
      </svg>
    ),
    title: 'Deep Linking',
    description: 'Route users to the right destination based on device, OS, location, or time. Smart routing rules with fallback URLs.',
    href: '/features',
  },
  {
    icon: (
      <svg className="w-5 h-5 text-[#FF5A00]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
        <path strokeLinecap="round" strokeLinejoin="round" d="M7 7h10v10M7 17L17 7" />
      </svg>
    ),
    title: 'UTM Builder',
    description: 'Build and standardize UTM tracking parameters across campaigns. Pre-saved templates for team consistency.',
    href: '/features',
  },
  {
    icon: '🚀',
    title: 'Bulk Operations',
    description: 'Create, update, and manage thousands of links at once via CSV upload or API. Perfect for large campaigns and migrations.',
    href: '/features',
  },
]

export default function FeaturesPage() {
  return (
    <>
      <section className="py-24 md:py-32">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <p className="text-xs font-semibold text-orange uppercase tracking-widest mb-4">Features</p>
            <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight text-charcoal mb-4">
              Everything you need to<br className="hidden md:block" /> own your links
            </h1>
            <p className="text-base text-medium-gray max-w-lg mx-auto">
              Built for teams who take their links seriously. From branded domains to real-time analytics, Wyori has you covered.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature) => (
              <Link
                key={feature.title}
                href={feature.href}
                className="group bg-white dark:bg-white/[0.02] border border-border dark:border-white/[0.06] rounded-2xl p-7 hover:shadow-lg dark:hover:shadow-[0_8px_30px_rgb(0,0,0,0.4)] hover:-translate-y-0.5 hover:border-orange/30 transition-all duration-300"
              >
                <div className="w-12 h-12 bg-light-gray dark:bg-white/[0.06] rounded-xl flex items-center justify-center text-xl mb-5 border border-border/50 dark:border-white/[0.03]">{feature.icon}</div>
                <h3 className="text-lg font-bold text-charcoal dark:text-white mb-2 group-hover:text-orange transition-colors">{feature.title}</h3>
                <p className="text-sm text-charcoal/80 dark:text-[#A3A3A3] leading-relaxed">{feature.description}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-light-gray text-center">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-charcoal mb-4">Ready to get started?</h2>
          <p className="text-base text-medium-gray mb-10 max-w-md mx-auto">Join thousands of creators and teams who trust Wyori for their link management.</p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/signup" className="px-8 py-3.5 bg-orange hover:bg-orange-hover text-white font-semibold rounded-xl transition-all">
              Start for free
            </Link>
            <Link href="/pricing" className="px-8 py-3.5 border border-border hover:bg-white text-charcoal font-medium rounded-xl transition-all">
              View pricing
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
