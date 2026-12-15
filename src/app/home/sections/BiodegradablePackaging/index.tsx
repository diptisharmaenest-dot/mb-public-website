'use client'

import { useEffect, useRef, useState } from 'react'
import Image, { type StaticImageData } from 'next/image'
import { AnimatePresence, motion, useInView, useReducedMotion } from 'framer-motion'
import type { IconType } from 'react-icons'
import { LuLeaf, LuShieldCheck, LuShoppingBag, LuSoup, LuWheat } from 'react-icons/lu'
import { HEADER_TO_BODY_GAP, RADIUS_CARD, Section, SectionHeader, compactAccentLine } from '@/components'
import { mbLogoRed } from '@/assets/images/logos'
import paperBag from '@/assets/images/packaging/paper-bag.jpg'
import safetySeal from '@/assets/images/packaging/safety-seal.jpg'
import mealContainers from '@/assets/images/packaging/meal-containers.jpg'
import butterPaper from '@/assets/images/packaging/butter-paper.jpg'

/** Approved items from the Community Manager's branding sheet (Dec 2026). */
const ITEMS: { key: string; icon: IconType; title: string; body: string; image: StaticImageData; alt: string }[] = [
  {
    key: 'bag',
    icon: LuShoppingBag,
    title: 'Paper carry bag',
    body: 'Every order travels in a kraft paper bag with the Mother Bhojan name on it — no plastic carry bags.',
    image: paperBag,
    alt: 'Kraft paper carry bags printed with the Mother Bhojan logo',
  },
  {
    key: 'seal',
    icon: LuShieldCheck,
    title: 'Safety seal',
    body: 'The bag is closed with a Mother Bhojan safety seal. If the seal is broken, don’t accept the order.',
    image: safetySeal,
    alt: 'A paper bag closed with a red Mother Bhojan safety seal sticker',
  },
  {
    key: 'containers',
    icon: LuSoup,
    title: 'Labelled meal containers',
    body: 'Containers close tight and carry the Mother Bhojan label, so food arrives warm, unspilled and easy to recognise.',
    image: mealContainers,
    alt: 'Meal containers with Mother Bhojan labels holding salad, rice and curry',
  },
  {
    key: 'butter-paper',
    icon: LuWheat,
    title: 'Butter paper for rotis',
    body: 'Rotis and parathas are wrapped in printed butter paper, so they stay soft on the way to you.',
    image: butterPaper,
    alt: 'A paratha wrapped in white butter paper printed with the Mother Bhojan logo',
  },
]

const AUTO_MS = 5000

/**
 * Home: packaging promise. Interactive — pick an item on the right (or let it
 * auto-play) and the picture on the left changes. Logo sits on the side of the
 * picture card. Auto-play pauses on hover / focus and with reduced motion.
 */
