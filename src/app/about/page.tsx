import { createPageMetadata, ROUTES } from '@/shared/seo'
import {
  AboutHero,
  FoundersPortraits,
  CommunityManager,
  WomenWhoCook,
  WhatWeBelieve,
  CompanyClosing,
  EndCta,
} from './sections'

export const metadata = createPageMetadata({
  title: 'About',
  description:
    'Why we started Mother Bhojan: home food deserved a name. A verified home-food marketplace for home chefs and families, a brand of Womro Solutions Private Limited.',
  path: ROUTES.about,
})

export default function AboutPage() {
  return (
    <>
      <AboutHero />
      <FoundersPortraits />
      <CommunityManager />
      <WhatWeBelieve />
      <WomenWhoCook />
      <CompanyClosing />
      <EndCta />
    </>
  )
}
