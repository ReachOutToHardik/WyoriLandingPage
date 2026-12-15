import LocalizedHub from '@/components/LocalizedHub'
import { hubMetadata } from '@/lib/i18n'

export const metadata = hubMetadata('hi')

export default function Page() {
  return <LocalizedHub lang="hi" />
}
