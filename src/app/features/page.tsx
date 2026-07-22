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
    icon: '🔗',
    title: 'Branded Short Links',
    description: 'Create memorable, branded short links that build trust and increase click-through rates. Custom slugs, bulk creation, and link-in-bio support.',
    href: '/url-shortener',
  },
  {
    icon: '🌐',
    title: 'Custom Domains',
    description: 'Use your own domain for all short links. Automatic SSL provisioning, DNS verification, wildcard support, and instant propagation worldwide.',
    href: '/custom-domains',
  },
  {
    icon: '⚡',
    title: 'Edge Redirects',
    description: 'Sub-50ms redirect speeds globally via edge network. Your visitors never wait. 99.99% uptime SLA with real-time status monitoring.',
    href: '/features',
  },
  {
    icon: '📊',
    title: 'Real-Time Analytics',
    description: 'Track clicks, geographic data, device types, referrers, and more. Export data via CSV or access it through our API. Retention from 7 days to forever.',
    href: '/link-analytics',
  },
  {
    icon: '📱',
    title: 'Dynamic QR Codes',
    description: 'Generate QR codes that link to your short URLs. Update the destination anytime without reprinting. Customizable colors, logos, and formats.',
    href: '/qr-code-generator',
  },
  {
    icon: '🎨',
    title: 'Bio Pages',
    description: 'Create beautiful link-in-bio pages for your social profiles. Custom themes, analytics, and unlimited links. No coding required.',
    href: '/bio-pages',
  },
  {
    icon: '👥',
    title: 'Team Collaboration',
    description: 'Invite teammates, assign roles (Admin, Editor, Viewer), share workspaces, and manage permissions. Built for teams from day one.',
    href: '/features',
  },
  {
    icon: '🔐',
    title: 'Link Security',
    description: 'Password-protect sensitive links, set expiration dates, limit click counts, and enable device targeting. Full control over access.',
    href: '/features',
  },
  {
    icon: '{ }',
    title: 'Developer API',
    description: 'RESTful API with TypeScript SDK, full key management, webhooks, rate limiting, and comprehensive documentation. Build integrations in minutes.',
    href: '/api-docs',
  },
  {
    icon: '🔄',
    title: 'Deep Linking',
    description: 'Route users to the right destination based on device, OS, location, or time. Smart routing rules with fallback URLs.',
    href: '/features',
  },
  {
    icon: '📈',
    title: 'UTM Builder',
    description: 'Automatically append and manage UTM parameters. Track campaign performance across all your marketing channels.',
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
