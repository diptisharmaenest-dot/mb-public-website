'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'
import { RADIUS_PANEL, Section, SectionHeader, compactAccentLine } from '@/components'
import { amarJyoti } from '@/assets/images'
import { EASE } from '@/shared/lib/motion'

const FOUNDER = {
  name: 'Amar Jyoti Chawla',
  role: 'Founder',
  focus: 'Operations & quality',
  bio: 'Amar Jyoti started Mother Bhojan to give the best home kitchens in every neighbourhood a name. She leads our kitchen audits and hygiene standards, so every home kitchen on Mother Bhojan is one you can trust.',
  image: amarJyoti,
  alt: 'Amar Jyoti Chawla, Founder of Mother Bhojan',
} as const

/** About: the founder — same panel width and column split as the Community Manager section. */
const FoundersPortraits = () => (
  <Section id="founder" aria-labelledby="founder-heading">
    <div
      className={`relative overflow-hidden ${RADIUS_PANEL} border border-[#E6DDD0] bg-white px-5 py-8 shadow-[0_12px_32px_-18px_rgba(42,31,24,0.25)] sm:px-10 sm:py-12 lg:px-14 lg:py-14`}
    >
      <div className="relative grid grid-cols-1 items-center gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-14">
        {/* Portrait */}
        <motion.figure
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, ease: EASE }}
          className="relative w-full"
        >
          <div className="relative aspect-[4/3] overflow-hidden rounded-[20px] bg-stone-100 shadow-[0_24px_50px_-28px_rgba(42,31,24,0.55)] ring-1 ring-ink/5">
            <Image
              src={FOUNDER.image}
              alt={FOUNDER.alt}
              fill
              sizes="(min-width: 1024px) 520px, 100vw"
              className="object-cover object-[center_30%]"
              priority
            />
          </div>
        </motion.figure>

        {/* Profile */}
        <div className="min-w-0">
          <SectionHeader
            id="founder-heading"
            align="left"
            eyebrow="Meet the founder"
            gradient="ink"
            marginBottom="mb-5"
            classNames={{ eyebrow: 'text-verified-text' }}
            lines={[compactAccentLine({ text: `${FOUNDER.name},`, accent: `${FOUNDER.role}.` })]}
          />

          <p className="max-w-[520px] text-[15px] leading-relaxed text-ink/70 sm:text-[16px]">
            {FOUNDER.bio}
          </p>

          <dl className="mt-7 flex flex-wrap gap-x-10 gap-y-4 border-t border-[#E6DDD0] pt-5">
            <div>
              <dt className="text-[11px] font-semibold uppercase tracking-[0.16em] text-ink/45">Role</dt>
              <dd className="mt-1 text-[15px] font-bold text-ink">{FOUNDER.role}, Mother Bhojan</dd>
            </div>
            <div>
              <dt className="text-[11px] font-semibold uppercase tracking-[0.16em] text-ink/45">Leads</dt>
              <dd className="mt-1 text-[15px] font-bold text-ink">{FOUNDER.focus}</dd>
            </div>
          </dl>
        </div>
      </div>
    </div>
  </Section>
)

export default FoundersPortraits
