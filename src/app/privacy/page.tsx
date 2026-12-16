import { ogFor } from '@/lib/toolMeta'
import type { Metadata } from 'next'
import Link from 'next/link'

const TITLE = 'Privacy Policy: Your Files Stay on Your Device'
const DESC = 'Wyori tools run in your browser, so your files are never uploaded. No accounts, no ads, no cookies. Here is exactly what little data the site handles.'

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  alternates: { canonical: 'https://www.wyori.app/privacy' },
  ...ogFor('/privacy', TITLE, DESC),
}

const UPDATED = 'December 16, 2026'

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section>
      <h2 className="text-lg font-bold text-charcoal dark:text-white mb-3">{title}</h2>
      <div className="space-y-3">{children}</div>
    </section>
  )
}

export default function PrivacyPage() {
  return (
    <article className="py-20 md:py-28">
      <div className="max-w-3xl mx-auto px-6">
        <p className="font-mono text-xs font-bold text-[#FF5A00] uppercase tracking-widest mb-3">Privacy</p>
        <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight text-charcoal dark:text-white mb-3">Privacy Policy</h1>
        <p className="text-sm text-medium-gray mb-10">Last updated: {UPDATED}</p>

        <div className="rounded-2xl border border-[#FF5A00]/30 bg-[#FF5A00]/5 p-6 mb-12">
          <h2 className="text-base font-bold text-charcoal dark:text-white mb-3">The short version</h2>
          <ul className="space-y-2 text-sm text-charcoal/80 dark:text-neutral-300">
            <li>✓ <strong>Your files never leave your device.</strong> Every tool runs inside your browser.</li>
            <li>✓ <strong>No accounts.</strong> We don&apos;t ask for your name, email or password to use any tool.</li>
            <li>✓ <strong>No ads and no cookies.</strong> Nothing follows you around the web.</li>
            <li>✓ <strong>We don&apos;t sell data.</strong> We have none of yours to sell.</li>
          </ul>
        </div>

        <div className="space-y-10 text-sm text-medium-gray leading-relaxed">
          <Section title="1. Your files">
            <p>
              When you use a Wyori tool (audio, PDF, image or calculator), the work happens on your own phone or computer. Your browser
              downloads the tool, and the tool reads your file locally. The finished result goes straight to your downloads.
            </p>
            <p>
              Your files, recordings and the numbers you type into calculators are <strong className="text-charcoal dark:text-white">never sent to our servers</strong>,
              so we cannot see, store or share them. Closing the tab clears them from memory.
            </p>
            <p>
              You can check this yourself: open your browser&apos;s developer tools, go to the Network tab and use a tool. Your file is never sent anywhere.
            </p>
          </Section>

          <Section title="2. Visit statistics">
            <p>
              To learn which tools people use and whether pages load quickly, we use <strong className="text-charcoal dark:text-white">Vercel Web Analytics</strong> and{' '}
              <strong className="text-charcoal dark:text-white">Vercel Speed Insights</strong>. They record things like the page visited, the site you came from,
              your country, browser, operating system and device type, and how fast the page loaded.
            </p>
            <p>
              They don&apos;t use cookies and don&apos;t store your IP address. We only ever see totals, such as &ldquo;300 visits to the Audio Cutter today&rdquo;,
              never a profile of you.
            </p>
          </Section>

          <Section title="3. Hosting">
            <p>
              The site is hosted by <strong className="text-charcoal dark:text-white">Vercel</strong>. Like any web host, Vercel receives your IP address and browser details when it sends
              you a page, and may keep them briefly in server logs to keep the service running and secure. These logs never contain your files.
            </p>
          </Section>

          <Section title="4. Settings saved in your browser">
            <p>
              If you switch between light and dark mode, that choice is saved in your browser&apos;s local storage so the site remembers it next time.
              It stays on your device and is never sent to us. You can clear it at any time in your browser settings.
            </p>
          </Section>

          <Section title="5. Exchange rates">
            <p>
              The <Link href="/tools/currency-converter" className="text-[#FF5A00] font-semibold hover:underline">Currency Converter</Link> fetches current
              exchange rates from open.er-api.com. That service sees an ordinary request from your browser, but not the amounts you convert:
              the maths happens on your device.
            </p>
          </Section>

          <Section title="6. Cookies and ads">
            <p>
              Wyori doesn&apos;t set cookies and doesn&apos;t show ads. There are no advertising or social-media trackers on the site.
            </p>
          </Section>

          <Section title="7. If you contact us">
            <p>
              If you send us a message, we use your name, email address and message only to reply to you. We don&apos;t add you to a mailing list
              or share your details.
            </p>
          </Section>

          <Section title="8. Children">
            <p>
              Wyori collects no personal information from anyone using the tools, including children.
            </p>
          </Section>

          <Section title="9. Your rights">
            <p>
              Because we don&apos;t store your files or keep accounts, there is normally nothing about you for us to show, correct or delete.
              If you have contacted us and want that message deleted, ask us and we will delete it.
            </p>
          </Section>

          <Section title="10. Changes to this policy">
            <p>
              If how Wyori handles data changes, we will update this page and the date at the top before the change takes effect.
            </p>
          </Section>

          <Section title="11. Contact">
            <p>
              Questions about privacy? Reach us through the <Link href="/contact" className="text-[#FF5A00] font-semibold hover:underline">contact page</Link>.
            </p>
          </Section>
        </div>
      </div>
    </article>
  )
}
