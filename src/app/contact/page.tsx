import { ogFor } from '@/lib/toolMeta'
import type { Metadata } from 'next'
import ContactForm from '@/components/ContactForm'

export const metadata: Metadata = {
  title: 'Contact Us — Get in Touch with Wyori',
  description: 'Have a question about Wyori? Contact our team for sales inquiries, enterprise pricing, technical support, or partnership opportunities.',
  alternates: { canonical: 'https://www.wyori.app/contact' },
  ...ogFor("/contact", "Contact Us — Get in Touch with Wyori", "Have a question about Wyori? Contact our team for sales inquiries, enterprise pricing, technical support, or partnership opportunities."),
}

export default function ContactPage() {
  return (
    <section className="py-12 md:py-20 bg-[#000000] min-h-[calc(100vh-80px)] flex items-center justify-center">
      <ContactForm />
    </section>
  )
}
