import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Contact Us — Get in Touch with Wyori',
  description: 'Have a question about Wyori? Contact our team for sales inquiries, enterprise pricing, technical support, or partnership opportunities.',
  alternates: { canonical: 'https://wyori.app/contact' },
}

export default function ContactPage() {
  return (
    <section className="py-24 md:py-32">
      <div className="max-w-4xl mx-auto px-6">
        <div className="text-center mb-16">
          <p className="text-xs font-semibold text-orange uppercase tracking-widest mb-4">Contact</p>
          <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight text-charcoal mb-5">Get in touch</h1>
          <p className="text-lg text-medium-gray leading-relaxed max-w-lg mx-auto">
            Questions about Wyori? Enterprise pricing? Partnership? We'd love to hear from you.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-16">
          <div className="space-y-6">
            <div className="border border-border rounded-xl p-6">
              <h3 className="text-base font-bold text-charcoal mb-2">Sales & Enterprise</h3>
              <p className="text-sm text-medium-gray mb-3">Custom pricing, white-label, SSO, and dedicated support.</p>
              <a href="mailto:sales@wyori.app" className="text-sm font-medium text-orange">sales@wyori.app</a>
            </div>
            <div className="border border-border rounded-xl p-6">
              <h3 className="text-base font-bold text-charcoal mb-2">Technical Support</h3>
              <p className="text-sm text-medium-gray mb-3">API help, integration issues, and bug reports.</p>
              <a href="mailto:support@wyori.app" className="text-sm font-medium text-orange">support@wyori.app</a>
            </div>
            <div className="border border-border rounded-xl p-6">
              <h3 className="text-base font-bold text-charcoal mb-2">Partnerships</h3>
              <p className="text-sm text-medium-gray mb-3">Integration partnerships and affiliate programs.</p>
              <a href="mailto:partners@wyori.app" className="text-sm font-medium text-orange">partners@wyori.app</a>
            </div>
          </div>

          <div className="bg-light-gray rounded-2xl p-8">
            <h3 className="text-lg font-bold text-charcoal mb-6">Send a message</h3>
            <form className="space-y-4">
              <div>
                <label htmlFor="name" className="block text-xs font-medium text-dark-gray mb-1.5">Name</label>
                <input type="text" id="name" className="w-full px-4 py-3 rounded-lg border border-border bg-white text-sm focus:outline-none focus:border-orange transition-colors" placeholder="Your name" />
              </div>
              <div>
                <label htmlFor="email" className="block text-xs font-medium text-dark-gray mb-1.5">Email</label>
                <input type="email" id="email" className="w-full px-4 py-3 rounded-lg border border-border bg-white text-sm focus:outline-none focus:border-orange transition-colors" placeholder="you@company.com" />
              </div>
              <div>
                <label htmlFor="subject" className="block text-xs font-medium text-dark-gray mb-1.5">Subject</label>
                <select id="subject" className="w-full px-4 py-3 rounded-lg border border-border bg-white text-sm focus:outline-none focus:border-orange transition-colors text-medium-gray">
                  <option>General inquiry</option>
                  <option>Enterprise pricing</option>
                  <option>Technical support</option>
                  <option>Partnership</option>
                  <option>Bug report</option>
                </select>
              </div>
              <div>
                <label htmlFor="message" className="block text-xs font-medium text-dark-gray mb-1.5">Message</label>
                <textarea id="message" rows={5} className="w-full px-4 py-3 rounded-lg border border-border bg-white text-sm focus:outline-none focus:border-orange transition-colors resize-none" placeholder="How can we help?"></textarea>
              </div>
              <button type="submit" className="w-full py-3 bg-orange hover:bg-orange-hover text-white font-semibold rounded-lg transition-all text-sm">
                Send message
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
