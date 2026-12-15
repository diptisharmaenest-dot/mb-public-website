'use client'

import { useEffect, useRef, useState } from 'react'
import { newLeadId, submitKitchenLead, type KitchenLeadFields, type KitchenLeadFiles } from '@/features/kitchenLeads'
import ApplicationForm, { type ApplicationValues } from './ApplicationForm'
import BookInterview from './BookInterview'
import JoinHero from './Hero'
import EligibilityCheck, { type EligibilityAnswers } from './EligibilityCheck'
import StepIndicator from './StepIndicator'
import Uploads, { type UploadValues } from './Uploads'

const TOTAL_STEPS = 4

type Lead = Omit<KitchenLeadFields, 'stage' | 'submitted_at'>

const JoinFlow = () => {
  const [step, setStep] = useState(1)
  const [lead, setLead] = useState<Lead>({ lead_id: '', source: 'direct' })
  const [files, setFiles] = useState<KitchenLeadFiles>({})
  const topRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    // Id and source are browser-only (random id, ?from= in the URL), so set them after mount.
    const source = new URLSearchParams(window.location.search).get('from') || 'direct'
    setLead((prev) => ({ ...prev, lead_id: newLeadId(), source }))
  }, [])

  const goTo = (next: number) => {
    setStep(Math.min(Math.max(next, 1), TOTAL_STEPS))
    topRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  const send = (fields: Lead, stage: KitchenLeadFields['stage'], withFiles: KitchenLeadFiles = {}) =>
    submitKitchenLead({ ...fields, stage, submitted_at: new Date().toISOString() }, withFiles)

  const handleEligibility = (answers: EligibilityAnswers) => {
    setLead((prev) => ({ ...prev, ...answers }))
    goTo(2)
  }

  const handleApplication = (values: ApplicationValues) => {
    const next = { ...lead, ...values }
    setLead(next)
    // Captured now so a cook who stops before the end still reaches the team.
    send(next, 'application').catch((err) => console.error('[kitchen-lead] application not saved', err))
    goTo(3)
  }

  const handleUploads = (values: UploadValues) => {
    const { kitchen_photo, self_photo, ...rest } = values
    setLead((prev) => ({ ...prev, ...rest }))
    setFiles({ kitchen_photo, self_photo })
    goTo(4)
  }

  /** Final save. Rejects if the lead could not be stored, so the step can show an error. */
  const handleBook = async (slot: { interview_date: string; interview_time: string }) => {
    const next = { ...lead, ...slot }
    setLead(next)
    await send(next, 'completed', files)
  }

  return (
    <>
      <JoinHero />
      <div ref={topRef} className="scroll-mt-24" />
      <StepIndicator activeStep={step} onStepClick={goTo} />
      {step === 1 ? <EligibilityCheck onNext={handleEligibility} initial={lead} /> : null}
      {step === 2 ? <ApplicationForm onNext={handleApplication} onBack={() => goTo(1)} initial={lead} /> : null}
      {step === 3 ? <Uploads onNext={handleUploads} onBack={() => goTo(2)} /> : null}
      {step === 4 ? <BookInterview onBack={() => goTo(3)} onSubmit={handleBook} mobile={lead.mobile ?? ''} /> : null}
    </>
  )
}

export default JoinFlow
