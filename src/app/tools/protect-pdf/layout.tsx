import { toolMeta } from '@/lib/toolMeta'

export const metadata = toolMeta({
  title: 'Protect PDF with a Password (AES-256), Free and Private',
  description:
    'Add a password to any PDF with real AES-256 encryption. The file is encrypted in your browser and never uploaded. Free, no signup, no watermark.',
  path: '/tools/protect-pdf',
})

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
