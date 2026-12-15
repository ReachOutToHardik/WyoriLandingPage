import { notFound } from 'next/navigation'
import LocalizedToolPage from '@/components/LocalizedToolPage'
import { localToolMetadata, toolBySlug } from '@/lib/i18n'
import { LOCAL_TOOLS } from '@/lib/i18n/routes'

export const dynamicParams = false

export function generateStaticParams() {
  return LOCAL_TOOLS.map((t) => ({ tool: t.slugs['es'] }))
}

export async function generateMetadata({ params }: { params: Promise<{ tool: string }> }) {
  const { tool } = await params
  const t = toolBySlug('es', tool)
  return t ? localToolMetadata('es', t.id) : {}
}

export default async function Page({ params }: { params: Promise<{ tool: string }> }) {
  const { tool } = await params
  const t = toolBySlug('es', tool)
  if (!t) notFound()
  return <LocalizedToolPage lang="es" toolId={t.id} />
}
