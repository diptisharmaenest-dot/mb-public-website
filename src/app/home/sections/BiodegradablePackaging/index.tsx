'use client'

import Image from 'next/image'
import type { IconType } from 'react-icons'
import { LuLeaf, LuPackageOpen, LuRecycle } from 'react-icons/lu'
import { HEADER_TO_BODY_GAP, RADIUS_CARD, Section, SectionHeader, compactAccentLine } from '@/components'
import bagImage from '@/assets/images/how-it-works/f4-bag.jpg'

const POINTS: { icon: IconType; title: string; body: string }[] = [
  {
    icon: LuLeaf,
    title: 'Biodegradable materials',
    body: 'Every order is packed in biodegradable packaging, so your meal doesn’t leave plastic behind.',
  },
  {
    icon: LuPackageOpen,
    title: 'Sealed for the ride',
    body: 'Containers close tight and travel in a paper bag, so food arrives warm and unspilled.',
  },
  {
    icon: LuRecycle,
    title: 'Same pack, every kitchen',
    body: 'Every home chef uses the same Mother Bhojan packaging, so the standard never changes.',
  },
]

/** Home: packaging promise — image left, three points right (one idea per section, Cookin-style). */
const BiodegradablePackaging = () => (
  <Section id="packaging" aria-labelledby="packaging-heading" className="bg-white">
    <div className="grid grid-cols-1 items-center gap-10 md:grid-cols-[1fr_1.1fr] md:gap-14">
      <div className={`relative aspect-[4/3] w-full overflow-hidden ${RADIUS_CARD} border border-border-card bg-surface`}>
        <Image
          src={bagImage}
          alt="A kraft paper delivery bag with the Mother Bhojan logo"
          fill
          sizes="(min-width: 768px) 45vw, 100vw"
          className="object-cover"
        />
        <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-white/90 px-3 py-1 text-[12px] font-bold text-verified-text">
          <LuLeaf className="h-3.5 w-3.5" aria-hidden />
          Biodegradable
        </span>
      </div>

      <div className="min-w-0">
        <SectionHeader
          id="packaging-heading"
          align="left"
          eyebrow="Packaging"
          gradient="ink"
          classNames={{ eyebrow: 'text-verified-text' }}
          marginBottom={HEADER_TO_BODY_GAP}
          description="Home food should be kind to your home and to the planet."
          lines={[compactAccentLine({ text: 'Packed in', accent: 'biodegradable material.' })]}
        />
        <ul className="flex flex-col gap-5">
          {POINTS.map(({ icon: Icon, title, body }) => (
            <li key={title} className="flex items-start gap-4">
              <span className="mt-0.5 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-verified-pill text-verified-dark">
                <Icon className="h-5 w-5" aria-hidden />
              </span>
              <div>
                <h3 className="text-[16px] font-bold text-ink">{title}</h3>
                <p className="mt-0.5 text-[14.5px] leading-relaxed text-text-500">{body}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  </Section>
)

export default BiodegradablePackaging
