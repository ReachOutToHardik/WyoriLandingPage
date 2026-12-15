import { ogFor } from '@/lib/toolMeta'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'Wyori Privacy Policy. Learn how we collect, use, and protect your data. GDPR compliant. We track clicks, not people.',
  alternates: { canonical: 'https://www.wyori.app/privacy' },
  ...ogFor("/privacy", "Privacy Policy", "Wyori Privacy Policy. Learn how we collect, use, and protect your data. GDPR compliant. We track clicks, not people."),
}

export default function PrivacyPage() {
  return (
    <section className="py-24 md:py-32">
      <div className="max-w-3xl mx-auto px-6">
        <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight text-charcoal mb-4">Privacy Policy</h1>
        <p className="text-sm text-medium-gray mb-10">Last updated: January 1, 2025</p>

        <div className="space-y-8 text-sm text-medium-gray leading-relaxed">
          <div>
            <h2 className="text-lg font-bold text-charcoal mb-3">Overview</h2>
            <p>Wyori ("we", "us", "our") respects your privacy and is committed to protecting your personal data. This privacy policy explains how we collect, use, store, and share your information when you use our link management platform at wyori.app.</p>
          </div>

          <div>
            <h2 className="text-lg font-bold text-charcoal mb-3">Information We Collect</h2>
            <p className="mb-3">We collect information in the following ways:</p>
            <p className="mb-2"><strong className="text-charcoal">Account information:</strong> When you create an account, we collect your name, email address, and password.</p>
            <p className="mb-2"><strong className="text-charcoal">Usage data:</strong> We collect information about how you use our service, including links created, settings configured, and features accessed.</p>
            <p className="mb-2"><strong className="text-charcoal">Click analytics:</strong> When someone clicks a Wyori short link, we collect the IP address (anonymized), approximate geographic location, device type, browser, operating system, and referring URL. We do not use cookies or browser fingerprinting for click tracking.</p>
            <p><strong className="text-charcoal">Payment information:</strong> Payment processing is handled by our third-party payment processor. We do not store credit card numbers on our servers.</p>
          </div>

          <div>
            <h2 className="text-lg font-bold text-charcoal mb-3">How We Use Your Information</h2>
            <p>We use collected information to:</p>
            <ul className="list-disc ml-5 mt-2 space-y-1">
              <li>Provide, maintain, and improve our services</li>
              <li>Process transactions and send related information</li>
              <li>Send technical notices, updates, and support messages</li>
              <li>Respond to your comments, questions, and requests</li>
              <li>Monitor and analyze trends, usage, and activities</li>
              <li>Detect, investigate, and prevent security incidents</li>
            </ul>
          </div>

          <div>
            <h2 className="text-lg font-bold text-charcoal mb-3">Data Retention</h2>
            <p>Account data is retained for as long as your account is active. Click analytics data is retained according to your plan's retention period (7 days to forever). You can export your data at any time via CSV or API. Upon account deletion, all personal data is removed within 30 days.</p>
          </div>

          <div>
            <h2 className="text-lg font-bold text-charcoal mb-3">Data Sharing</h2>
            <p>We do not sell your personal data. We may share information with third-party service providers who assist us in operating our platform (hosting, payment processing, email delivery). All third parties are bound by data processing agreements.</p>
          </div>

          <div>
            <h2 className="text-lg font-bold text-charcoal mb-3">Your Rights (GDPR)</h2>
            <p>If you are in the EU/EEA, you have the right to access, correct, delete, or port your personal data. You may also object to processing or request restriction. Contact privacy@wyori.app to exercise these rights.</p>
          </div>

          <div>
            <h2 className="text-lg font-bold text-charcoal mb-3">Security</h2>
            <p>We implement appropriate technical and organizational measures to protect your data, including encryption in transit (TLS) and at rest, access controls, and regular security audits.</p>
          </div>

          <div>
            <h2 className="text-lg font-bold text-charcoal mb-3">Contact</h2>
            <p>For questions about this privacy policy, contact us at privacy@wyori.app.</p>
          </div>
        </div>
      </div>
    </section>
  )
}
