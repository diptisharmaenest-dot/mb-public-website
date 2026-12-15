'use client'

import type { ReactNode } from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import clsx from 'clsx'
import {
  CARD_GRID_GAP,
  compactAccentLine,
  FEATURE_CARD,
  HEADER_TO_SUBROW_GAP,
  RADIUS_BTN,
  RADIUS_DEFAULT,
  Section,
  SectionHeader,
} from '@/components'
import { ROUTES } from '@/shared/seo'
import { EASE } from '@/shared/lib/motion'
import { FiCheck } from 'react-icons/fi'
import { LuHeadset, LuLandmark, LuPhone } from 'react-icons/lu'

import ImageCompareSlider from '@/shared/components/ui/ImageCompareSlider'
import { AI_PHOTO_COMPARE } from '../../data/ai-photo-compare'

const FEATURES = [
  {
    id: 'payments',
    titleLine1: 'Weekly',
    titleLine2: 'payments',
    description:
      'Earnings are paid straight into the home chef’s bank account, every week.',
  },
  {
    id: 'ai-photo',
    titleLine1: 'AI Photo',
    titleLine2: 'enhancer',
    description: 'Simple phone photos of each dish, made to look their best.',
  },
  {
    id: 'reviews',
    titleLine1: 'Customer',
    titleLine2: 'reviews',
    description: 'Kind words from families bring more orders and build the chef’s name.',
  },
  {
    id: 'support',
    titleLine1: 'Real human',
    titleLine2: 'support',
    description: 'From first call to hundredth order — our team is right beside you.',
  },
] as const

// "Delivery areas" (hidden Kitchens page) and "Refunds" (page not live) hidden for now.
const FOOTER_LINKS = [
  { label: 'Read our FAQ', href: ROUTES.faq },
] as const

const VISUAL_BG = {
  payments: 'bg-[#8DA552]/5 border border-[#8DA552]/10',
  'ai-photo': 'bg-[#8DA552]/5 border border-[#8DA552]/10',
  reviews: 'bg-[#8DA552]/5 border border-[#8DA552]/10',
  support: 'bg-[#8DA552]/5 border border-[#8DA552]/10',
} as const

function VisualStage({
  tone,
  children,
}: {
  tone: keyof typeof VISUAL_BG
  children: ReactNode
}) {
  return (
    <div
      className={clsx(
        'relative mx-auto mt-6 min-h-[274px] w-full overflow-hidden rounded-[17px] p-3 flex items-center justify-center',
        VISUAL_BG[tone],
      )}
    >
      <div className="relative h-[248px] w-full overflow-hidden rounded-[14px]">
        {children}
      </div>
    </div>
  )
}

/** Payouts are sent manually to the bank account the cook adds — no cards involved. */
function PaymentsCardVisual() {
  return (
    <VisualStage tone="payments">
      <div className="absolute inset-x-1 top-1 bottom-1 flex flex-col gap-2">
        {/* Saved bank account + weekly payout status (no amounts shown) */}
        <div className={`${FEATURE_CARD} px-3 py-2.5`}>
          <div className="flex items-center justify-between gap-2">
            <span className="flex min-w-0 items-center gap-2">
              <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-verified/10 text-verified-text">
                <LuLandmark className="h-3.5 w-3.5" aria-hidden />
              </span>
              <span className="truncate whitespace-nowrap text-[12px] font-semibold text-ink">••4521</span>
            </span>
            <span className="shrink-0 text-[10px] font-bold text-verified">Verified</span>
          </div>
          <div className="mt-1.5 flex items-center justify-between border-t border-border pt-1.5">
            <span className="text-[10.5px] text-muted">Weekly payout</span>
            <span className="inline-flex items-center gap-1 text-[10.5px] font-bold text-verified">
              <FiCheck className="h-3 w-3" strokeWidth={3.5} aria-hidden />
              Paid
            </span>
          </div>
        </div>

        {/* Bank details are added manually */}
        <div className={`${FEATURE_CARD} flex-1 px-3 py-2.5 shadow-surface-lg`}>
          <p className="m-0 mb-1.5 text-[11px] font-bold text-ink">Add bank account</p>
          <div className="flex flex-col gap-1">
            {['Account holder name', 'Account number', 'IFSC code'].map((placeholder) => (
              <div
                key={placeholder}
                className={`flex h-6.5 items-center border border-border px-2 ${RADIUS_DEFAULT}`}
              >
                <span className="text-[9.5px] text-muted">{placeholder}</span>
              </div>
            ))}
            <div
              className={`mt-0.5 flex h-7 items-center justify-center ${RADIUS_BTN} bg-[#D9534F] text-[11.5px] font-bold text-white shadow-sm`}
            >
              Save bank account
            </div>
          </div>
        </div>
      </div>
    </VisualStage>
  )
}

