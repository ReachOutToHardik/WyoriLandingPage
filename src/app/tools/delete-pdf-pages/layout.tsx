import ToolContent from '@/components/ToolContent'
import { toolMeta } from '@/lib/toolMeta'
import { TOOL_CONTENT } from '@/lib/toolContent'
import { PDF_TOOLS } from '@/lib/toolsCatalog'

const c = TOOL_CONTENT['delete-pdf-pages']

export const metadata = toolMeta({ title: c.title, description: c.description, path: c.path })

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <>
      {children}
      <ToolContent c={c} related={PDF_TOOLS} />
    </>
  )
}
