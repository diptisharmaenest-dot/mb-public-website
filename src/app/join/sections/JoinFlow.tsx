'use client'

import { useEffect, useRef, useState } from 'react'
import type { FormEvent, InputHTMLAttributes, ReactNode } from 'react'
import Image from 'next/image'
import clsx from 'clsx'
import { FaApple, FaGooglePlay } from 'react-icons/fa'
import { FiArrowRight, FiCheck, FiClock, FiLock, FiPhoneCall } from 'react-icons/fi'
import { Button, RADIUS_PANEL, Section } from '@/components'
import { appQr as sampleQr } from '@/assets/images'
import { newLeadId, submitKitchenLead } from '@/features/kitchenLeads'
import { KITCHEN_APP } from '@/shared/data/app-download'
import { ROUTES } from '@/shared/seo'
import JoinHero from './Hero'

/**
 * /join — one direct form (no multi-step wizard). On submit the lead goes to
 * Netlify Forms ("kitchen-lead", see public/__forms.html) and the card shows
 * "The Mother Bhojan team will connect with you in the next 24 hours."
 */

const inputClass =
  'w-full rounded-xl border border-ink/15 bg-white px-4 py-3 text-[15px] text-ink placeholder:text-ink/35 transition-colors focus:border-verified focus:outline-none focus:ring-4 focus:ring-verified/15'

function Field({
  label,
  hint,
  error,
  children,
}: {
  label: string
  hint?: string
  error?: string | null
  children: ReactNode
}) {
  return (
    <label className="flex flex-col gap-1.5 text-left">
      <span className="text-[13.5px] font-semibold text-ink">
        {label}
        {hint ? <span className="ml-1.5 font-normal text-ink/45">{hint}</span> : null}
      </span>
      {children}
      {error ? <span className="text-[12.5px] font-semibold text-customer">{error}</span> : null}
    </label>
  )
}

function TextInput(props: InputHTMLAttributes<HTMLInputElement>) {
  return <input className={inputClass} {...props} />
}

function FormGroup({ number, title, children }: { number: number; title: string; children: ReactNode }) {
  return (
    <div
      role="group"
      aria-labelledby={`join-group-${number}`}
      className="border-t border-[#EDE4D6] pt-7 first:border-t-0 first:pt-0"
    >
      <h2 id={`join-group-${number}`} className="mb-5 flex items-center gap-3">
        <span className="flex h-7 w-7 items-center justify-center rounded-full bg-verified text-[13px] font-bold text-white">
          {number}
        </span>
        <span className="text-[17px] font-bold tracking-tight text-ink">{title}</span>
      </h2>
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">{children}</div>
    </div>
  )
}

/** Indian mobile: 10 digits starting 6–9, optional +91 / 0 prefix. */
function normaliseMobile(raw: string): string | null {
  const digits = raw.replace(/[\s-]/g, '').replace(/^(\+?91|0)/, '')
  return /^[6-9]\d{9}$/.test(digits) ? digits : null
}

const NEXT_STEPS = [
  { title: 'We call you', body: 'Within 24 hours of your application.' },
  { title: 'Hygiene check & kitchen verification', body: 'In person, at your home kitchen.' },
  { title: 'Chef tasting & approval', body: 'With your Community Manager.' },
  { title: 'Your kitchen opens', body: 'Live on the Mother Bhojan app.' },
]

function WhatHappensNext() {
  return (
    <aside className={clsx(RADIUS_PANEL, 'border border-[#E6DDD0] bg-[#FBF3E8] p-6 sm:p-8 lg:sticky lg:top-28')}>
      <p className="text-[12px] font-semibold uppercase tracking-[0.18em] text-verified-text">What happens next</p>
      <ol className="mt-5 space-y-5">
        {NEXT_STEPS.map((s, i) => (
          <li key={s.title} className="flex gap-3.5">
            <span
              className={clsx(
                'flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-[13px] font-bold text-white',
                i % 2 === 0 ? 'bg-verified' : 'bg-partner',
              )}
            >
              {i + 1}
            </span>
            <span>
              <span className="block text-[15px] font-bold leading-snug text-ink">{s.title}</span>
              <span className="mt-0.5 block text-[13.5px] text-ink/60">{s.body}</span>
            </span>
          </li>
        ))}
      </ol>
      <div className="mt-7 flex items-start gap-3 rounded-2xl bg-white p-4 ring-1 ring-ink/5">
        <FiClock className="mt-0.5 h-5 w-5 shrink-0 text-partner" aria-hidden />
        <p className="text-[13.5px] leading-relaxed text-ink/70">
          <strong className="font-semibold text-ink">Reply within 24 hours.</strong> A real person from our team will
          call you on the number you give.
        </p>
      </div>
    </aside>
  )
}