const BiodegradablePackaging = () => {
  const reduceMotion = useReducedMotion()
  const [active, setActive] = useState(0)
  const [paused, setPaused] = useState(false)
  const gridRef = useRef<HTMLDivElement>(null)
  // Auto-play only while the section is on screen, so visitors always start at the first item.
  const inView = useInView(gridRef, { amount: 0.4 })
  const autoPlay = inView && !paused && !reduceMotion

  useEffect(() => {
    if (!autoPlay) return
    const t = window.setTimeout(() => setActive((i) => (i + 1) % ITEMS.length), AUTO_MS)
    return () => window.clearTimeout(t)
  }, [active, autoPlay])

  const item = ITEMS[active]

  return (
    <Section id="packaging" aria-labelledby="packaging-heading" className="bg-white">
      <div
        ref={gridRef}
        className="grid grid-cols-1 items-center gap-4 md:grid-cols-[1fr_1.05fr] md:grid-rows-[auto_auto] md:gap-x-14 md:gap-y-0"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        {/* Picture card — logo on the side */}
        <div className={`relative flex w-full overflow-hidden md:col-start-1 md:row-span-2 md:row-start-1 md:self-center ${RADIUS_CARD} border border-border-card bg-[#FFFAF2] shadow-[0_24px_50px_-28px_rgba(42,31,24,0.45)]`}>
          <div className="flex w-[52px] shrink-0 items-center justify-center border-r border-dashed border-ink/15 sm:w-[76px]">
            <Image src={mbLogoRed} alt="Mother Bhojan" className="h-auto w-[110px] max-w-none -rotate-90 sm:w-[140px]" />
          </div>

          <div className="relative aspect-square min-w-0 flex-1 overflow-hidden bg-surface">
            <AnimatePresence initial={false} mode="popLayout">
              <motion.div
                key={item.key}
                initial={reduceMotion ? { opacity: 0 } : { opacity: 0, scale: 1.04 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: reduceMotion ? 0.2 : 0.6, ease: [0.22, 1, 0.36, 1] }}
                className="absolute inset-0"
              >
                <Image
                  src={item.image}
                  alt={item.alt}
                  fill
                  sizes="(min-width: 768px) 42vw, 90vw"
                  className="object-cover"
                  priority={active === 0}
                />
              </motion.div>
            </AnimatePresence>

            <span className="absolute left-3 top-3 z-10 inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3 py-1 text-[12px] font-bold text-verified-text shadow-sm">
              <LuLeaf className="h-3.5 w-3.5" aria-hidden />
              Biodegradable
            </span>

            <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 flex items-end justify-between gap-3 bg-gradient-to-t from-black/60 via-black/20 to-transparent px-4 pb-3.5 pt-12">
              <p className="font-jakarta text-[15px] font-bold text-white sm:text-[16px]" aria-live="polite">
                {item.title}
              </p>
              <span className="shrink-0 text-[11px] font-medium text-white/80">Design preview</span>
            </div>
          </div>
        </div>

        <div className="order-first min-w-0 md:order-none md:col-start-2 md:row-start-1 md:self-end">
          <SectionHeader
            id="packaging-heading"
            align="left"
            eyebrow="Packaging"
            gradient="ink"
            classNames={{ eyebrow: 'text-verified-text' }}
            marginBottom={HEADER_TO_BODY_GAP}
            description="Home food should be kind to your home and to the planet. Every home chef uses the same Mother Bhojan packaging, so the standard never changes."
            lines={[compactAccentLine({ text: 'Packed in', accent: 'biodegradable material.' })]}
          />
        </div>

        <div className="min-w-0 md:col-start-2 md:row-start-2 md:self-start">
          <ul className="flex flex-col gap-2" onFocus={() => setPaused(true)} onBlur={() => setPaused(false)}>
            {ITEMS.map(({ key, icon: Icon, title, body }, i) => {
              const on = i === active
              return (
                <li key={key}>
                  <button
                    type="button"
                    onClick={() => setActive(i)}
                    aria-pressed={on}
                    className={`group relative flex w-full cursor-pointer items-start gap-4 overflow-hidden rounded-[14px] border px-4 py-3.5 text-left transition-colors duration-300 ${
                      on ? 'border-verified-pill-border bg-verified-pill/60' : 'border-transparent hover:bg-surface/70'
                    }`}
                  >
                    <span
                      className={`mt-0.5 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full transition-colors duration-300 ${
                        on ? 'bg-verified text-white' : 'bg-verified-pill text-verified-dark'
                      }`}
                    >
                      <Icon className="h-5 w-5" aria-hidden />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-[16px] font-bold text-ink">{title}</span>
                      <span
                        className={`grid transition-[grid-template-rows,opacity] duration-300 ${
                          on ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                        }`}
                      >
                        <span className="overflow-hidden">
                          <span className="block pt-1 text-[14.5px] leading-relaxed text-text-500">{body}</span>
                        </span>
                      </span>
                    </span>

                    {/* Auto-play progress */}
                    {on && autoPlay ? (
                      <motion.span
                        key={`bar-${active}`}
                        aria-hidden
                        className="absolute bottom-0 left-0 h-[3px] bg-verified"
                        initial={{ width: '0%' }}
                        animate={{ width: '100%' }}
                        transition={{ duration: AUTO_MS / 1000, ease: 'linear' }}
                      />
                    ) : null}
                  </button>
                </li>
              )
            })}
          </ul>
        </div>
      </div>
    </Section>
  )
}

export default BiodegradablePackaging