function AiPhotoCardVisual() {
  return (
    <VisualStage tone="ai-photo">
      <div className="absolute inset-x-1 top-2 -bottom-12 flex flex-col overflow-hidden rounded-t-[26px] border-[5px] border-b-0 border-[#3B281C] bg-white shadow-device-frame">
        {/* Phone Notch */}
        <div className="mx-auto mt-1.5 h-3.5 w-14 shrink-0 rounded-full bg-[#3B281C]" />

        {/* Phone Header */}
        <div className="flex items-center justify-between border-b border-border-subtle px-3 py-1.5 text-[11px] font-bold text-ink">
          <span className="text-[12px] font-normal text-ink/70">‹</span>
          <span>Enhance Dish Image</span>
          <span className="flex h-4 w-4 items-center justify-center rounded-full bg-[#7B9945] text-[9px] font-extrabold text-white">
            M
          </span>
        </div>

        {/* Image Compare Slider */}
        <div className="p-1.5 flex-1 flex items-center justify-center">
          <ImageCompareSlider
            beforeSrc={AI_PHOTO_COMPARE.original}
            afterSrc={AI_PHOTO_COMPARE.enhanced}
            beforeAlt={AI_PHOTO_COMPARE.originalAlt}
            afterAlt={AI_PHOTO_COMPARE.enhancedAlt}
            beforeLabel="Original"
            afterLabel="Enhanced"
            heightClassName="h-[185px]"
            imageSizes="240px"
            imageClassName="object-cover object-center rounded-xl"
          />
        </div>
      </div>
    </VisualStage>
  )
}

/** The review flow a family sees after a meal — no names or made-up ratings. */
function ReviewsCardVisual() {
  return (
    <VisualStage tone="reviews">
      <div className="absolute inset-1 flex flex-col justify-center">
        <div className={`${FEATURE_CARD} px-3.5 py-3`}>
          <p className="m-0 text-[12.5px] font-bold text-ink">How was your meal?</p>
          <p className="m-0 mt-0.5 text-[10px] text-muted">Your words help this kitchen grow</p>
          <div className="mt-2.5 flex gap-1" aria-hidden>
            {[0, 1, 2, 3, 4].map((i) => (
              <motion.span
                key={i}
                initial={{ opacity: 0.25, scale: 0.7 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, amount: 0.6 }}
                transition={{ delay: 0.3 + i * 0.12, type: 'spring', stiffness: 420, damping: 14 }}
                className="text-[22px] leading-none text-partner"
              >
                ★
              </motion.span>
            ))}
          </div>
          <div className="mt-2.5 flex flex-wrap gap-1">
            {['Tasted like home', 'Fresh', 'Warm', 'On time'].map((tag, i) => (
              <span
                key={tag}
                className={clsx(
                  'rounded-full px-2 py-[3px] text-[9.5px] font-semibold',
                  i < 2 ? 'bg-verified text-white' : 'bg-verified-pill text-verified-text',
                )}
              >
                {tag}
              </span>
            ))}
          </div>
          <div className={`mt-2.5 flex h-8 items-center border border-border px-2 ${RADIUS_DEFAULT}`}>
            <span className="text-[9.5px] text-muted">Tell the chef what you loved…</span>
          </div>
          <div
            className={`mt-2 flex h-7 items-center justify-center ${RADIUS_BTN} bg-[#7B9945] text-[11px] font-bold text-white`}
          >
            Send review
          </div>
        </div>
      </div>
    </VisualStage>
  )
}

