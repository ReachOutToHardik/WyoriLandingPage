import { ogFor } from '@/lib/toolMeta'
import type { Metadata } from 'next'
import Link from 'next/link'
import { ALL_TOOLS, TOOL_CATEGORIES } from '@/lib/toolsCatalog'

const TITLE = 'About Wyori: Free Tools That Run in Your Browser'
const DESC = 'Wyori makes free audio, PDF, image and calculator tools that work inside your browser, so your files are never uploaded. No ads, no signup, no watermark.'

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESC,
  alternates: { canonical: 'https://www.wyori.app/about' },
  ...ogFor('/about', TITLE, DESC),
}

const PRINCIPLES = [
  {
    title: 'Your files stay with you',
    desc: 'Every tool runs on your own device. Nothing is uploaded, so there is nothing for us to store, read or lose.',
  },
  {
    title: 'Free means free',
    desc: 'No account, no ads, no daily limit, no watermark, and no “pay to download” at the last step.',
  },
  {
    title: 'Results you can trust',
    desc: 'An MP3 is a real MP3. A protected PDF uses real AES-256 encryption. A “20 KB” photo is under 20 KB.',
  },
  {
    title: 'Fast, even on a phone',
    desc: 'No upload and no queue. Heavy parts load only when a tool needs them, so pages open quickly on mobile data.',
  },
  {
    title: 'Made to be understood',
    desc: 'Clear buttons, a preview before you download, and short guides that explain what each setting does.',
  },
  {
    title: 'Honest about limits',
    desc: 'If a tool can’t do something, it says so. No fake reviews, no made-up numbers.',
  },
]

export default function AboutPage() {
  return (
    <article className="py-20 md:py-28">
      <div className="max-w-4xl mx-auto px-6">
        <header className="text-center mb-16">
          <p className="font-mono text-xs font-bold text-[#FF5A00] uppercase tracking-widest mb-4">About Wyori</p>
          <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight text-charcoal dark:text-white mb-5">
            Useful tools that keep your files private
          </h1>
          <p className="text-lg text-medium-gray leading-relaxed max-w-2xl mx-auto">
            Wyori is a free collection of {ALL_TOOLS.length} everyday tools for audio, PDFs, images and quick calculations.
            They all work inside your web browser, so your files never leave your phone or computer.
          </p>
        </header>

        <section className="grid md:grid-cols-2 gap-6 mb-16">
          <div className="rounded-2xl border border-border dark:border-neutral-800 p-8">
            <h2 className="text-lg font-bold text-charcoal dark:text-white mb-3">Why we built it</h2>
            <p className="text-sm text-medium-gray leading-relaxed">
              Simple jobs like trimming a song, merging two PDFs or shrinking a photo for a form usually mean uploading your file to a stranger&apos;s
              server, waiting in a queue, then hitting a signup wall or a watermark. Modern browsers are powerful enough to do this work themselves,
              so we built tools that do exactly that.
            </p>
          </div>
          <div className="rounded-2xl border border-border dark:border-neutral-800 p-8">
            <h2 className="text-lg font-bold text-charcoal dark:text-white mb-3">How it works</h2>
            <p className="text-sm text-medium-gray leading-relaxed">
              When you open a tool, your browser loads the small program that does the job. When you pick a file, that program works on it right
              there on your device and hands the result to your downloads. Your file never travels over the internet.
            </p>
          </div>
        </section>

        <section className="mb-16">
          <h2 className="text-2xl font-extrabold tracking-tight text-charcoal dark:text-white text-center mb-8">What we care about</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {PRINCIPLES.map((p) => (
              <div key={p.title} className="rounded-xl border border-border dark:border-neutral-800 p-6">
                <h3 className="text-base font-bold text-charcoal dark:text-white mb-2">{p.title}</h3>
                <p className="text-sm text-medium-gray leading-relaxed">{p.desc}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mb-16">
          <h2 className="text-2xl font-extrabold tracking-tight text-charcoal dark:text-white text-center mb-8">What you&apos;ll find</h2>
          <div className="grid sm:grid-cols-2 gap-4">
            {TOOL_CATEGORIES.map((c) => (
              <Link
                key={c.id}
                href={`/tools#${c.id}`}
                className="group rounded-xl border border-border dark:border-neutral-800 p-6 hover:border-[#FF5A00]/50 transition-colors"
              >
                <div className="flex items-baseline justify-between mb-2">
                  <h3 className="text-base font-bold text-charcoal dark:text-white group-hover:text-[#FF5A00]">{c.name}</h3>
                  <span className="font-mono text-xs text-medium-gray">{c.tools.length} tools</span>
                </div>
                <p className="text-sm text-medium-gray leading-relaxed">{c.tagline}</p>
              </Link>
            ))}
          </div>
          <p className="text-sm text-medium-gray text-center mt-6">
            The most-used audio tools are also available in{' '}
            <Link href="/es" className="text-[#FF5A00] font-semibold hover:underline">Español</Link>,{' '}
            <Link href="/id" className="text-[#FF5A00] font-semibold hover:underline">Bahasa Indonesia</Link> and{' '}
            <Link href="/hi" className="text-[#FF5A00] font-semibold hover:underline">हिन्दी</Link>.
          </p>
        </section>

        <section className="rounded-2xl bg-light-gray dark:bg-neutral-900 p-8 md:p-10 mb-16">
          <h2 className="text-lg font-bold text-charcoal dark:text-white mb-3">Built in India, for everyone</h2>
          <p className="text-sm text-medium-gray leading-relaxed">
            Wyori is an independent project built in India. That&apos;s why you&apos;ll find tools for things like exam photo uploads, GST and EMI
            alongside tools used everywhere, such as cutting a song or merging PDFs. We add new tools based on what people actually search for and ask for.
          </p>
        </section>

        <section className="text-center">
          <h2 className="text-2xl md:text-3xl font-extrabold tracking-tight text-charcoal dark:text-white mb-3">Try a tool</h2>
          <p className="text-medium-gray mb-8">Pick one and use it right away. Nothing to install, nothing to sign up for.</p>
          <div className="flex flex-wrap justify-center gap-3">
            <Link href="/tools" className="px-6 py-3 rounded-xl bg-[#FF5A00] hover:bg-[#E65100] text-white text-sm font-bold">See all tools</Link>
            <Link href="/contact" className="px-6 py-3 rounded-xl border border-border dark:border-neutral-800 text-sm font-semibold text-charcoal dark:text-white">Suggest a tool</Link>
          </div>
        </section>
      </div>
    </article>
  )
}
