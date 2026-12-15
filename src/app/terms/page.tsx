import { ogFor } from '@/lib/toolMeta'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Terms of Service',
  description: 'Wyori Terms of Service. Read our terms governing the use of the Wyori link management platform.',
  alternates: { canonical: 'https://www.wyori.app/terms' },
  ...ogFor("/terms", "Terms of Service", "Wyori Terms of Service. Read our terms governing the use of the Wyori link management platform."),
}

export default function TermsPage() {
  return (
    <section className="py-24 md:py-32">
      <div className="max-w-3xl mx-auto px-6">
        <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight text-charcoal mb-4">Terms of Service</h1>
        <p className="text-sm text-medium-gray mb-10">Last updated: January 1, 2025</p>

        <div className="space-y-8 text-sm text-medium-gray leading-relaxed">
          <div>
            <h2 className="text-lg font-bold text-charcoal mb-3">1. Acceptance of Terms</h2>
            <p>By accessing or using Wyori (wyori.app), you agree to be bound by these Terms of Service. If you do not agree, do not use our services. These terms apply to all users, including visitors, registered users, and paid subscribers.</p>
          </div>

          <div>
            <h2 className="text-lg font-bold text-charcoal mb-3">2. Description of Service</h2>
            <p>Wyori provides a link management platform including URL shortening, QR code generation, bio pages, analytics, and related tools. We reserve the right to modify, suspend, or discontinue any part of the service with reasonable notice.</p>
          </div>

          <div>
            <h2 className="text-lg font-bold text-charcoal mb-3">3. Account Registration</h2>
            <p>You must provide accurate information when creating an account. You are responsible for maintaining the security of your account credentials. You must be at least 16 years old to use Wyori. One person or entity may not maintain more than one free account.</p>
          </div>

          <div>
            <h2 className="text-lg font-bold text-charcoal mb-3">4. Acceptable Use</h2>
            <p className="mb-2">You agree not to use Wyori for:</p>
            <ul className="list-disc ml-5 space-y-1">
              <li>Spam, phishing, or distributing malware</li>
              <li>Links to illegal content or content that violates third-party rights</li>
              <li>Generating links that redirect to harmful or deceptive destinations</li>
              <li>Circumventing plan limits or abusing free tier resources</li>
              <li>Automated creation of links without API authorization</li>
              <li>Any activity that violates applicable laws or regulations</li>
            </ul>
            <p className="mt-3">We reserve the right to disable links or accounts that violate these terms without notice.</p>
          </div>

          <div>
            <h2 className="text-lg font-bold text-charcoal mb-3">5. Link Permanence</h2>
            <p>Links created on Wyori do not expire based on time or plan status. However, we reserve the right to disable links that violate our acceptable use policy. If your paid plan expires, existing links continue to redirect but you cannot create new links beyond free tier limits.</p>
          </div>

          <div>
            <h2 className="text-lg font-bold text-charcoal mb-3">6. Payment & Billing</h2>
            <p>Paid plans are billed monthly or annually as selected. Prices are in Indian Rupees (INR) and are subject to change with 30 days notice. Refunds are available within 7 days of purchase if you have not exceeded free tier usage. Downgrades take effect at the end of the current billing period.</p>
          </div>

          <div>
            <h2 className="text-lg font-bold text-charcoal mb-3">7. Service Level Agreement</h2>
            <p>We target 99.99% uptime for link redirects. This SLA applies to paid plans only. Planned maintenance windows are excluded. In the event of SLA breach, affected customers may receive service credits upon request.</p>
          </div>

          <div>
            <h2 className="text-lg font-bold text-charcoal mb-3">8. Intellectual Property</h2>
            <p>Wyori and its original content, features, and functionality are owned by Wyori and are protected by international copyright, trademark, and other intellectual property laws. Your content (links, bio pages, custom settings) remains yours.</p>
          </div>

          <div>
            <h2 className="text-lg font-bold text-charcoal mb-3">9. Limitation of Liability</h2>
            <p>Wyori is provided "as is" without warranty of any kind. We shall not be liable for any indirect, incidental, special, or consequential damages resulting from your use of the service.</p>
          </div>

          <div>
            <h2 className="text-lg font-bold text-charcoal mb-3">10. Changes to Terms</h2>
            <p>We may modify these terms at any time. Material changes will be communicated via email or in-app notification at least 30 days before taking effect. Continued use after changes constitutes acceptance.</p>
          </div>

          <div>
            <h2 className="text-lg font-bold text-charcoal mb-3">11. Contact</h2>
            <p>For questions about these terms, contact us at legal@wyori.app.</p>
          </div>
        </div>
      </div>
    </section>
  )
}