/** Support chat — real people, shown without photos of people. */
function SupportCardVisual() {
  return (
    <VisualStage tone="support">
      <div className="absolute inset-1 flex flex-col justify-center">
        <div className={`${FEATURE_CARD} overflow-hidden`}>
          <div className="flex items-center gap-2 border-b border-border px-3 py-2.5">
            <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-verified text-white">
              <LuHeadset className="h-4 w-4" aria-hidden />
            </span>
            <div className="min-w-0">
              <p className="m-0 text-[11.5px] font-bold text-ink">Mother Bhojan support</p>
              <p className="m-0 flex items-center gap-1 text-[9.5px] text-verified-text">
                <span className="h-1.5 w-1.5 rounded-full bg-verified" /> Real people, not bots
              </p>
            </div>
          </div>
          <div className="flex flex-col gap-1.5 px-3 py-2.5">
            <span className="ml-auto max-w-[85%] rounded-xl rounded-br-sm bg-ink px-2.5 py-1.5 text-[10px] leading-snug text-white">
              How do I add a new dish to my menu?
            </span>
            <span className="max-w-[88%] rounded-xl rounded-bl-sm bg-verified-pill px-2.5 py-1.5 text-[10px] leading-snug text-ink">
              Happy to help! I&apos;ll walk you through it on a quick call now.
            </span>
          </div>
          <div className="flex gap-1.5 px-3 pb-3">
            <span className={`flex h-7 flex-1 items-center justify-center gap-1 ${RADIUS_BTN} bg-[#D9534F] text-[10.5px] font-bold text-white`}>
              <LuPhone className="h-3 w-3" aria-hidden /> Call us
            </span>
            <span className={`flex h-7 flex-1 items-center justify-center ${RADIUS_BTN} border border-border text-[10.5px] font-bold text-ink`}>
              Chat
            </span>
          </div>
        </div>
      </div>
    </VisualStage>
  )
}

function FeatureVisual({ id }: { id: (typeof FEATURES)[number]['id'] }) {
  switch (id) {
    case 'payments':
      return <PaymentsCardVisual />
    case 'ai-photo':
      return <AiPhotoCardVisual />
    case 'reviews':
      return <ReviewsCardVisual />
    case 'support':
      return <SupportCardVisual />
  }
}

const WeHandleEverythingElse = () => {
  return (
    <Section
      id="we-handle-everything"
      aria-labelledby="we-handle-everything-heading"
    >
      <SectionHeader
        id="we-handle-everything-heading"
        align="left"
        solid="ink"
        marginBottom={HEADER_TO_SUBROW_GAP}
        lines={[
          compactAccentLine({
            text: 'And We Handle',
            accent: 'everything else.',
          }),
        ]}
      />

      <div
        className={clsx(
          'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4',
          CARD_GRID_GAP,
        )}
      >
        {FEATURES.map((feature, index) => (
          <motion.article
            key={feature.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, ease: EASE, delay: index * 0.06 }}
            className={clsx(
              'flex h-full flex-col justify-between rounded-[24px] bg-white p-6 text-left shadow-[0_8px_28px_rgba(0,0,0,0.06)] border border-black/5 sm:p-7',
            )}
          >
            <div>
              <h3 className="m-0 text-[28px] font-semibold leading-[1.05] tracking-normal text-ink">
                {feature.titleLine1}
                <br />
                {feature.titleLine2}
              </h3>
              <p className="mt-2.5 m-0 min-h-[48px] text-[16px] font-normal leading-[1.5] tracking-[-0.44px] text-ink/75">
                {feature.description}
              </p>
            </div>

            <FeatureVisual id={feature.id} />
          </motion.article>
        ))}
      </div>

      <nav
        aria-label="Helpful links"
        className="mt-8 flex flex-wrap items-center justify-start gap-x-1.5 gap-y-1 text-left sm:mt-9"
      >
        <span className="text-[12px] text-ink/45">Questions?</span>
        {FOOTER_LINKS.map((link, index) => (
          <span key={link.href} className="inline-flex items-center gap-1.5">
            {index > 0 ? (
              <span className="text-ink/25" aria-hidden>
                ·
              </span>
            ) : null}
            <Link
              href={link.href}
              className="text-[12px] font-medium text-ink/50 no-underline transition-colors hover:text-customer"
            >
              {link.label}
              {index === FOOTER_LINKS.length - 1 ? ' →' : ''}
            </Link>
          </span>
        ))}
      </nav>
    </Section>
  )
}

export default WeHandleEverythingElse
