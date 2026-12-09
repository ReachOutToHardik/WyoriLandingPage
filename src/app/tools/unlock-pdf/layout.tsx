import { toolMeta } from '@/lib/toolMeta'

export const metadata = toolMeta({
  title: 'Unlock PDF: Remove a PDF Password You Know, Free',
  description:
    'Remove the password from a PDF when you know it, so it opens without asking. Runs in your browser, the file is never uploaded. Free, no signup.',
  path: '/tools/unlock-pdf',
})

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
