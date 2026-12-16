import { createPageMetadata, ROUTES } from '@/shared/seo'
import { JoinFlow } from './sections'

export const metadata = createPageMetadata({
  title: 'Become a Kitchen Partner',
  description:
    'Apply to open your home kitchen on Mother Bhojan. Fill in one short form and our team will connect with you within 24 hours.',
  path: ROUTES.join,
})

export default function JoinPage() {
  return <JoinFlow />
}
