import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  // Link-shortener product page: kept reachable, but out of the index while Wyori focuses on tools
  robots: { index: false, follow: true },
  title: 'Bio Pages — Link in Bio Builder for Creators',
  description: 'Create beautiful link-in-bio pages for Instagram, TikTok, Twitter, and YouTube. Custom themes, click analytics, unlimited links. Free bio page builder.',
  alternates: { canonical: 'https://www.wyori.app/bio-pages' },
  keywords: [
    'link in bio', 'bio page builder', 'linktree alternative', 'free link in bio',
    'instagram bio link', 'tiktok bio link', 'link in bio tool',
    'bio page maker', 'social media bio link', 'link in bio page',
    'custom bio page', 'bio link creator', 'link in bio free',
  ],
}

export default function BioPagesPage() {
  return (
    <>
      <section className="py-24 md:py-32">
        <div className="max-w-7xl mx-auto px-6">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <p className="text-xs font-semibold text-orange uppercase tracking-widest mb-4">Bio Pages</p>
            <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight text-charcoal mb-5">
              One link for<br />everything you do
            </h1>
            <p className="text-lg text-medium-gray leading-relaxed">
              Create a beautiful link-in-bio page that houses all your important links. Share one URL across all your social profiles. Track every click.
            </p>
          </div>

          {/* Preview mockup */}
          <div className="max-w-sm mx-auto mb-20">
            <div className="bg-white border border-border rounded-3xl p-6 shadow-[0_24px_48px_rgba(0,0,0,0.06)]">
              <div className="text-center mb-6">
                <div className="w-16 h-16 rounded-full bg-light-gray mx-auto mb-3"></div>
                <h3 className="text-base font-bold text-charcoal">@yourname</h3>
                <p className="text-xs text-medium-gray">Creator, designer, builder</p>
              </div>
              <div className="space-y-3">
                {['My latest blog post', 'Book a consultation', 'Shop my store', 'Watch my course'].map((link) => (
                  <div key={link} className="bg-light-gray rounded-xl px-5 py-3.5 text-sm font-medium text-charcoal text-center hover:bg-border transition-colors cursor-pointer">
                    {link}
                  </div>
                ))}
              </div>
              <p className="text-[10px] text-medium-gray text-center mt-5">wyori.app/yourname</p>
            </div>
          </div>

          {/* Features */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-20">
            {[
              { title: 'Custom themes', desc: 'Choose from pre-built themes or customize colors, fonts, and layout to match your brand.' },
              { title: 'Click analytics', desc: 'See which links get the most clicks. Understand your audience with geo and device data.' },
              { title: 'Unlimited links', desc: 'Add as many links as you need. Reorder, hide, or schedule them with ease.' },
              { title: 'Social icons', desc: 'Add your social media profiles with recognizable icons at the top or bottom of your page.' },
              { title: 'Custom URL', desc: 'Get a clean URL like wyori.app/yourname or use your own custom domain.' },
              { title: 'SEO friendly', desc: 'Custom meta tags, OG images, and proper indexing so your bio page ranks in search.' },
            ].map((f) => (
              <div key={f.title} className="bg-light-gray rounded-2xl p-7">
                <h3 className="text-base font-bold text-charcoal mb-2">{f.title}</h3>
                <p className="text-sm text-medium-gray leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>

          {/* Comparison */}
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-2xl md:text-3xl font-extrabold tracking-tight text-charcoal mb-4">Why Wyori over Linktree?</h2>
            <p className="text-base text-medium-gray mb-10">Wyori bio pages come bundled with your link management — no extra subscription needed.</p>
            <div className="grid sm:grid-cols-2 gap-4 text-left">
              {[
                'Included in all plans (even free)',
                'Full click analytics per link',
                'Custom domain support',
                'Integrated with your short links',
                'No Wyori branding on paid plans',
                'SEO optimized pages',
              ].map((item) => (
                <div key={item} className="flex items-center gap-3 border border-border rounded-xl px-5 py-4">
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="#FF5A00"><path d="M6.5 11.5L3 8l1-1 2.5 2.5L11 5l1 1-5.5 5.5z" /></svg>
                  <span className="text-sm font-medium text-charcoal">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-light-gray text-center">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-2xl md:text-4xl font-extrabold tracking-tight text-charcoal mb-4">Build your bio page in minutes</h2>
          <p className="text-base text-medium-gray mb-8">Free plan includes 1 bio page. No coding required.</p>
          <Link href="/signup" className="inline-block px-8 py-3.5 bg-orange hover:bg-orange-hover text-white font-semibold rounded-xl transition-all">
            Get started free
          </Link>
        </div>
      </section>
    </>
  )
}
