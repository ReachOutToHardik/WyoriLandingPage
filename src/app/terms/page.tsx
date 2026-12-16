import { ogFor } from '@/lib/toolMeta'
import type { Metadata } from 'next'
import Link from 'next/link'

const TITLE = 'Terms of Use'
const DESC = 'The simple terms for using Wyori’s free browser tools: use them for lawful purposes, only on files you have the right to use, and check important results.'

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  alternates: { canonical: 'https://www.wyori.app/terms' },
  ...ogFor('/terms', TITLE, DESC),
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

export default function TermsPage() {
  return (
    <article className="py-20 md:py-28">
      <div className="max-w-3xl mx-auto px-6">
        <p className="font-mono text-xs font-bold text-[#FF5A00] uppercase tracking-widest mb-3">Terms</p>
        <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight text-charcoal dark:text-white mb-3">Terms of Use</h1>
        <p className="text-sm text-medium-gray mb-10">Last updated: {UPDATED}</p>

        <div className="rounded-2xl border border-border dark:border-neutral-800 p-6 mb-12">
          <h2 className="text-base font-bold text-charcoal dark:text-white mb-3">In plain words</h2>
          <ul className="space-y-2 text-sm text-charcoal/80 dark:text-neutral-300">
            <li>• Wyori is free to use. No account needed.</li>
            <li>• Only use files you have the right to use, and don&apos;t use the tools to break the law.</li>
            <li>• The tools are provided as they are. Keep your original files and check important results.</li>
            <li>• Calculators give estimates, not financial, medical or legal advice.</li>
          </ul>
        </div>

        <div className="space-y-10 text-sm text-medium-gray leading-relaxed">
          <Section title="1. Using Wyori">
            <p>
              By using wyori.app (&ldquo;Wyori&rdquo;, &ldquo;we&rdquo;, &ldquo;us&rdquo;) you agree to these terms. If you don&apos;t agree, please don&apos;t use the site.
            </p>
            <p>
              Wyori offers free tools for working with audio, PDF and image files, plus everyday calculators. The tools run in your web browser,
              and your files are processed on your own device. See the <Link href="/privacy" className="text-[#FF5A00] font-semibold hover:underline">Privacy Policy</Link> for details.
            </p>
          </Section>

          <Section title="2. Free to use">
            <p>
              The tools are free. You don&apos;t need an account, and we don&apos;t add watermarks to your results. We may add, change or remove tools,
              or change how the site works, at any time.
            </p>
          </Section>

          <Section title="3. Your files and your responsibility">
            <p>You keep all rights to your files. We never receive them, so we claim no rights over them.</p>
            <p>You agree to use Wyori only:</p>
            <ul className="list-disc ml-5 space-y-1">
              <li>on files you own or have permission to use, edit or convert;</li>
              <li>for lawful purposes, without infringing anyone&apos;s copyright, privacy or other rights.</li>
            </ul>
            <p>
              For example, only use <Link href="/tools/unlock-pdf" className="text-[#FF5A00] font-semibold hover:underline">Unlock PDF</Link> on documents
              you are allowed to open, and only record people with the voice recorder when you have their consent where the law requires it.
            </p>
          </Section>

          <Section title="4. Check important results">
            <p>
              We work hard to make every tool accurate, but browsers and files vary and mistakes can happen. Before you rely on a result for something
              important, check it, and keep a copy of your original file.
            </p>
            <ul className="list-disc ml-5 space-y-1">
              <li>
                <strong className="text-charcoal dark:text-white">Calculators</strong> (EMI, SIP, FD, GST, BMI and others) give estimates from the numbers you enter
                and standard formulas. They are not financial, tax, medical or legal advice. Your bank, employer or adviser has the final figure.
              </li>
              <li>
                <strong className="text-charcoal dark:text-white">Exam and form photo presets</strong> follow commonly published requirements. Always check the latest official
                notice for the exam or form you are applying to.
              </li>
              <li>
                <strong className="text-charcoal dark:text-white">Exchange rates</strong> come from a third-party feed and may be delayed. They are not the rate your bank will give you.
              </li>
            </ul>
          </Section>

          <Section title="5. No warranty">
            <p>
              Wyori is provided &ldquo;as is&rdquo; and &ldquo;as available&rdquo;, without warranties of any kind, to the extent the law allows. We don&apos;t promise that
              the site will always be available, error-free, or suitable for a particular purpose.
            </p>
          </Section>

          <Section title="6. Limitation of liability">
            <p>
              To the extent the law allows, we are not liable for any indirect or consequential loss, or for loss of data, files, profits or opportunities,
              arising from your use of Wyori. Because the tools are free and run on your own device, please keep backups of anything you can&apos;t afford to lose.
            </p>
          </Section>

          <Section title="7. Fair use of the site">
            <p>
              Please don&apos;t try to disrupt the site, overload it with automated requests, or copy it wholesale to pass it off as your own.
            </p>
          </Section>

          <Section title="8. Links to other sites">
            <p>
              Guides and pages may link to other websites. We are not responsible for their content or how they handle your data.
            </p>
          </Section>

          <Section title="9. Changes to these terms">
            <p>
              We may update these terms. When we do, we will change the date at the top of this page. If you keep using Wyori after that, you accept the updated terms.
            </p>
          </Section>

          <Section title="10. Contact">
            <p>
              Questions about these terms? Reach us through the <Link href="/contact" className="text-[#FF5A00] font-semibold hover:underline">contact page</Link>.
            </p>
          </Section>
        </div>
      </div>
    </article>
  )
}
