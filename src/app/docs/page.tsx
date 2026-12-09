import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  // Link-shortener product page: kept reachable, but out of the index while Wyori focuses on tools
  robots: { index: false, follow: true },
  title: 'Documentation — Getting Started with Wyori',
  description: 'Complete documentation for Wyori. Learn how to create short links, set up custom domains, integrate the API, manage teams, and use analytics.',
  alternates: { canonical: 'https://www.wyori.app/docs' },
}

const sections = [
  {
    title: 'Getting Started',
    items: [
      { title: 'Create your account', desc: 'Sign up and set up your workspace in under 2 minutes.' },
      { title: 'Create your first link', desc: 'Shorten a URL and customize the slug and settings.' },
      { title: 'Understanding the dashboard', desc: 'Navigate the Wyori dashboard and key features.' },
    ],
  },
  {
    title: 'Links & QR Codes',
    items: [
      { title: 'Creating short links', desc: 'Create, customize, and manage your short links.' },
      { title: 'Custom slugs', desc: 'Choose memorable slugs for your links.' },
      { title: 'Link settings', desc: 'Expiry, passwords, device targeting, and more.' },
      { title: 'QR code generation', desc: 'Create dynamic QR codes with custom branding.' },
      { title: 'Bulk operations', desc: 'Create and manage links in bulk via CSV.' },
    ],
  },
  {
    title: 'Domains & Bio Pages',
    items: [
      { title: 'Custom domain setup', desc: 'Connect your own domain for branded links.' },
      { title: 'DNS configuration', desc: 'Step-by-step DNS setup guide.' },
      { title: 'SSL certificates', desc: 'Automatic SSL provisioning and renewal.' },
      { title: 'Bio page builder', desc: 'Create and customize your link-in-bio page.' },
    ],
  },
  {
    title: 'Analytics',
    items: [
      { title: 'Click analytics', desc: 'Understanding your click data and metrics.' },
      { title: 'Geographic data', desc: 'Location-based analytics and insights.' },
      { title: 'Device & referrer data', desc: 'Understand how people reach your links.' },
      { title: 'Exporting data', desc: 'CSV exports and API access for your data.' },
    ],
  },
  {
    title: 'Team & Account',
    items: [
      { title: 'Inviting team members', desc: 'Add teammates and assign roles.' },
      { title: 'Roles & permissions', desc: 'Admin, Editor, and Viewer role details.' },
      { title: 'Workspaces', desc: 'Organize links across multiple workspaces.' },
      { title: 'Billing & plans', desc: 'Manage subscriptions and payment methods.' },
    ],
  },
  {
    title: 'Developer',
    items: [
      { title: 'API overview', desc: 'RESTful API introduction and authentication.' },
      { title: 'TypeScript SDK', desc: 'Install and configure the official SDK.' },
      { title: 'Webhooks', desc: 'Set up event notifications for your app.' },
      { title: 'Rate limits', desc: 'Understanding API rate limits by plan.' },
    ],
  },
]

export default function DocsPage() {
  return (
    <section className="py-24 md:py-32">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <p className="text-xs font-semibold text-orange uppercase tracking-widest mb-4">Documentation</p>
          <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight text-charcoal mb-4">How to use Wyori</h1>
          <p className="text-base text-medium-gray max-w-lg mx-auto">Everything you need to know about creating links, managing domains, and using analytics.</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {sections.map((section) => (
            <div key={section.title}>
              <h2 className="text-base font-bold text-charcoal mb-4">{section.title}</h2>
              <div className="space-y-2">
                {section.items.map((item) => (
                  <div key={item.title} className="border border-border rounded-xl p-4 hover:border-orange/30 hover:shadow-sm transition-all cursor-pointer">
                    <h3 className="text-sm font-semibold text-charcoal mb-1">{item.title}</h3>
                    <p className="text-xs text-medium-gray">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <p className="text-sm text-medium-gray mb-4">Can't find what you're looking for?</p>
          <Link href="/contact" className="text-sm font-medium text-orange hover:text-orange-hover transition-colors">Contact support &rarr;</Link>
        </div>
      </div>
    </section>
  )
}
