import { ogFor } from '@/lib/toolMeta'
import type { Metadata } from 'next'
import Link from 'next/link'
import { POSTS } from '@/lib/blogPosts'

export const metadata: Metadata = {
  title: 'Guides: Audio, PDF & Image How-Tos',
  description: 'Short, practical guides for everyday file jobs: extracting audio from video, making quiet audio louder, changing speed without the chipmunk effect, and more.',
  alternates: { canonical: 'https://www.wyori.app/blog' },
  ...ogFor("/blog", "Guides: Audio, PDF & Image How-Tos", "Short, practical guides for everyday file jobs: extracting audio from video, making quiet audio louder, changing speed without the chipmunk effect, and more."),
}

const posts = Object.entries(POSTS)
  .map(([slug, p]) => ({ slug, ...p }))
  .sort((a, b) => (a.date < b.date ? 1 : -1))

export default function BlogPage() {
  return (
    <section className="py-20 md:py-28">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-14">
          <p className="text-xs font-semibold text-[#FF5A00] uppercase tracking-widest mb-4">Guides</p>
          <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight text-charcoal dark:text-white mb-4">How-to guides</h1>
          <p className="text-base text-medium-gray max-w-lg mx-auto">Quick, practical answers for working with audio, PDFs and images, each with a free tool to do it.</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {posts.map((post) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="group border border-border dark:border-neutral-800 rounded-2xl p-6 hover:shadow-lg hover:-translate-y-0.5 transition-all bg-white dark:bg-neutral-950"
            >
              <div className="flex items-center gap-3 mb-4">
                <span className="text-[11px] font-semibold text-[#FF5A00] bg-[#FF5A00]/10 px-2.5 py-1 rounded-full">{post.category}</span>
                <span className="text-[11px] text-medium-gray">{post.readTime}</span>
              </div>
              <h2 className="text-lg font-bold text-charcoal dark:text-white mb-2 group-hover:text-[#FF5A00] transition-colors leading-tight">{post.title}</h2>
              <p className="text-sm text-medium-gray leading-relaxed mb-4">{post.description}</p>
              <time dateTime={post.date} className="text-xs text-medium-gray">
                {new Date(post.date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
              </time>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
