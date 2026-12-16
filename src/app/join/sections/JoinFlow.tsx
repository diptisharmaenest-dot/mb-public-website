'use client'

import { useEffect, useRef, useState } from 'react'
import type { FormEvent, InputHTMLAttributes, ReactNode } from 'react'
import Image from 'next/image'
import clsx from 'clsx'
import { FaApple, FaGooglePlay } from 'react-icons/fa'
import { FiArrowRight, FiCheck, FiClock, FiLock, FiPhoneCall } from 'react-icons/fi'
import { Button, RADIUS_PANEL, Section } from '@/components'
import { appQr as sampleQr, mLogo } from '@/assets/images'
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

/** Mobile input with a fixed +91 prefix. */
function MobileInput(props: InputHTMLAttributes<HTMLInputElement>) {
  return (
    <span className="flex overflow-hidden rounded-xl border border-ink/15 bg-white transition-colors focus-within:border-verified focus-within:ring-4 focus-within:ring-verified/15">
      <span className="flex items-center border-r border-ink/10 bg-[#FBF7F1] px-3.5 text-[15px] font-semibold text-ink/60">+91</span>
      <input
        className="w-full min-w-0 bg-transparent px-4 py-3 text-[15px] text-ink placeholder:text-ink/35 focus:outline-none"
        {...props}
      />
    </span>
  )
}

type YesNo = 'yes' | 'no'

/** Required Yes / No question as two large radio buttons. */
function YesNoQuestion({
  label,
  value,
  onChange,
  error,
}: {
  label: string
  value: YesNo | null
  onChange: (v: YesNo) => void
  error?: string | null
}) {
  return (
    <div className="sm:col-span-2">
      <div className="flex flex-col gap-3 rounded-2xl border border-[#EDE4D6] bg-[#FDFAF5] p-4 sm:flex-row sm:items-center sm:justify-between sm:gap-6 sm:p-5">
        <span id="family-supportive-label" className="text-[14.5px] font-semibold leading-snug text-ink">
          {label}
        </span>
        <span role="radiogroup" aria-labelledby="family-supportive-label" className="flex shrink-0 gap-2">
          {(['yes', 'no'] as const).map((v) => {
            const on = value === v
            return (
              <button
                key={v}
                type="button"
                role="radio"
                aria-checked={on}
                onClick={() => onChange(v)}
                className={clsx(
                  'inline-flex min-w-[92px] cursor-pointer items-center justify-center gap-1.5 rounded-full border px-5 py-2.5 text-[14.5px] font-semibold transition',
                  on
                    ? v === 'yes'
                      ? 'border-verified bg-verified text-white shadow-[0_8px_18px_-10px_rgba(90,120,50,0.8)]'
                      : 'border-ink bg-ink text-white'
                    : 'border-ink/15 bg-white text-ink/70 hover:border-ink/30 hover:text-ink',
                )}
              >
                {on ? <FiCheck className="h-4 w-4" strokeWidth={3} aria-hidden /> : null}
                {v === 'yes' ? 'Yes' : 'No'}
              </button>
            )
          })}
        </span>
      </div>
      {error ? <p className="mt-2 text-[12.5px] font-semibold text-customer">{error}</p> : null}
    </div>
  )
}

function FormGroup({ number, title, children }: { number: number; title: string; children: ReactNode }) {
  return (
    <div
      role="group"
      aria-labelledby={`join-group-${number}`}
      className={number > 1 ? "border-t border-[#EDE4D6] pt-7" : undefined}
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
  { title: 'Community Manager calls you', body: 'Within 24 hours of your application, to learn about your cooking and your kitchen.' },
  { title: 'Hygiene check & kitchen verification', body: 'We visit your home and check your kitchen against our hygiene standards.' },
  { title: 'Chef tasting & approval', body: 'A Mother Bhojan chef tastes your food and approves your menu, together with the Community Manager.' },
  { title: 'Your kitchen opens', body: 'Your kitchen goes live on the Mother Bhojan app and starts receiving orders.' },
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
              <span className="mt-0.5 block text-[13.5px] leading-relaxed text-ink/60">{s.body}</span>
            </span>
          </li>
        ))}
      </ol>
      <div className="mt-7 flex items-start gap-3 rounded-2xl bg-white p-4 ring-1 ring-ink/5">
        <FiClock className="mt-0.5 h-5 w-5 shrink-0 text-partner" aria-hidden />
        <p className="text-[13.5px] leading-relaxed text-ink/70">
          <strong className="font-semibold text-ink">A Community Manager calls within 24 hours</strong> on the mobile number you provide.
        </p>
      </div>
    </aside>
  )
}

/** Shows "98765 43210" for a 10-digit mobile number. */
const formatMobile = (m: string) => (m.length === 10 ? `${m.slice(0, 5)} ${m.slice(5)}` : m)

