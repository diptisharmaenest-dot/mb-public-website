'use client'

import {
  compactAccentLine,
  RADIUS_CARD,
  RADIUS_PANEL,
  Section,
  SectionHeader,
} from '@/components'
import StorePreview from './StorePreview'
import ClassicPreview from './ClassicPreview'

const SAMPLE_KITCHEN_NAME = "Kiran's Kitchen"

/**
 * "Your kitchen, your name on the door" — heading plus a sample store preview.
 * (The kitchen-name box, "See your store" button and "Like it? Open your
 * kitchen" link were removed.) `exampleStoreHref` is still accepted from
 * callers but no longer used.
 */
const YourNameOnTheDoor = ({
  design = 'classic',
}: {
  exampleStoreHref?: string
  /** 'classic' = main Home (profile-left card); 'v2' = Home v2 (new store design). */
  design?: 'classic' | 'v2'
}) => {
  const displayName = SAMPLE_KITCHEN_NAME

  return (
    <Section
      id="your-name-on-the-door"
      aria-labelledby="your-name-on-the-door-heading"
      flushTop
    >
      <div
        className={`${RADIUS_PANEL} bg-mb-ink-panel px-6 py-10 text-white sm:px-10 sm:py-12 lg:px-12 lg:py-14 xl:px-14 xl:py-16`}
      >
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-12 xl:gap-14">
          <div className="min-w-0 lg:pr-2">
            <SectionHeader
              eyebrow="For home chefs"
              id="your-name-on-the-door-heading"
              align="left"
              gradient="whiteSoft"
              marginBottom="mb-0"
              animated={false}
              classNames={{
                eyebrow: 'text-verified',
                description: ' !text-white/70',
              }}
              description="Every cook on Mother Bhojan gets their own branded online store — your name, your menu, your prices. One link, shared with pride."
              lines={[
                { text: 'Your kitchen' },
                compactAccentLine({
                  text: 'Your name',
                  accent: 'on the door',
                }),
              ]}
            />
          </div>

          <div className="relative mx-auto w-full max-w-[520px] lg:mx-0 lg:ml-auto lg:max-w-[560px]">
          <span className="absolute -top-3 right-4 z-10 rounded-full bg-yellow px-3 py-1 font-jakarta text-[11px] font-bold uppercase tracking-[0.12em] text-ink shadow-md">
            Sample store
          </span>
          <div
            className={`mx-auto w-full max-w-[520px] overflow-hidden bg-white shadow-device-frame lg:mx-0 lg:ml-auto lg:max-w-[560px] border-1 border-partner ${RADIUS_CARD}`}
          >
            {design === 'v2' ? <StorePreview kitchenName={displayName} /> : <ClassicPreview kitchenName={displayName} />}
          </div>
          </div>
        </div>
      </div>
    </Section>
  )
}

export default YourNameOnTheDoor
