'use client'

import Image from 'next/image'
import type { IconType } from 'react-icons'
import { motion } from 'framer-motion'
import { FiCheck } from 'react-icons/fi'
import { LuLeaf, LuPackageOpen, LuRecycle } from 'react-icons/lu'
import { HEADER_TO_BODY_GAP, RADIUS_CARD, Section, SectionHeader, compactAccentLine } from '@/components'
import { mbLogoRed } from '@/assets/images/logos'
import { EASE } from '@/shared/lib/motion'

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

const PACK_ITEMS = [
  { label: 'Food container', note: 'Biodegradable' },
  { label: 'Lid & seal', note: 'Closed tight' },
  { label: 'Carry bag', note: 'Paper' },
] as const

/**
 * Packing-slip card in the same style as the other home mock-ups (cream dotted
 * panel, white floating card) — the Mother Bhojan logo sits at the side.
 */
function PackedVisual() {
  return (
    <div className={`relative flex w-full items-center justify-center overflow-hidden ${RADIUS_CARD} bg-[#FBF3E8] px-5 py-12 sm:px-8 sm:py-14`}>
      <div
        aria-hidden
        className="absolute inset-0 bg-[radial-gradient(rgba(42,31,24,0.12)_1px,transparent_1.2px)] [background-size:18px_18px] [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_78%)]"
      />
      <div aria-hidden className="absolute -left-10 top-6 h-48 w-48 rounded-full bg-verified/20 blur-3xl" />
      <div aria-hidden className="absolute -right-10 bottom-4 h-56 w-56 rounded-full bg-customer/15 blur-3xl" />

      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.6, ease: EASE }}
        className="relative flex w-full max-w-[400px] overflow-hidden rounded-2xl bg-white shadow-[0_24px_50px_-18px_rgba(42,31,24,0.45)] ring-1 ring-ink/5"
      >
        {/* Logo on the side */}
        <div className="flex w-[60px] shrink-0 items-center justify-center border-r border-dashed border-ink/15 bg-[#FFFAF2] sm:w-[96px]">
          <Image
            src={mbLogoRed}
            alt="Mother Bhojan"
            className="h-auto w-[104px] max-w-none -rotate-90 sm:w-[132px]"
          />
        </div>

        <div className="min-w-0 flex-1 p-4 sm:p-6">
          <div className="flex items-center gap-2">
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-verified-pill text-verified-dark">
              <LuLeaf className="h-4 w-4" aria-hidden />
            </span>
            <div className="min-w-0">
              <b className="block text-[14px] font-bold leading-tight text-ink">Packed for delivery</b>
              <span className="block text-[11.5px] font-medium text-ink/50">On every order</span>
            </div>
          </div>

          <ul className="mt-4 flex flex-col divide-y divide-ink/10 border-y border-ink/10">
            {PACK_ITEMS.map((item) => (
              <li key={item.label} className="flex items-center gap-2.5 py-2.5 text-[13px]">
                <span className="flex h-4.5 w-4.5 shrink-0 items-center justify-center rounded-full bg-verified text-white" aria-hidden>
                  <FiCheck className="h-3 w-3 stroke-[3]" />
                </span>
                <span className="whitespace-nowrap font-semibold text-ink">{item.label}</span>
                <span className="ml-auto whitespace-nowrap text-[11px] font-medium text-ink/55 sm:text-[12px]">{item.note}</span>
              </li>
            ))}
          </ul>

          <span className="mt-4 inline-flex items-center gap-1.5 whitespace-nowrap rounded-full bg-verified-pill px-3 py-1 text-[11.5px] font-bold text-verified-text">
            <LuLeaf className="h-3.5 w-3.5" aria-hidden />
            Biodegradable packaging
          </span>
        </div>
      </motion.div>
    </div>
  )
}

/** Home: packaging promise — image left, three points right (one idea per section, Cookin-style). */
const BiodegradablePackaging = () => (
  <Section id="packaging" aria-labelledby="packaging-heading" className="bg-white">
    <div className="grid grid-cols-1 items-center gap-10 md:grid-cols-[1fr_1.1fr] md:gap-14">
      <PackedVisual />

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