function ThankYou({ name, mobile, leadId }: { name: string; mobile: string; leadId: string }) {
  const first = name.split(' ')[0]
  return (
    <div className="flex flex-col items-center px-2 py-8 text-center sm:py-10" role="status">
      <span className="flex h-16 w-16 items-center justify-center rounded-full bg-verified text-white shadow-[0_14px_30px_-12px_rgba(90,120,50,0.7)]">
        <FiCheck className="h-8 w-8" strokeWidth={3} aria-hidden />
      </span>
      <p className="mt-6 text-[12px] font-semibold uppercase tracking-[0.18em] text-verified-text">Application received</p>
      <h2 className="mt-2 text-[26px] font-bold leading-tight tracking-tight text-ink sm:text-[30px]">
        Thank you{first ? `, ${first}` : ''}!
      </h2>
      <p className="mt-3 max-w-[460px] text-[16px] leading-relaxed text-ink/70">
        A Mother Bhojan Community Manager will call you within the <strong className="text-ink">next 24 hours</strong>
        {mobile ? (
          <>
            {' '}
            on <strong className="whitespace-nowrap text-ink">{formatMobile(mobile)}</strong>
          </>
        ) : null}
        .
      </p>
      <p className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#FBF3E8] px-4 py-2 text-[13px] text-ink/70">
        <FiPhoneCall className="h-4 w-4 text-partner" aria-hidden />
        Application reference <span className="font-semibold text-ink">{leadId}</span>
      </p>

      <KitchenAppDownload />

      <Button href={ROUTES.home} variant="partnerOutline" size="md" className="mt-8">
        Back to home
      </Button>
    </div>
  )
}

/** What the kitchen app does — taken from what the site already promises home chefs. */
const KITCHEN_APP_BENEFITS = [
  'Your own store: your name, your menu, your prices',
  'Receive and manage orders from families near you',
  'Sign in with the mobile number you applied with',
] as const

/**
 * Kitchen-owner app banner, styled like the customer app download popup
 * (AppDownloadContent): white, green eyebrow + yellow "Coming soon" pill,
 * benefit ticks, dark store badges and a QR card with the M logo.
 * Until `KITCHEN_APP.qr` is set the QR is a blurred sample, so nobody scans
 * their way into the wrong app.
 */
function KitchenAppDownload() {
  const live = Boolean(KITCHEN_APP.qr)
  return (
    <div className="mt-9 w-full border-t border-border-subtle pt-8 text-left">
      <div className="grid gap-8 md:grid-cols-[1fr_auto] md:items-center md:gap-10">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-[12px] font-bold uppercase tracking-[0.18em] text-verified-text">Mother Bhojan kitchen app</span>
            {!live ? (
              <span className="rounded-full bg-yellow/25 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-ink">
                Coming soon
              </span>
            ) : null}
          </div>

          <h3 className="mt-3 text-[24px] font-extrabold leading-[1.15] tracking-tight text-ink sm:text-[26px]">
            Your kitchen, <span className="text-partner">in your pocket.</span>
          </h3>

          <ul className="mt-4 space-y-2.5">
            {KITCHEN_APP_BENEFITS.map((b) => (
              <li key={b} className="flex items-start gap-2.5 text-[14.5px] leading-snug text-ink/80">
                <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-verified-pill text-verified-text">
                  <FiCheck className="h-3 w-3" strokeWidth={3} aria-hidden />
                </span>
                {b}
              </li>
            ))}
          </ul>

          <div className="mt-5 flex flex-wrap gap-3">
            <StoreBadge store="android" url={KITCHEN_APP.playStoreUrl} />
            <StoreBadge store="ios" url={KITCHEN_APP.appStoreUrl} />
          </div>
        </div>

        <div className="flex flex-col items-center">
          <div className="relative overflow-hidden rounded-[22px] border border-border-card bg-white p-4 shadow-[0_18px_40px_-18px_rgba(42,31,24,0.35)]">
            <Image
              src={KITCHEN_APP.qr ?? sampleQr}
              alt={live ? 'QR code to download the Mother Bhojan kitchen app' : ''}
              width={160}
              height={160}
              unoptimized
              className={clsx('h-40 w-40', !live && 'opacity-35 blur-[3px]')}
            />
            <span className="absolute left-1/2 top-1/2 inline-flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-[12px] bg-white p-1.5 shadow-sm">
              <Image src={mLogo} alt="" width={36} height={36} className="h-9 w-9" />
            </span>
          </div>
          <p className="mt-4 text-center text-[14px] font-bold text-ink">Scan with your phone camera</p>
          <p className="mt-1 max-w-[200px] text-center text-[12.5px] leading-snug text-ink/55">
            {live ? 'Opens the right store for your phone' : 'Available when the kitchen app launches'}
          </p>
        </div>
      </div>
    </div>
  )
}

