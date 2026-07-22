import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Free URL Shortener — Create Short Links Instantly',
  description: 'Shorten long URLs into branded, trackable short links for free. Custom slugs, QR codes, click analytics, and team collaboration. No signup required to try.',
  alternates: { canonical: 'https://wyori.app/url-shortener' },
  keywords: [
    'url shortener', 'link shortener', 'shorten url', 'short link generator',
    'free url shortener', 'best url shortener', 'custom short links',
    'branded url shortener', 'url shortener with analytics', 'short url maker',
    'tiny url alternative', 'bitly alternative', 'link shortener free',
    'url shortener online', 'short link creator', 'url reducer',
  ],
}

const benefits = [
  { title: 'Branded & memorable', desc: 'Replace ugly URLs with clean, branded links that people trust and remember.' },
  { title: 'Click tracking', desc: 'Know exactly who clicks your links — geo, device, referrer, and time data.' },
  { title: 'Custom slugs', desc: 'Choose your own slug like wyori.app/my-launch instead of random characters.' },
  { title: 'No expiry ever', desc: 'Links you create on Wyori live forever. We never delete or expire your links.' },
  { title: 'Bulk creation', desc: 'Create hundreds of links at once via CSV upload or our developer API.' },
  { title: 'Password protection', desc: 'Gate sensitive content behind a password. Only those with the code get through.' },
]

const useCases = [
  { title: 'Social media marketing', desc: 'Track link performance across Instagram, Twitter, LinkedIn, and TikTok bios and posts.' },
  { title: 'Email campaigns', desc: 'Shorten links in newsletters and emails. Track open rates and engagement per link.' },
  { title: 'Influencer partnerships', desc: 'Give each influencer a unique branded link. Compare performance side by side.' },
  { title: 'Product launches', desc: 'Create memorable launch links that redirect to your latest product or landing page.' },
  { title: 'Event promotion', desc: 'Short links on flyers, tickets, and ads that route to your event registration.' },
  { title: 'Internal tools', desc: 'Shorten long internal URLs, wiki pages, and dashboards for easy team sharing.' },
]

export default function URLShortenerPage() {
  return (
    <>
      <section className="py-24 md:py-32">
        <div className="max-w-7xl mx-auto px-6">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <p className="text-xs font-semibold text-orange uppercase tracking-widest mb-4">URL Shortener</p>
            <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight text-charcoal dark:text-white mb-5">
              Shorten links.<br />Track every click.
            </h1>
            <p className="text-lg text-charcoal/80 dark:text-[#A3A3A3] leading-relaxed">
              Turn long, ugly URLs into short, branded links that drive more clicks. Real-time analytics, custom domains, and team collaboration — all in one platform.
            </p>
          </div>

          {/* Demo */}
          <div className="max-w-2xl mx-auto bg-white dark:bg-white/[0.02] border border-border dark:border-white/[0.06] rounded-2xl p-6 md:p-8 shadow-[0_24px_48px_rgba(0,0,0,0.06)] dark:shadow-[0_24px_48px_rgba(0,0,0,0.4)] mb-20">
            <div className="flex items-center gap-3 bg-light-gray dark:bg-white/[0.04] border border-border/50 dark:border-white/[0.03] rounded-xl px-5 py-3.5 mb-4">
              <span className="flex-1 text-sm text-charcoal/80 dark:text-[#A3A3A3] font-mono text-left truncate">https://example.com/very-long-url-that-nobody-wants-to-click</span>
              <span className="shrink-0 bg-orange hover:bg-orange-hover text-white px-5 py-2 rounded-lg text-xs font-semibold cursor-pointer">Shorten</span>
            </div>
            <div className="flex items-center justify-between px-5 py-4 border border-border dark:border-white/[0.06] rounded-xl">
              <span className="text-sm font-semibold text-orange">wyori.app/my-link</span>
              <span className="text-xs text-charcoal/80 dark:text-[#A3A3A3]"><strong className="text-charcoal dark:text-white font-bold">0</strong> clicks</span>
            </div>
            <p className="text-xs text-charcoal/60 dark:text-[#737373] text-center mt-4 font-medium">Free to use. No signup required for your first 5 links.</p>
          </div>

          {/* Benefits */}
          <div className="mb-20">
            <h2 className="text-2xl md:text-3xl font-extrabold tracking-tight text-charcoal dark:text-white text-center mb-12">Why teams choose Wyori</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {benefits.map((b) => (
                <div key={b.title} className="bg-light-gray dark:bg-white/[0.02] border border-border/40 dark:border-white/[0.04] rounded-2xl p-7 hover:border-orange/20 hover:shadow-xs transition-all duration-300">
                  <h3 className="text-base font-bold text-charcoal dark:text-white mb-2">{b.title}</h3>
                  <p className="text-sm text-charcoal/80 dark:text-[#A3A3A3] leading-relaxed">{b.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Use Cases */}
          <div className="mb-20">
            <h2 className="text-2xl md:text-3xl font-extrabold tracking-tight text-charcoal dark:text-white text-center mb-4">Use cases</h2>
            <p className="text-base text-charcoal/80 dark:text-[#A3A3A3] text-center mb-12 max-w-lg mx-auto">Short links work everywhere. Here are the most common ways teams use Wyori.</p>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {useCases.map((uc) => (
                <div key={uc.title} className="border border-border dark:border-white/[0.06] bg-white dark:bg-transparent rounded-2xl p-7 hover:shadow-md hover:border-orange/20 transition-all duration-300">
                  <h3 className="text-base font-bold text-charcoal dark:text-white mb-2">{uc.title}</h3>
                  <p className="text-sm text-charcoal/80 dark:text-[#A3A3A3] leading-relaxed">{uc.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* How it works */}
          <div className="max-w-3xl mx-auto">
            <h2 className="text-2xl md:text-3xl font-extrabold tracking-tight text-charcoal dark:text-white text-center mb-12">How it works</h2>
            <div className="space-y-8">
              {[
                { step: '1', title: 'Paste your long URL', desc: 'Drop any URL into Wyori. We accept any valid web address.' },
                { step: '2', title: 'Customize your link', desc: 'Choose a custom slug, select your domain, and add tags for organization.' },
                { step: '3', title: 'Share and track', desc: 'Share your short link anywhere. Watch clicks roll in with real-time analytics.' },
              ].map((s) => (
                <div key={s.step} className="flex gap-5 items-start">
                  <div className="w-10 h-10 rounded-full bg-orange text-white flex items-center justify-center text-sm font-bold shrink-0">{s.step}</div>
                  <div>
                    <h3 className="text-base font-bold text-charcoal dark:text-white mb-1">{s.title}</h3>
                    <p className="text-sm text-charcoal/80 dark:text-[#A3A3A3]">{s.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-light-gray text-center">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-2xl md:text-4xl font-extrabold tracking-tight text-charcoal mb-4">Start shortening links today</h2>
          <p className="text-base text-medium-gray mb-8">Free forever. No credit card. No limits on clicks.</p>
          <Link href="/signup" className="inline-block px-8 py-3.5 bg-orange hover:bg-orange-hover text-white font-semibold rounded-xl transition-all">
            Get started free
          </Link>
        </div>
      </section>
    </>
  )
}
