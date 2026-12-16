'use client'

import { DISPLAY_HEADER_CLASS_PARTNERS_HERO, Section, SectionHeader, compactAccentLine } from '@/components'
import { JOIN_CONTENT_WIDTH } from './constants'

const JoinHero = () => {
  return (
    <Section flushTop className="bg-paper" innerClassName="pt-24 pb-8 md:pt-28 md:pb-10">
      <div className={`mx-auto ${JOIN_CONTENT_WIDTH} text-center`}>
        <SectionHeader
          as="h1"
          align="center"
          eyebrow="Home chef application"
          gradient="ink"
          animated={false}
          marginBottom="mb-0"
          className={DISPLAY_HEADER_CLASS_PARTNERS_HERO}
          description="Complete the short application below. A Mother Bhojan Community Manager will call you within 24 hours to arrange your kitchen verification."
          lines={[compactAccentLine({ text: "Let's get your kitchen", accent: 'verified.' })]}
        />
      </div>
    </Section>
  )
}

export default JoinHero
