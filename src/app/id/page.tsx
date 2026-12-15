import LocalizedHub from '@/components/LocalizedHub'
import { hubMetadata } from '@/lib/i18n'

export const metadata = hubMetadata('id')

export default function Page() {
  return <LocalizedHub lang="id" />
}