function ThankYou({ name, leadId }: { name: string; leadId: string }) {
  const first = name.split(' ')[0]
  return (
    <div className="flex flex-col items-center px-2 py-10 text-center sm:py-14" role="status">
      <span className="flex h-16 w-16 items-center justify-center rounded-full bg-verified text-white shadow-[0_14px_30px_-12px_rgba(90,120,50,0.7)]">
        <FiCheck className="h-8 w-8" strokeWidth={3} aria-hidden />
      </span>
      <p className="mt-6 text-[12px] font-semibold uppercase tracking-[0.18em] text-verified-text">Application received</p>
      <h2 className="mt-2 text-[26px] font-bold leading-tight tracking-tight text-ink sm:text-[30px]">
        Thank you{first ? `, ${first}` : ''}!
      </h2>
      <p className="mt-3 max-w-[440px] text-[16px] leading-relaxed text-ink/70">
        The Mother Bhojan team will connect with you in the <strong className="text-ink">next 24 hours</strong>.
      </p>
      <p className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#FBF3E8] px-4 py-2 text-[13px] text-ink/70">
        <FiPhoneCall className="h-4 w-4 text-partner" aria-hidden />
        Keep your phone nearby · Reference <span className="font-semibold text-ink">{leadId}</span>
      </p>

      <KitchenAppDownload />

      <Button href={ROUTES.home} variant="partnerOutline" size="md" className="mt-8">
        Back to home
      </Button>
    </div>
  )
}

/**
 * Kitchen-owner app QR. Until `KITCHEN_APP.qr` is set it shows a blurred sample
 * marked "Coming soon", so nobody scans their way into the wrong app.
 */
function KitchenAppDownload() {
  const live = Boolean(KITCHEN_APP.qr)
  return (
    <div className="mt-9 w-full border-t border-[#EDE4D6] pt-8 text-left">
      <div className="flex flex-col items-center gap-6 rounded-[20px] bg-[#FBF3E8] p-5 sm:flex-row sm:items-center sm:p-6">
        <div className="relative h-[148px] w-[148px] shrink-0 overflow-hidden rounded-2xl bg-white p-3 shadow-[0_12px_28px_-18px_rgba(42,31,24,0.5)] ring-1 ring-ink/5">
          <Image
            src={KITCHEN_APP.qr ?? sampleQr}
            alt={live ? 'QR code to download the Mother Bhojan kitchen app' : ''}
            fill
            unoptimized
            className={clsx('object-contain p-3', !live && 'opacity-40 blur-[3px]')}
          />
          {!live ? (
            <span className="absolute inset-0 flex items-center justify-center">
              <span className="rounded-full bg-ink px-3 py-1.5 text-[11px] font-bold uppercase tracking-[0.12em] text-white">
                Coming soon
              </span>
            </span>
          ) : null}
        </div>
        <div className="min-w-0 text-center sm:text-left">
          <p className="text-[12px] font-semibold uppercase tracking-[0.18em] text-verified-text">While you wait</p>
          <h3 className="mt-1 text-[19px] font-bold leading-snug tracking-tight text-ink">
            Get the Mother Bhojan kitchen app
          </h3>
          <p className="mt-1.5 text-[14px] leading-relaxed text-ink/65">
            {live
              ? 'Scan the code with your phone camera to download the app and start exploring — your store, menu and orders, all in one place.'
              : 'The kitchen app is coming soon. Once it’s ready, scan this code with your phone camera to download it and start exploring.'}
          </p>
          <div className="mt-4 flex flex-wrap justify-center gap-2.5 sm:justify-start">
            <StoreBadge store="android" url={KITCHEN_APP.playStoreUrl} />
            <StoreBadge store="ios" url={KITCHEN_APP.appStoreUrl} />
          </div>
        </div>
      </div>
    </div>
  )
}

function StoreBadge({ store, url }: { store: 'android' | 'ios'; url: string }) {
  const Icon = store === 'android' ? FaGooglePlay : FaApple
  const name = store === 'android' ? 'Google Play' : 'App Store'
  const inner = (
    <>
      <Icon className="h-[18px] w-[18px] shrink-0" aria-hidden />
      <span className="flex flex-col items-start leading-none">
        <span className="text-[9.5px] font-medium tracking-wide text-white/70">{url ? 'Get it on' : 'Coming soon on'}</span>
        <span className="mt-0.5 text-[14px] font-bold tracking-tight">{name}</span>
      </span>
    </>
  )
  const base = 'inline-flex min-h-[44px] items-center gap-2 rounded-[11px] bg-ink px-3.5 py-1.5 !text-white'
  return url ? (
    <a href={url} target="_blank" rel="noopener noreferrer" className={clsx(base, 'transition hover:brightness-110')}>
      {inner}
    </a>
  ) : (
    <span className={clsx(base, 'cursor-default opacity-60')} aria-disabled>
      {inner}
    </span>
  )
}

