'use client'

import { useState } from 'react'
import type { InputHTMLAttributes } from 'react'
import { FiArrowRight } from 'react-icons/fi'
import { Button, HEADER_TO_BODY_GAP, Section, SectionHeader } from '@/components'
import BackButton from './BackButton'
import { JOIN_CONTENT_WIDTH } from './constants'
import YesNoToggle from './YesNoToggle'

const inputClass =
  'w-full rounded-xl border border-ink/15 bg-paper px-3.5 py-2.5 text-[14px] text-ink placeholder:text-muted focus:border-partner focus:outline-none'

type TextFieldProps = {
  label: string
  help?: string
} & InputHTMLAttributes<HTMLInputElement>

function TextField({ label, help, ...props }: TextFieldProps) {
  return (
    <label className="flex flex-col gap-1.5 text-left">
      <span className="text-[13px] font-bold text-ink">
        {label}
        {help ? <span className="ml-1.5 font-medium text-muted">— {help}</span> : null}
      </span>
      <input className={inputClass} {...props} />
    </label>
  )
}

/** Field names double as the lead-sheet column names (see public/__forms.html). */
export type ApplicationValues = {
  full_name: string
  mobile: string
  address: string
  pin_code: string
  family_supportive: 'yes' | 'no'
  orders_capacity: string
  monthly_earning_goal: string
  cuisine: string
  signature_dishes: string
  why_join: string
}

type ApplicationFormProps = {
  onNext: (values: ApplicationValues) => void
  onBack: () => void
  /** Values already entered, when she comes back to this step. */
  initial?: Partial<Record<keyof ApplicationValues, string>>
}

/** Indian mobile: 10 digits starting 6–9, optional +91 / 0 prefix. */
function normaliseMobile(raw: string): string | null {
  const digits = raw.replace(/[\s-]/g, '').replace(/^(\+?91|0)/, '')
  return /^[6-9]\d{9}$/.test(digits) ? digits : null
}

const ApplicationForm = ({ onNext, onBack, initial = {} }: ApplicationFormProps) => {
  const [familySupportive, setFamilySupportive] = useState<'yes' | 'no' | null>(
    initial.family_supportive === 'yes' || initial.family_supportive === 'no' ? initial.family_supportive : null,
  )
  const [familyError, setFamilyError] = useState(false)
  const [mobileError, setMobileError] = useState(false)

  return (
    <Section id="application" aria-labelledby="application-heading" className="bg-paper">
      <div className={`mx-auto ${JOIN_CONTENT_WIDTH}`}>
        <SectionHeader
          id="application-heading"
          align="center"
          eyebrow="Step 2 · Application form"
          gradient="ink"
          marginBottom={HEADER_TO_BODY_GAP}
          description="One thing at a time. Label above every field."
          lines={[{ text: 'Tell us about you & your cooking' }]}
        />

        <form
          onSubmit={(event) => {
            event.preventDefault()
            const data = new FormData(event.currentTarget)
            const get = (key: string) => String(data.get(key) ?? '').trim()
            const mobile = normaliseMobile(get('mobile'))
            setMobileError(!mobile)
            setFamilyError(!familySupportive)
            if (!mobile || !familySupportive) return
            onNext({
              full_name: get('full_name'),
              mobile,
              address: get('address'),
              pin_code: get('pin_code'),
              family_supportive: familySupportive,
              orders_capacity: get('orders_capacity'),
              monthly_earning_goal: get('monthly_earning_goal'),
              cuisine: get('cuisine'),
              signature_dishes: get('signature_dishes'),
              why_join: get('why_join'),
            })
          }}
          className="flex flex-col gap-5 text-left"
        >
          <TextField
            name="full_name"
            label="Full name"
            help="shown as “Chef [Name]”"
            placeholder="e.g. Sunita Sharma"
            autoComplete="name"
            defaultValue={initial.full_name}
            required
          />

          <div>
            <TextField
              name="mobile"
              type="tel"
              inputMode="tel"
              autoComplete="tel"
              label="Mobile number"
              help="on WhatsApp, so our team can reach you"
              placeholder="98765 43210"
              defaultValue={initial.mobile}
              aria-invalid={mobileError}
              onChange={() => mobileError && setMobileError(false)}
              required
            />
            {mobileError ? (
              <p className="mt-2 text-[12.5px] font-semibold text-customer">Please enter a 10-digit mobile number.</p>
            ) : null}
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <TextField
              name="address"
              label="Address & sector"
              placeholder="House, sector"
              autoComplete="street-address"
              defaultValue={initial.address}
              required
            />
            <TextField
              name="pin_code"
              label="PIN code"
              help="confirms 5 km band"
              placeholder="160055"
              inputMode="numeric"
              pattern="\d{6}"
              title="6-digit PIN code"
              autoComplete="postal-code"
              defaultValue={initial.pin_code}
              required
            />
          </div>

          <div>
            <div className="flex items-center justify-between gap-4 border-b border-border-subtle pb-4">
              <span className="text-[15px] font-semibold text-ink">
                Is your family supportive of a home kitchen?
              </span>
              <YesNoToggle
                value={familySupportive}
                onChange={(value) => {
                  setFamilySupportive(value)
                  setFamilyError(false)
                }}
              />
            </div>
            {familyError ? (
              <p className="mt-2 text-[12.5px] font-semibold text-customer">Please select Yes or No.</p>
            ) : null}
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <TextField
              name="orders_capacity"
              label="Orders you can comfortably prep at once"
              placeholder="e.g. 10–15"
              defaultValue={initial.orders_capacity}
              required
            />
            <TextField
              name="monthly_earning_goal"
              label="Monthly earning you hope for"
              placeholder="Amount in ₹"
              defaultValue={initial.monthly_earning_goal}
              required
            />
          </div>

          <TextField
            name="cuisine"
            label="Speciality cuisine"
            placeholder="e.g. North Indian vegetarian"
            defaultValue={initial.cuisine}
            required
          />
          <TextField
            name="signature_dishes"
            label="Your three signature dishes"
            placeholder="Dal makhani, rajma chawal, roti & sabzi"
            defaultValue={initial.signature_dishes}
            required
          />

          <label className="flex flex-col gap-1.5">
            <span className="text-[13px] font-bold text-ink">Why are you joining Mother Bhojan?</span>
            <textarea
              name="why_join"
              rows={4}
              placeholder="In your own words…"
              className={inputClass}
              defaultValue={initial.why_join}
              required
            />
          </label>

          <div className="mt-3 flex items-center justify-between">
            <BackButton onClick={onBack} />
            <Button type="submit" variant="partner" size="md" className="inline-flex items-center gap-2">
              Continue
              <FiArrowRight className="h-4 w-4" aria-hidden />
            </Button>
          </div>
        </form>
      </div>
    </Section>
  )
}

export default ApplicationForm
