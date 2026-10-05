import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Blog — Link Management Tips, Updates & Guides',
  description: 'Learn about link management, URL shortening best practices, marketing strategies, and Wyori product updates. Tips for creators, marketers, and teams.',
  alternates: { canonical: 'https://www.wyori.app/blog' },
  keywords: [
    'link management blog', 'url shortener tips', 'short link best practices',
    'link marketing strategy', 'qr code tips', 'link analytics guide',
  ],
}

const posts = [
  {
    slug: 'why-branded-links-get-more-clicks',
    title: 'Why Branded Links Get 34% More Clicks',
    excerpt: 'Studies show branded short links dramatically outperform generic ones. Here\'s the data and how to set up your own branded links in under 5 minutes.',
    category: 'Strategy',
    date: '2025-01-15',
    readTime: '5 min read',
  },
  {
    slug: 'complete-guide-qr-codes-2025',
    title: 'The Complete Guide to QR Codes in 2025',
    excerpt: 'Everything you need to know about QR codes — from creating dynamic codes to tracking scans and optimizing placement for maximum engagement.',
    category: 'Guide',
    date: '2025-01-10',
    readTime: '8 min read',
  },
  {
    slug: 'link-in-bio-strategy-instagram',
    title: 'Link in Bio Strategy: Beyond the Basics',
    excerpt: 'Your bio link is prime real estate. Learn how top creators optimize their link-in-bio pages to drive traffic, sales, and engagement.',
    category: 'Strategy',
    date: '2025-01-05',
    readTime: '6 min read',
  },
  {
    slug: 'utm-parameters-explained',
    title: 'UTM Parameters Explained: Track Every Campaign',
    excerpt: 'A beginner-friendly guide to UTM parameters. Learn how to tag your links properly and measure marketing ROI across channels.',
    category: 'Guide',
    date: '2024-12-28',
    readTime: '7 min read',
  },
  {
    slug: 'url-shortener-comparison-2025',
    title: 'Best URL Shorteners Compared (2025)',
    excerpt: 'We compared Bitly, TinyURL, Rebrandly, Short.io, and Wyori across pricing, features, speed, and analytics. Here\'s what we found.',
    category: 'Comparison',
    date: '2024-12-20',
    readTime: '10 min read',
  },
  {
    slug: 'short-links-email-marketing',
    title: 'Short Links in Email Marketing: Best Practices',
    excerpt: 'Should you use short links in emails? When yes and when no. Plus tips for tracking email click-through rates accurately.',
    category: 'Strategy',
    date: '2024-12-15',
    readTime: '5 min read',
  },
  {
    slug: 'custom-domain-seo-benefits',
    title: 'Custom Domains for Short Links: SEO Benefits',
    excerpt: 'Using your own domain for short links builds brand trust and provides SEO benefits. Here\'s how to set it up properly.',
    category: 'SEO',
    date: '2024-12-10',
    readTime: '6 min read',
  },
  {
    slug: 'link-analytics-beginners-guide',
    title: 'Link Analytics: A Beginner\'s Guide',
    excerpt: 'What metrics matter, how to read your dashboard, and how to make data-driven decisions based on link performance data.',
    category: 'Guide',
    date: '2024-12-05',
    readTime: '7 min read',
  },
  {
    slug: 'api-integration-guide',
    title: 'How to Integrate the Wyori API in 10 Minutes',
    excerpt: 'Step-by-step tutorial for integrating Wyori\'s link shortening API into your app. Code examples in TypeScript, Python, and Go.',
    category: 'Developer',
    date: '2024-11-30',
    readTime: '8 min read',
  },
]

export default function BlogPage() {
  return (
    <section className="py-24 md:py-32">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <p className="text-xs font-semibold text-orange uppercase tracking-widest mb-4">Blog</p>
          <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight text-charcoal mb-4">Insights & guides</h1>
          <p className="text-base text-medium-gray max-w-lg mx-auto">Tips on link management, marketing strategy, and product updates from the Wyori team.</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {posts.map((post) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="group border border-border rounded-2xl p-6 hover:shadow-lg hover:-translate-y-0.5 transition-all"
            >
              <div className="flex items-center gap-3 mb-4">
                <span className="text-[11px] font-semibold text-orange bg-orange-light px-2.5 py-1 rounded-full">{post.category}</span>
                <span className="text-[11px] text-medium-gray">{post.readTime}</span>
              </div>
              <h2 className="text-lg font-bold text-charcoal mb-2 group-hover:text-orange transition-colors leading-tight">{post.title}</h2>
              <p className="text-sm text-medium-gray leading-relaxed mb-4">{post.excerpt}</p>
              <div className="text-xs text-medium-gray">{new Date(post.date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
