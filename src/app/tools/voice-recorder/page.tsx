import VoiceRecorderClient from './client'
import ToolContent from '@/components/ToolContent'
import { toolMeta } from '@/lib/toolMeta'
import { TOOL_CONTENT } from '@/lib/toolContent'
import { AUDIO_TOOLS } from '@/lib/toolsCatalog'

const c = TOOL_CONTENT['voice-recorder']

export const metadata = toolMeta({ title: c.title, description: c.description, path: c.path })

export default function VoiceRecorderPage() {
  return (
    <>
      <VoiceRecorderClient />
      <ToolContent c={c} related={AUDIO_TOOLS} />
    </>
  )
}
