'use client'

import { useEffect, useRef } from 'react'
import Image from 'next/image'
import OpenKitchenButton from '@/shared/components/ui/OpenKitchenButton'
import { motion } from 'framer-motion'
import { FiMapPin, FiShield } from 'react-icons/fi'
import { LuChefHat, LuLeaf } from 'react-icons/lu'
import { EASE } from '@/shared/lib/motion'
import { DownloadAppButton, Section } from '@/components'
import { VERIFIED_TRUST_SECTION_PROPS } from '@/shared/data/verified-kitchen'
import { mLogo } from '@/assets/images'

/** Staggered fade-up for hero content. */
const rise = (i: number) => ({
  initial: { opacity: 0, y: 18 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, ease: EASE, delay: 0.1 + i * 0.1 },
})

/** Reassurance points under the CTAs (Cookin-style: one short line of proof). */
const PROOF = [
  { icon: FiShield, label: 'Every kitchen visited in person' },
  { icon: LuLeaf, label: 'Biodegradable packaging' },
  { icon: FiMapPin, label: 'Now serving Mohali' },
]

/**
 * Full-width background video (public/videos/hero-food.mp4, original file, unchanged)
 * under a dark overlay so the white text stays readable. The poster is the video's
 * first frame: it shows while loading, and stays still for reduced-motion visitors.
 */
/** 1 = normal speed. 0.75 plays the hero video a quarter slower. */
const HERO_VIDEO_SPEED = 0.75

function HeroVideo() {
  const ref = useRef<HTMLVideoElement>(null)
  useEffect(() => {
    const video = ref.current
    if (!video) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      video.pause()
      return
    }
    // Slower, calmer playback. Re-applied on play: some browsers reset the rate on loop/reload.
    const slow = () => {
      video.playbackRate = HERO_VIDEO_SPEED
    }
    slow()
    video.addEventListener('play', slow)
    return () => video.removeEventListener('play', slow)
  }, [])
  return (
    <>
      <video
        ref={ref}
        className="absolute inset-0 h-full w-full object-cover"
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        poster="/videos/hero-food-poster.jpg"
        aria-hidden
      >
        <source src="/videos/hero-food.mp4" type="video/mp4" />
      </video>
      <div className="absolute inset-0 bg-gradient-to-b from-black/45 via-black/30 to-black/50" aria-hidden />
    </>
  )
}

/** Centred hero on a food video: one clear promise, two paths (order / cook), one line of proof. */
const Hero = () => {
  return (
    <Section
      id="hero"
      aria-labelledby="hero-heading"
      flushTop
      flushBottom
      className="relative overflow-hidden bg-ink"
      innerClassName="relative z-10 flex min-h-[80svh] flex-col items-center justify-center pb-20 pt-32 md:pt-36"
      decorations={<HeroVideo />}
      {...VERIFIED_TRUST_SECTION_PROPS}
    >
      <div className="flex w-full max-w-[860px] flex-col items-center text-center">
        <motion.div
          {...rise(0)}
          className="mb-6 inline-flex flex-wrap items-center justify-center gap-2.5 rounded-full bg-white/90 px-4 py-1.5 ring-1 ring-ink/5 backdrop-blur-sm"
        >
          <span className="text-[15px] font-normal leading-none text-ink-soft" lang="hi">
            घर का खाना
          </span>
          <span
            className="inline-flex h-[18px] w-[18px] shrink-0 items-center justify-center rounded-full bg-verified"
            aria-hidden
          >
            <Image src={mLogo} alt="" width={12} height={12} className="object-contain" />
          </span>
          <span className="text-[11.5px] font-semibold uppercase leading-none tracking-[1px] text-verified-text">
            Verified home food
          </span>
        </motion.div>

        <motion.h1
          {...rise(1)}
          id="hero-heading"
          className="text-balance text-[2.35rem] font-semibold leading-[1.08] tracking-[-1.5px] text-white [text-shadow:0_2px_24px_rgba(0,0,0,0.35)] sm:text-[3.25rem] lg:text-[64px]"
        >
          Real home cooking, <span className="text-yellow">from a kitchen near you.</span>
        </motion.h1>

        <motion.p
          {...rise(2)}
          className="mt-6 max-w-[580px] text-[16px] leading-[1.5] text-white/90 [text-shadow:0_1px_12px_rgba(0,0,0,0.55)] sm:text-[18px]"
        >
          Every meal comes from a named home chef whose kitchen our team has visited and checked. Cooked
          fresh to order, delivered warm in biodegradable packaging.
        </motion.p>

        <motion.div {...rise(3)} className="mt-8 flex w-full flex-col items-center">
          <div className="flex w-full max-w-[340px] flex-col items-stretch gap-3 sm:max-w-none sm:flex-row sm:justify-center">
            <DownloadAppButton
              source="home-hero"
              openLabel="Order now"
              variant="customer"
              size="lg"
              className="justify-center !rounded-full py-4 text-[18px] shadow-[0_18px_36px_-14px_rgba(219,26,26,0.6)] sm:min-w-[220px]"
            >
              Order now
            </DownloadAppButton>
            <OpenKitchenButton
              source="home-hero-kitchen"
              variant="none"
              className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-full border-2 border-verified bg-white px-7 py-[14px] text-[17px] font-semibold text-ink transition hover:-translate-y-0.5 hover:bg-verified-pill sm:min-w-[220px]"
            >
              <LuChefHat className="h-5 w-5 text-verified-dark" aria-hidden />
              Open your kitchen
            </OpenKitchenButton>
          </div>

          <ul className="mt-6 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-[14px] font-medium text-white/90 [text-shadow:0_1px_10px_rgba(0,0,0,0.6)]">
            {PROOF.map(({ icon: Icon, label }) => (
              <li key={label} className="inline-flex items-center gap-1.5">
                <Icon className="h-4 w-4 text-yellow" aria-hidden />
                {label}
              </li>
            ))}
          </ul>
        </motion.div>
      </div>
    </Section>
  )
}

export default Hero