const JoinFlow = () => {
  const [leadId, setLeadId] = useState('')
  const [source, setSource] = useState('direct')
  const [mobileError, setMobileError] = useState<string | null>(null)
  const [status, setStatus] = useState<'idle' | 'sending' | 'done' | 'error'>('idle')
  const [name, setName] = useState('')
  const cardRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    // Id and source are browser-only (random id, ?from= in the URL), so set them after mount.
    setLeadId(newLeadId())
    setSource(new URLSearchParams(window.location.search).get('from') || 'direct')
  }, [])

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const get = (key: string) => String(data.get(key) ?? '').trim()
    const mobile = normaliseMobile(get('mobile'))
    if (!mobile) {
      setMobileError('Please enter a 10-digit mobile number.')
      return
    }
    setStatus('sending')
    try {
      await submitKitchenLead({
        lead_id: leadId,
        stage: 'completed',
        source,
        submitted_at: new Date().toISOString(),
        full_name: get('full_name'),
        mobile,
        address: get('address'),
        pin_code: get('pin_code'),
        cuisine: get('cuisine'),
        signature_dishes: get('signature_dishes'),
        orders_capacity: get('orders_capacity'),
        why_join: get('why_join'),
        consent: 'yes',
      })
      setName(get('full_name'))
      setStatus('done')
      cardRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    } catch (err) {
      console.error('[kitchen-lead] not saved', err)
      setStatus('error')
    }
  }

  return (
    <>
      <JoinHero />
      <Section id="application" aria-label="Kitchen application" flushTop className="bg-paper" innerClassName="pb-20 md:pb-24">
        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)] lg:gap-8">
          <div
            ref={cardRef}
            className={clsx(
              RADIUS_PANEL,
              'scroll-mt-28 border border-[#E6DDD0] bg-white p-6 shadow-[0_18px_40px_-28px_rgba(42,31,24,0.35)] sm:p-9',
            )}
          >
            {status === 'done' ? (
              <ThankYou name={name} leadId={leadId} />
            ) : (
              <form onSubmit={onSubmit} className="flex flex-col gap-7">
                <FormGroup number={1} title="About you">
                  <Field label="Full name">
                    <TextInput name="full_name" placeholder="e.g. Sunita Sharma" autoComplete="name" required />
                  </Field>
                  <Field label="Mobile number" hint="for our call" error={mobileError}>
                    <TextInput
                      name="mobile"
                      type="tel"
                      inputMode="tel"
                      autoComplete="tel"
                      placeholder="98765 43210"
                      aria-invalid={!!mobileError}
                      onChange={() => mobileError && setMobileError(null)}
                      required
                    />
                  </Field>
                  <Field label="Address & sector">
                    <TextInput name="address" placeholder="House no., sector, city" autoComplete="street-address" required />
                  </Field>
                  <Field label="PIN code">
                    <TextInput
                      name="pin_code"
                      placeholder="160055"
                      inputMode="numeric"
                      pattern="\d{6}"
                      title="6-digit PIN code"
                      autoComplete="postal-code"
                      required
                    />
                  </Field>
                </FormGroup>

                <FormGroup number={2} title="Your kitchen">
                  <Field label="Speciality cuisine">
                    <TextInput name="cuisine" placeholder="e.g. North Indian vegetarian" required />
                  </Field>
                  <Field label="Meals you can make at a time">
                    <TextInput name="orders_capacity" placeholder="e.g. 10–15" required />
                  </Field>
                  <div className="sm:col-span-2">
                    <Field label="Your signature dishes">
                      <TextInput name="signature_dishes" placeholder="e.g. Dal makhani, rajma chawal, aloo paratha" required />
                    </Field>
                  </div>
                  <div className="sm:col-span-2">
                    <Field label="Anything you'd like us to know" hint="optional">
                      <textarea name="why_join" rows={3} placeholder="In your own words…" className={inputClass} />
                    </Field>
                  </div>
                </FormGroup>

                <div className="flex flex-col gap-4 border-t border-[#EDE4D6] pt-7 sm:flex-row sm:items-center sm:justify-between">
                  <p className="flex items-center gap-2 text-[13px] text-ink/55">
                    <FiLock className="h-4 w-4 shrink-0" aria-hidden />
                    Your details are only used to contact you about your kitchen.
                  </p>
                  <Button
                    type="submit"
                    variant="partner"
                    size="md"
                    disabled={status === 'sending'}
                    className="inline-flex shrink-0 items-center justify-center gap-2 px-7"
                  >
                    {status === 'sending' ? 'Sending…' : 'Submit application'}
                    <FiArrowRight className="h-4 w-4" aria-hidden />
                  </Button>
                </div>

                {status === 'error' ? (
                  <p role="alert" className="rounded-xl bg-customer/10 px-4 py-3 text-[13.5px] font-semibold text-customer">
                    Sorry, your application didn&apos;t go through. Please check your connection and try again.
                  </p>
                ) : null}
              </form>
            )}
          </div>

          <WhatHappensNext />
        </div>
      </Section>
    </>
  )
}

export default JoinFlow
