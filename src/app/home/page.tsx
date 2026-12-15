import { createPageMetadata, ROUTES, SITE_NAME } from '@/shared/seo'
import {
  Hero,
  HowItWorks,
  DaughtersPromise,
  WeHandleEverythingElse,
  BuildsTrustAndIndependence,
  BiodegradablePackaging,
} from './sections'

import LiveYourNameOnTheDoor from '@/app/home-shared/sections/YourNameOnTheDoor/LiveYourNameOnTheDoor'

/** Re-check the live kitchen list every 10 minutes (matches STORES_REVALIDATE_SECONDS). */
export const revalidate = 600

export const metadata = createPageMetadata({
  title: 'Home',
  absoluteTitle: `${SITE_NAME} — Verified home food, delivered warm`,
  description:
    'Real kitchens. Real cooks. Every one verified on Mother Bhojan — order ghar ka khaana in Mohali.',
  path: ROUTES.home,
})

export default function HomePage() {
  return (
    <>
      <Hero />
      {/* Hidden for now — re-add the import and uncomment to show again:
          <WhyMotherBhojanExists />  (Sunita — "The hands behind your meal")
          <KitchenAudit />           ("Sunita's kitchen passed the audit")
          <FeaturedKitchens />       ("Cooking near you this week")
          <FamiliesReview />         ("Dinner tonight, from kitchen you can trust")
          <EveryOrderChangesLives /> ("Every order has two sides") */}
      <HowItWorks />
      {/* Sample kitchen: shows home chefs what their own store looks like. */}
      <LiveYourNameOnTheDoor design="classic" />
      <BiodegradablePackaging />
      <DaughtersPromise />
      <WeHandleEverythingElse />
      <BuildsTrustAndIndependence />
    </>
  )
}
