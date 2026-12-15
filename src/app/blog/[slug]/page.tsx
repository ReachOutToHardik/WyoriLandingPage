import React from 'react'
import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { POSTS, BLOG_SLUGS, extractFaqs } from '@/lib/blogPosts'
import GuideArt from '@/components/GuideArt'

const SITE = 'https://www.wyori.app'

export const dynamicParams = false

export function generateStaticParams() {
  return BLOG_SLUGS.map((slug) => ({ slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const post = POSTS[slug]
  if (!post) return {}
  const url = `${SITE}/blog/${slug}`
  return {
    // long guide titles skip the " | Wyori" suffix so search results do not cut them off
    title: post.title.length > 52 ? { absolute: post.title } : post.title,
    description: post.description,
    alternates: { canonical: url },
    openGraph: {
      title: post.title,
      description: post.description,
      url,
      type: 'article',
      publishedTime: post.date,
      modifiedTime: post.updated ?? post.date,
      siteName: 'Wyori',
      images: [{ url: `/og?p=/blog/${slug}`, width: 1200, height: 630 }],
    },
    twitter: { card: 'summary_large_image', title: post.title, description: post.description, images: [`/og?p=/blog/${slug}`] },
  }
}

/** Renders **bold** and [text](/path) inside a line of text. */
function Inline({ text }: { text: string }) {
  const parts = text.split(/(\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\))/g)
  return (
    <>
      {parts.map((p, i) => {
        const bold = p.match(/^\*\*([^*]+)\*\*$/)
        if (bold) return <strong key={i} className="font-semibold text-charcoal dark:text-white">{bold[1]}</strong>
        const link = p.match(/^\[([^\]]+)\]\(([^)]+)\)$/)
        if (link) {
          const internal = link[2].startsWith('/')
          return internal ? (
            <Link key={i} href={link[2]} className="text-[#FF5A00] font-semibold hover:underline">{link[1]}</Link>
          ) : (
            <a key={i} href={link[2]} rel="noopener" className="text-[#FF5A00] font-semibold hover:underline">{link[1]}</a>
          )
        }
        return <React.Fragment key={i}>{p}</React.Fragment>
      })}
    </>
  )
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const post = POSTS[slug]
  if (!post) notFound()

  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: post.title,
    description: post.description,
    datePublished: post.date,
    dateModified: post.updated ?? post.date,
    image: `${SITE}/og?p=/blog/${slug}`,
    ...(post.answer ? { abstract: post.answer } : {}),
    author: { '@type': 'Organization', name: 'Wyori', url: SITE },
    publisher: { '@type': 'Organization', name: 'Wyori', url: SITE, logo: { '@type': 'ImageObject', url: `${SITE}/icon.png` } },
    mainEntityOfPage: `${SITE}/blog/${slug}`,
    ...(post.tool
      ? {
          about: {
            '@type': 'WebApplication',
            name: post.tool.name,
            url: `${SITE}${post.tool.href}`,
            applicationCategory: 'MultimediaApplication',
            offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
          },
        }
      : {}),
  }
  const faqs = extractFaqs(post.content)
  const faqSchema = faqs.length
    ? {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
      }
    : null
  const breadcrumb = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: SITE },
      { '@type': 'ListItem', position: 2, name: 'Guides', item: `${SITE}/blog` },
      { '@type': 'ListItem', position: 3, name: post.title, item: `${SITE}/blog/${slug}` },
    ],
  }

  return (
    <article className="py-20 md:py-28">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }} />
      {faqSchema && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />}
      <div className="max-w-3xl mx-auto px-6">
        <div className="mb-8">
          <Link href="/blog" className="text-sm text-medium-gray hover:text-charcoal dark:hover:text-white transition-colors">&larr; All guides</Link>
        </div>
        <div className="flex items-center gap-3 mb-6">
          <span className="text-[11px] font-semibold text-[#FF5A00] bg-[#FF5A00]/10 px-2.5 py-1 rounded-full">{post.category}</span>
          <span className="text-[11px] text-medium-gray">{post.readTime}</span>
          <time dateTime={post.date} className="text-[11px] text-medium-gray">
            {new Date(post.date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
          </time>
          {post.updated && post.updated !== post.date && (
            <span className="text-[11px] text-medium-gray">
              · Updated{' '}
              <time dateTime={post.updated}>
                {new Date(post.updated).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
              </time>
            </span>
          )}
        </div>
        <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight text-charcoal dark:text-white mb-8 leading-tight">{post.title}</h1>

        {post.answer && (
          <section aria-label="Quick answer" className="mb-8 p-5 rounded-2xl border-l-4 border-[#FF5A00] bg-neutral-50 dark:bg-neutral-900">
            <p className="text-[11px] font-bold uppercase tracking-wider text-[#FF5A00] mb-1.5">Quick answer</p>
            <p className="text-[15px] leading-relaxed text-charcoal dark:text-white">{post.answer}</p>
          </section>
        )}

        {post.art && (
          <figure className="mb-8">
            <GuideArt kind={post.art} />
          </figure>
        )}

        {post.tool && (
          <Link href={post.tool.href} className="mb-10 flex items-center justify-between gap-4 p-5 rounded-2xl border border-[#FF5A00]/30 bg-[#FF5A00]/5 hover:bg-[#FF5A00]/10 transition-colors">
            <span className="text-sm text-charcoal dark:text-white"><strong>Skip the reading:</strong> open the free {post.tool.name} and do it now.</span>
            <span className="shrink-0 px-4 py-2 rounded-xl bg-[#FF5A00] text-white text-xs font-bold">Open tool →</span>
          </Link>
        )}

        <div className="max-w-none">
          {post.content.split('\n\n').map((paragraph, i) => {
            if (paragraph.startsWith('## ')) {
              return <h2 key={i} className="text-xl md:text-2xl font-bold text-charcoal dark:text-white mt-10 mb-4">{paragraph.replace('## ', '')}</h2>
            }
            if (/^\*\*[^*]+\*\*$/.test(paragraph)) {
              return <h3 key={i} className="text-base font-bold text-charcoal dark:text-white mt-6 mb-2">{paragraph.replace(/\*\*/g, '')}</h3>
            }
            if (paragraph.startsWith('- ')) {
              const items = paragraph.split('\n').filter((l) => l.startsWith('- '))
              return (
                <ul key={i} className="space-y-2 mb-5 ml-5 list-disc">
                  {items.map((item, j) => (
                    <li key={j} className="text-[15px] text-medium-gray dark:text-neutral-300 leading-relaxed"><Inline text={item.slice(2)} /></li>
                  ))}
                </ul>
              )
            }
            if (/^\d+\./.test(paragraph)) {
              const items = paragraph.split('\n').filter((l) => /^\d+\./.test(l))
              return (
                <ol key={i} className="space-y-2 mb-5 ml-5 list-decimal">
                  {items.map((item, j) => (
                    <li key={j} className="text-[15px] text-medium-gray dark:text-neutral-300 leading-relaxed"><Inline text={item.replace(/^\d+\.\s*/, '')} /></li>
                  ))}
                </ol>
              )
            }
            return <p key={i} className="text-[15px] text-medium-gray dark:text-neutral-300 leading-relaxed mb-5"><Inline text={paragraph} /></p>
          })}
        </div>

        {post.tested && post.tested.length > 0 && (
          <section className="mt-10 p-6 rounded-2xl border border-border dark:border-neutral-800">
            <h2 className="text-lg font-bold text-charcoal dark:text-white mb-3">What we measured</h2>
            <ul className="space-y-2 ml-5 list-disc">
              {post.tested.map((t) => (
                <li key={t} className="text-[15px] text-medium-gray dark:text-neutral-300 leading-relaxed">{t}</li>
              ))}
            </ul>
            <p className="text-xs text-medium-gray mt-3">Tested with the Wyori tool on generated test files, December 2026.</p>
          </section>
        )}

        <div className="mt-16 p-8 bg-neutral-100 dark:bg-neutral-900 rounded-2xl text-center">
          <h2 className="text-lg font-bold text-charcoal dark:text-white mb-2">{post.tool ? `Try the ${post.tool.name}` : 'Free tools that run in your browser'}</h2>
          <p className="text-sm text-medium-gray mb-5">No signup, no watermark, and your files never leave your device.</p>
          <Link href={post.tool?.href ?? '/tools'} className="inline-block px-6 py-3 bg-[#FF5A00] hover:bg-[#E65100] text-white font-semibold rounded-xl transition-all text-sm">
            {post.tool ? `Open ${post.tool.name}` : 'Browse all tools'}
          </Link>
        </div>
      </div>
    </article>
  )
}
