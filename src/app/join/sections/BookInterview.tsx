'use client'

import { useMemo, useState } from 'react'
import { FiAlertCircle } from 'react-icons/fi'
import { Button, CustomDropdown, HEADER_TO_BODY_GAP, RADIUS_CARD, Section, SectionHeader, compactAccentLine } from '@/components'
import BackButton from './BackButton'
import { JOIN_CONTENT_WIDTH } from './constants'
import JoinComplete from './JoinComplete'

const TIME_SLOTS = ['9:00 AM', '11:00 AM', '1:00 PM', '3:00 PM', '4:30 PM']

/** yyyy-mm-dd in the visitor's local time, for <input type="date"> limits. */
function isoDay(offsetDays: number): string {
  const d = new Date()
  d.setDate(d.getDate() + offsetDays)
  const pad = (n: number) => String(n).padStart(2, '0')
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`
}

type BookInterviewProps = {
  onBack: () => void
  /** Saves the finished application. Rejects when it could not be saved. */
  onSubmit: (slot: { interview_date: string; interview_time: string }) => Promise<void>
  /** Her mobile number from Step 2, shown on the app sign-in step. */
  mobile: string
}

const BookInterview = ({ onBack, onSubmit, mobile }: BookInterviewProps) => {
  const [date, setDate] = useState('')
  const [time, setTime] = useState(TIME_SLOTS[0])
  const [status, setStatus] = useState<'idle' | 'sending' | 'done' | 'error'>('idle')
  const [min, max] = useMemo(() => [isoDay(1), isoDay(14)], [])

  if (status === 'done') {
    return <JoinComplete mobile={mobile} date={date} time={time} />
  }

  return (
    <Section id="book" aria-labelledby="book-heading" className="bg-paper">
      <div className={`mx-auto ${JOIN_CONTENT_WIDTH}`}>
        <SectionHeader
          id="book-heading"
          align="center"
          eyebrow="Step 4 · Book your home interview"
          gradient="ink"
          marginBottom={HEADER_TO_BODY_GAP}
          description="Every day, 9 AM–5 PM IST. Choose any slot from tomorrow up to two weeks out."
          lines={[compactAccentLine({ text: 'Pick a time that', accent: 'suits you' })]}
        />

        <form
          onSubmit={async (event) => {
            event.preventDefault()
            setStatus('sending')
            try {
              await onSubmit({ interview_date: date, interview_time: time })
              setStatus('done')
            } catch {
              setStatus('error')
            }
          }}
          className={`border border-border-card bg-white text-left ${RADIUS_CARD} p-6 shadow-surface-md-soft sm:p-7`}
        >
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <label className="flex flex-col gap-1.5">
              <span className="text-[13px] font-bold text-ink">Pick a day</span>
              <input
                type="date"
                required
                min={min}
                max={max}
                value={date}
                onChange={(event) => setDate(event.target.value)}
                className="w-full rounded-xl border border-ink/15 bg-paper px-3.5 py-2.5 text-[14px] text-ink focus:border-partner focus:outline-none"
              />
            </label>

            <div className="flex flex-col gap-1.5">
              <span className="text-[13px] font-bold text-ink">Time (IST)</span>
              <CustomDropdown
                options={TIME_SLOTS}
                value={time}
                onChange={setTime}
                buttonClassName="w-full min-w-0"
                className="w-full"
              />
            </div>
          </div>

          <p className="mt-4 text-[12.5px] text-muted">Our team will call you to confirm your slot.</p>

          {status === 'error' ? (
            <p role="alert" className="mt-4 flex items-start gap-2 text-[13px] font-semibold text-customer">
              <FiAlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
              We couldn&apos;t send your application. Check your internet connection and tap the button again.
            </p>
          ) : null}

          <div className="mt-4 flex items-center justify-between gap-4">
            <BackButton onClick={onBack} />
            <Button
              type="submit"
              variant="partner"
              size="md"
              disabled={status === 'sending'}
              className="flex-1 justify-center"
            >
              {status === 'sending' ? 'Sending…' : 'Book my interview'}
            </Button>
          </div>
        </form>
      </div>
    </Section>
  )
}

export default BookInterview