/** Same badge style as the customer app popup. */
function StoreBadge({ store, url }: { store: 'android' | 'ios'; url: string }) {
  const Icon = store === 'android' ? FaGooglePlay : FaApple
  const name = store === 'android' ? 'Google Play' : 'App Store'
  const inner = (
    <>
      <Icon className="h-5 w-5 shrink-0" aria-hidden />
      <span className="flex flex-col items-start leading-none">
        <span className="text-[10px] font-medium tracking-wide text-white/75">
          {url ? (store === 'android' ? 'Get it on' : 'Download on the') : 'Coming soon on'}
        </span>
        <span className="mt-0.5 text-[15px] font-bold tracking-tight">{name}</span>
      </span>
    </>
  )
  const base =
    'relative inline-flex min-h-[52px] items-center gap-2.5 rounded-[12px] border border-white/10 bg-ink px-4 py-2.5 !text-white'
  return url ? (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className={clsx(base, 'shadow-[0_6px_16px_-6px_rgba(42,31,24,0.6)] transition-all duration-200 hover:-translate-y-0.5 hover:brightness-110')}
    >
      {inner}
    </a>
  ) : (
    <span className={clsx(base, 'cursor-default opacity-55')} aria-disabled>
      {inner}
    </span>
  )
}

const JoinFlow = () => {
  const [leadId, setLeadId] = useState('')
  const [source, setSource] = useState('direct')
  const [mobileError, setMobileError] = useState<string | null>(null)
  const [family, setFamily] = useState<YesNo | null>(null)
  const [familyError, setFamilyError] = useState<string | null>(null)
  const [status, setStatus] = useState<'idle' | 'sending' | 'done' | 'error'>('idle')
  const [name, setName] = useState('')
  const [mobile, setMobile] = useState('')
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
    if (!mobile) setMobileError('Please enter a 10-digit mobile number.')
    if (!family) setFamilyError('Please select Yes or No.')
    if (!mobile || !family) return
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
        family_supportive: family,
        why_join: get('why_join'),
        consent: 'yes',
      })
      setName(get('full_name'))
      setMobile(mobile)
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
              'scroll-mt-28 overflow-hidden border border-[#E6DDD0] bg-white p-6 shadow-[0_18px_40px_-28px_rgba(42,31,24,0.35)] sm:p-9',
            )}
          >
            {status === 'done' ? (
              <ThankYou name={name} mobile={mobile} leadId={leadId} />
            ) : (
              <form onSubmit={onSubmit} className="flex flex-col gap-7">
                <div className="-mx-6 -mt-6 mb-1 border-b border-[#EDE4D6] bg-[#FDFAF5] px-6 py-5 sm:-mx-9 sm:-mt-9 sm:px-9 sm:py-6">
                  <h2 className="text-[20px] font-bold tracking-tight text-ink sm:text-[22px]">Home chef application</h2>
                  <p className="mt-1 text-[13.5px] text-ink/60">
                    Takes about 2 minutes. All fields are required unless marked optional.
                  </p>
                </div>

                <FormGroup number={1} title="About you">
                  <Field label="Full name">
                    <TextInput name="full_name" placeholder="e.g. Sunita Sharma" autoComplete="name" required />
                  </Field>
                  <Field label="Mobile number" error={mobileError}>
                    <MobileInput
                      name="mobile"
                      type="tel"
                      inputMode="tel"
                      autoComplete="tel-national"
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
                  <Field label="Meals you can prepare at one time">
                    <TextInput name="orders_capacity" placeholder="e.g. 10–15" required />
                  </Field>
                  <YesNoQuestion
                    label="Is your family supportive of you running a home kitchen?"
                    value={family}
                    onChange={(v) => {
                      setFamily(v)
                      setFamilyError(null)
                    }}
                    error={familyError}
                  />
                  <div className="sm:col-span-2">
                    <Field label="Your signature dishes">
                      <TextInput name="signature_dishes" placeholder="e.g. Dal makhani, rajma chawal, aloo paratha" required />
                    </Field>
                  </div>
                  <div className="sm:col-span-2">
                    <Field label="Additional information" hint="optional">
                      <textarea name="why_join" rows={3} placeholder="e.g. your cooking experience, the days and times you can cook" className={inputClass} />
                    </Field>
                  </div>
                </FormGroup>

                <div className="flex flex-col gap-4 border-t border-[#EDE4D6] pt-7 sm:flex-row sm:items-center sm:justify-between">
                  <p className="flex items-center gap-2 text-[13px] text-ink/55">
                    <FiLock className="h-4 w-4 shrink-0" aria-hidden />
                    We use your details only to contact you about this application.
                  </p>
                  <Button
                    type="submit"
                    variant="partner"
                    size="md"
                    disabled={status === 'sending'}
                    className="inline-flex w-full shrink-0 items-center justify-center gap-2 px-8 sm:w-auto"
                  >
                    {status === 'sending' ? 'Sending…' : 'Submit application'}
                    <FiArrowRight className="h-4 w-4" aria-hidden />
                  </Button>
                </div>

                {status === 'error' ? (
                  <p role="alert" className="rounded-xl bg-customer/10 px-4 py-3 text-[13.5px] font-semibold text-customer">
                    Your application could not be sent. Please check your internet connection and try again.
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
