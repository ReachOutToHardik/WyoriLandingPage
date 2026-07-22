import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'

const posts: Record<string, { title: string; content: string; category: string; date: string; readTime: string; description: string }> = {
  'why-branded-links-get-more-clicks': {
    title: 'Why Branded Links Get 34% More Clicks',
    description: 'Studies show branded short links dramatically outperform generic ones. Learn the data behind branded links and how to set up your own.',
    category: 'Strategy',
    date: '2025-01-15',
    readTime: '5 min read',
    content: `When someone sees a link like bit.ly/3xK9mP2, they have no idea where it leads. But when they see go.yourbrand.com/launch — that's a completely different story.

Research consistently shows that branded short links receive significantly more clicks than generic shortened URLs. The reason is simple: trust.

## The Trust Factor

People are increasingly cautious about clicking unknown links. Phishing attacks, malicious redirects, and spam have made internet users wary. A branded link immediately signals legitimacy because:

- It contains a recognizable domain name
- It suggests an established organization
- It gives context about the destination
- It looks professional and intentional

## The Data

Studies from multiple link management platforms confirm the trend:

- Branded links see 34% higher click-through rates on average
- Social media posts with branded links get 2x more engagement
- Email campaigns with branded links have 18% better open-to-click ratios

## How to Get Started

Setting up branded links with Wyori takes under 5 minutes:

1. Register a short domain (like go.yourbrand.com)
2. Add it to your Wyori dashboard
3. Point the DNS to our edge network
4. Start creating branded links immediately

Every link you create with your custom domain inherits the trust and recognition of your brand. Over time, your audience learns to associate your short domain with quality content — making them even more likely to click.

## Best Practices

- Keep your branded domain short (under 15 characters total)
- Use a subdomain of your main website for maximum trust
- Be consistent — use the same short domain everywhere
- Combine with custom slugs for extra context (go.brand.com/summer-sale)

Branded links aren't just about vanity — they're a measurable improvement to your marketing performance.`,
  },
  'complete-guide-qr-codes-2025': {
    title: 'The Complete Guide to QR Codes in 2025',
    description: 'Everything you need to know about QR codes in 2025 — creating dynamic codes, tracking scans, and optimizing placement.',
    category: 'Guide',
    date: '2025-01-10',
    readTime: '8 min read',
    content: `QR codes have evolved from a novelty to a necessity. Post-pandemic adoption has made them a standard part of the physical-to-digital bridge. Here's everything you need to know about using them effectively in 2025.

## Static vs Dynamic QR Codes

Static QR codes encode the URL directly — once printed, you can't change where they point. Dynamic QR codes point to a short URL that can be updated anytime.

Always use dynamic QR codes for:
- Printed materials (flyers, business cards, packaging)
- Anything with a lifespan longer than one day
- Content you might want to update or A/B test
- Anywhere you want scan analytics

## Tracking QR Code Performance

With Wyori's dynamic QR codes, every scan is tracked with:
- Geographic location (country, city)
- Device type (iOS, Android, model)
- Time and date
- Total vs unique scans

This data helps you understand which physical placements drive the most engagement.

## Design Best Practices

- Maintain at least 30% contrast between foreground and background
- Keep a quiet zone (white border) of at least 4 modules
- Test at the smallest size you'll print — minimum 2cm x 2cm
- Add a short CTA near the code ("Scan for menu" vs just a bare code)
- Adding a logo to the center is fine — QR codes have built-in error correction

## Where to Use QR Codes

The most effective placements in 2025:
- Product packaging (links to instructions, reviews, reorder)
- Restaurant menus (dynamic menus that update daily)
- Event materials (tickets, badges, posters)
- Business cards (vCard or portfolio link)
- Retail displays (product details, AR experiences)
- Real estate signs (virtual tours)

## Measuring ROI

Track these metrics to measure QR code ROI:
- Scan rate (scans / impressions estimate)
- Conversion rate (actions taken after scan)
- Cost per scan (material cost / total scans)
- Geographic distribution of scans

With Wyori, all scan data feeds into your link analytics dashboard alongside your other short links — one unified view of all your link performance.`,
  },
  'link-in-bio-strategy-instagram': {
    title: 'Link in Bio Strategy: Beyond the Basics',
    description: 'Learn how top creators optimize their link-in-bio pages to drive traffic, sales, and engagement beyond just listing links.',
    category: 'Strategy',
    date: '2025-01-05',
    readTime: '6 min read',
    content: `Your link in bio is the single most valuable piece of real estate in your social media presence. It's the one clickable link Instagram gives you, and it needs to work hard.

## Beyond the Link List

Most creators treat their bio page as a dump of links. The best creators treat it as a conversion funnel.

Think about your bio page visitor's journey:
1. They just watched your content
2. They're interested enough to tap your profile
3. They're curious enough to click your link
4. They land on your bio page — now what?

## Structure for Conversion

Organize your bio page with intent:

**Top section**: Your most important current CTA (new launch, sale, latest video)
**Middle section**: Evergreen links (shop, course, newsletter)
**Bottom section**: Social proof and secondary links

## Rotate Your Top Link

Your top link should change frequently:
- New YouTube video? Top link for 48 hours.
- Product launch? Top link for the launch week.
- Sale running? Top link until it ends.

The rest of your page stays stable. This trains your audience to check your bio link regularly because there's always something new.

## Track Everything

Use Wyori's bio page analytics to understand:
- Which links get the most clicks
- What time of day people visit
- Which social platform drives the most traffic
- How many unique vs returning visitors you get

## Design Tips

- Keep it clean — 5-7 links maximum visible at once
- Use clear, action-oriented link titles ("Shop the collection" not "Store")
- Match your bio page style to your brand aesthetic
- Use a custom domain for professionalism (links.yourbrand.com)

Your bio page isn't just a list of links — it's a mini landing page. Treat it like one.`,
  },
}

