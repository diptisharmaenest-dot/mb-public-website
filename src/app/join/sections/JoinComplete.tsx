'use client'

import Image from 'next/image'
import clsx from 'clsx'
import { FaApple, FaGooglePlay } from 'react-icons/fa'
import { FiCheckCircle } from 'react-icons/fi'
import { RADIUS_CARD, Section } from '@/components'
import { appQr } from '@/assets/images'
import { isAppLive, storeUrlFor } from '@/shared/data/app-download'
import { JOIN_CONTENT_WIDTH } from './constants'

type JoinCompleteProps = {
  mobile: string
  date: string
  time: string
}

function formatDay(iso: string): string {
  const d = new Date(`${iso}T00:00:00`)
  return Number.isNaN(d.getTime())
    ? iso
    : d.toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long' })
}

function StoreButton({ store }: { store: 'android' | 'ios' }) {
  const url = storeUrlFor(store)
  const Icon = store === 'android' ? FaGooglePlay : FaApple
  const name = store === 'android' ? 'Google Play' : 'App Store'
  const inner = (
    <>
      <Icon className="h-5 w-5 shrink-0" aria-hidden />
      <span className="flex flex-col items-start leading-none">
        <span className="text-[10px] font-medium tracking-wide text-white/75">{url ? 'Get it on' : 'Coming soon on'}</span>
        <span className="mt-0.5 text-[15px] font-bold tracking-tight">{name}</span>
      </span>
    </>
  )
  const base = 'inline-flex min-h-[48px] items-center gap-2.5 rounded-[12px] bg-ink px-4 py-2 !text-white'
  return url ? (
    <a href={url} target="_blank" rel="noopener noreferrer" className={clsx(base, 'transition hover:brightness-110')}>
      {inner}
    </a>
  ) : (
    <span className={clsx(base, 'cursor-default opacity-55')} aria-disabled>
      {inner}
    </span>
  )
}

/** Shown after Step 4: confirms the application and walks her through getting the app. */
export default function JoinComplete({ mobile, date, time }: JoinCompleteProps) {
  const live = isAppLive()

  return (
    <Section id="done" aria-labelledby="done-heading" className="bg-paper">
      <div className={`mx-auto ${JOIN_CONTENT_WIDTH}`}>
        <div className={`flex flex-col items-center gap-3 border border-verified/25 bg-verified/10 ${RADIUS_CARD} p-7 text-center`}>
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-verified text-white">
            <FiCheckCircle className="h-6 w-6" aria-hidden />
          </div>
          <h2 id="done-heading" className="text-[22px] font-extrabold tracking-tight text-ink">
            Application received
          </h2>
          <p className="body-copy max-w-xl !text-text-500">
            Your home interview is requested for <b className="text-ink">{formatDay(date)}, {time}</b>. Our team will
            call you{mobile ? <> on <b className="text-ink">{mobile}</b></> : null} to confirm it, and collect your
            videos at the kitchen visit.
          </p>
        </div>

        <h3 className="mt-10 text-center text-[20px] font-extrabold tracking-tight text-ink">
          Next, get the Mother Bhojan app
        </h3>
        <p className="mt-1 text-center text-[14px] text-text-500">Three steps. Your kitchen is set up inside the app.</p>

        <ol className="mt-6 flex flex-col gap-3">
          <li className={`grid grid-cols-[40px_1fr] gap-4 border border-border-card bg-white ${RADIUS_CARD} p-5`}>
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-partner text-[15px] font-bold text-white">1</span>
            <div className="min-w-0">
              <p className="text-[15px] font-bold text-ink">Download the app</p>
              <p className="mt-0.5 text-[13.5px] text-text-500">
                {live
                  ? 'Tap your store below, or scan the code with your phone camera.'
                  : 'The app is coming soon. We’ll let you know on your mobile number the day it’s live.'}
              </p>
              <div className="mt-3 flex flex-wrap items-center gap-3">
                <StoreButton store="android" />
                <StoreButton store="ios" />
                {live ? (
                  <Image
                    src={appQr}
                    alt="QR code to download the Mother Bhojan app"
                    width={88}
                    height={88}
                    className="hidden h-[88px] w-[88px] rounded-lg border border-border-card bg-white p-1.5 md:block"
                    unoptimized
                  />
                ) : null}
              </div>
            </div>
          </li>
          <li className={`grid grid-cols-[40px_1fr] gap-4 border border-border-card bg-white ${RADIUS_CARD} p-5`}>
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-partner text-[15px] font-bold text-white">2</span>
            <div className="min-w-0">
              <p className="text-[15px] font-bold text-ink">Sign in with the same mobile number</p>
              <p className="mt-0.5 text-[13.5px] text-text-500">
                Use {mobile ? <b className="text-ink">{mobile}</b> : 'the number you applied with'} and the OTP we send,
                so our team can match your account to this application.
              </p>
            </div>
          </li>
          <li className={`grid grid-cols-[40px_1fr] gap-4 border border-border-card bg-white ${RADIUS_CARD} p-5`}>
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-partner text-[15px] font-bold text-white">3</span>
            <div className="min-w-0">
              <p className="text-[15px] font-bold text-ink">Set up your kitchen after the interview</p>
              <p className="mt-0.5 text-[13.5px] text-text-500">
                Once your kitchen is verified, add your menu and prices. Your store goes live with your name on the door.
              </p>
            </div>
          </li>
        </ol>
      </div>
    </Section>
  )
}
