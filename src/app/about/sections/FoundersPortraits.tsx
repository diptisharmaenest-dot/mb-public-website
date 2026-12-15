'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'
import { LuMessageCircle, LuUsers } from 'react-icons/lu'
import { FiCheck } from 'react-icons/fi'
import { OpenKitchenButton, Section } from '@/components'
import { amarJyoti, jagdeep } from '@/assets/images'
import { EASE } from '@/shared/lib/motion'

const FOUNDERS = [
  {
    name: 'Jagdeep Chawla',
    role: 'Co-founder',
    focus: 'Vision & product',
    image: jagdeep,
    alt: 'Jagdeep Chawla — Co-founder, Mother Bhojan',
  },
  {
    name: 'Amar Jyoti Chawla',
    role: 'Co-founder',
    focus: 'Ops & quality',
    image: amarJyoti,
    alt: 'Amar Jyoti Chawla — Co-founder, Mother Bhojan',
  },
] as const

/** What the community manager does for each home chef — no photo until a real one is shared. */
const COMMUNITY_DUTIES = [
  'Your first call after you apply',
  'Sets up your kitchen visit',
  'Answers questions on WhatsApp',
] as const

function CommunityManagerCard() {
  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.7, delay: 0.2, ease: EASE }}
      aria-labelledby="community-manager-heading"
      className="mt-3 sm:mt-4 lg:mt-5 flex flex-col gap-5 rounded-[16px] sm:rounded-[20px] border border-[#E6DDD0] bg-surface p-5 shadow-[0_12px_28px_rgba(0,0,0,0.05)] sm:p-6 lg:flex-row lg:items-center lg:gap-8 lg:p-7"
    >
      <div className="flex items-center gap-4 lg:min-w-0 lg:flex-1">
        <span
          aria-hidden
          className="relative flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-verified-pill text-verified-dark sm:h-16 sm:w-16"
        >
          <LuUsers className="h-6 w-6 sm:h-7 sm:w-7" />
          <span className="absolute -bottom-0.5 -right-0.5 flex h-6 w-6 items-center justify-center rounded-full border-2 border-surface bg-partner text-white">
            <LuMessageCircle className="h-3 w-3" />
          </span>
        </span>
        <div className="min-w-0">
          <p className="font-jakarta text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.14em] text-verified-text">
            For home chefs
          </p>
          <h2 id="community-manager-heading" className="mt-0.5 font-jakarta text-[18px] sm:text-[20px] font-bold tracking-tight text-ink">
            Community Manager
          </h2>
          <p className="mt-1 font-jakarta text-[13.5px] sm:text-[14px] leading-relaxed text-ink/65">
            One person from our team who looks after every home chef — from your first question to your hundredth order.
          </p>
        </div>
      </div>

      <ul className="flex flex-col gap-2 sm:flex-row sm:flex-wrap lg:max-w-[340px] lg:flex-col lg:flex-nowrap">
        {COMMUNITY_DUTIES.map((duty) => (
          <li key={duty} className="flex items-center gap-2 font-jakarta text-[13px] font-semibold text-ink/80">
            <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-verified text-white" aria-hidden>
              <FiCheck className="h-3 w-3 stroke-[3]" />
            </span>
            {duty}
          </li>
        ))}
      </ul>

      <OpenKitchenButton source="about-community-manager" size="md" className="w-full shrink-0 sm:w-auto sm:self-start lg:self-center">
        Open your kitchen
      </OpenKitchenButton>
    </motion.article>
  )
}

const FoundersPortraits = () => {
  return (
    <Section
      id="founders-portraits"
      aria-label="The team"
      
    >
      <div className="grid w-full grid-cols-2 gap-3 sm:gap-4 lg:gap-5">
        {FOUNDERS.map((founder, i) => (
          <motion.figure
            key={founder.name}
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, delay: i * 0.1, ease: EASE }}
            className="group relative"
          >
            <div className="relative aspect-[4/3] sm:aspect-[5/4] overflow-hidden rounded-[16px] sm:rounded-[20px] border border-[#E6DDD0] bg-stone-900 shadow-[0_12px_28px_rgba(0,0,0,0.08)] ring-1 ring-inset ring-white/10 transition-[transform,shadow] duration-500 group-hover:-translate-y-0.5 group-hover:shadow-[0_18px_36px_rgba(0,0,0,0.12)]">
              <Image
                src={founder.image}
                alt={founder.alt}
                fill
                sizes="(max-width: 640px) 50vw, 50vw"
                className="object-cover object-[center_15%] transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                priority={i === 0}
              />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 sm:h-24 bg-gradient-to-t from-black/75 via-black/30 to-transparent" />
              <figcaption className="absolute bottom-2.5 left-2.5 right-2.5 sm:bottom-3.5 sm:left-3.5 sm:right-3.5">
                <p className="font-jakarta text-[12px] sm:text-[14px] font-bold tracking-tight text-white leading-snug">
                  {founder.name}
                </p>
                <p className="mt-0.5 font-jakarta text-[9px] sm:text-[10px] font-medium uppercase tracking-[0.14em] text-yellow/90">
                  {founder.role}
                  <span className="mx-1.5 hidden text-white/35 sm:inline" aria-hidden>
                    ·
                  </span>
                  <span className="hidden sm:inline">{founder.focus}</span>
                </p>
              </figcaption>
            </div>
          </motion.figure>
        ))}
      </div>
      <CommunityManagerCard />
    </Section>
  )
}

export default FoundersPortraits