export function generateStaticParams() {
  return Object.keys(posts).map((slug) => ({ slug }))
}

export function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Metadata {
  return {
    title: 'Blog | Wyori',
    description: 'Read the latest from the Wyori blog.',
  }
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const post = posts[slug]

  if (!post) {
    notFound()
  }

  return (
    <article className="py-24 md:py-32">
      <div className="max-w-3xl mx-auto px-6">
        <div className="mb-8">
          <Link href="/blog" className="text-sm text-medium-gray hover:text-charcoal transition-colors">&larr; Back to blog</Link>
        </div>
        <div className="flex items-center gap-3 mb-6">
          <span className="text-[11px] font-semibold text-orange bg-orange-light px-2.5 py-1 rounded-full">{post.category}</span>
          <span className="text-[11px] text-medium-gray">{post.readTime}</span>
          <span className="text-[11px] text-medium-gray">{new Date(post.date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</span>
        </div>
        <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight text-charcoal mb-8 leading-tight">{post.title}</h1>
        <div className="prose prose-sm max-w-none">
          {post.content.split('\n\n').map((paragraph, i) => {
            if (paragraph.startsWith('## ')) {
              return <h2 key={i} className="text-xl font-bold text-charcoal mt-10 mb-4">{paragraph.replace('## ', '')}</h2>
            }
            if (paragraph.startsWith('**') && paragraph.endsWith('**')) {
              return <p key={i} className="text-sm font-bold text-charcoal mb-2">{paragraph.replace(/\*\*/g, '')}</p>
            }
            if (paragraph.startsWith('- ')) {
              const items = paragraph.split('\n').filter(l => l.startsWith('- '))
              return (
                <ul key={i} className="space-y-2 mb-4 ml-4">
                  {items.map((item, j) => (
                    <li key={j} className="text-sm text-medium-gray leading-relaxed list-disc">{item.replace('- ', '')}</li>
                  ))}
                </ul>
              )
            }
            if (paragraph.match(/^\d\./)) {
              const items = paragraph.split('\n').filter(l => l.match(/^\d/))
              return (
                <ol key={i} className="space-y-2 mb-4 ml-4">
                  {items.map((item, j) => (
                    <li key={j} className="text-sm text-medium-gray leading-relaxed list-decimal">{item.replace(/^\d+\.\s*/, '')}</li>
                  ))}
                </ol>
              )
            }
            return <p key={i} className="text-sm text-medium-gray leading-relaxed mb-4">{paragraph}</p>
          })}
        </div>

        <div className="mt-16 p-8 bg-light-gray rounded-2xl text-center">
          <h3 className="text-lg font-bold text-charcoal mb-2">Ready to try Wyori?</h3>
          <p className="text-sm text-medium-gray mb-5">Start creating branded short links, QR codes, and bio pages for free.</p>
          <Link href="/signup" className="inline-block px-6 py-3 bg-orange hover:bg-orange-hover text-white font-semibold rounded-xl transition-all text-sm">
            Get started free
          </Link>
        </div>
      </div>
    </article>
  )
}
