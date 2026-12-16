/**
 * Kitchen-partner leads → Netlify Forms.
 *
 * Every submission lands in the Netlify dashboard (Project → Forms → "kitchen-lead"),
 * where the team can read the list and download it as CSV (opens in Excel).
 * The form's fields are declared in `public/__forms.html`; Netlify reads that file at
 * deploy time. Keep the two lists in sync: a field missing from that file is dropped.
 *
 * The /join page sends one lead (stage "completed") from a single form.
 * (Older wizard sent two rows:
 * - stage "application" after Step 2, so cooks who stop before the end are still captured;
 * "completed" after Step 4.)
 * Both rows share `lead_id`, so the team can match them.
 */

export const KITCHEN_LEAD_FORM = 'kitchen-lead'

/** The static file Netlify Forms accepts posts on (see public/__forms.html). */
const FORMS_ENDPOINT = '/__forms.html'

export type KitchenLeadStage = 'application' | 'completed'

export type KitchenLeadFields = {
  lead_id: string
  stage: KitchenLeadStage
  source: string
  submitted_at: string
  elig_age_18_plus?: string
  elig_clean_kitchen?: string
  elig_in_tricity?: string
  elig_smartphone?: string
  full_name?: string
  mobile?: string
  address?: string
  pin_code?: string
  family_supportive?: string
  orders_capacity?: string
  monthly_earning_goal?: string
  cuisine?: string
  signature_dishes?: string
  why_join?: string
  kitchen_video_file?: string
  cooking_video_file?: string
  consent?: string
  interview_date?: string
  interview_time?: string
}

export type KitchenLeadFiles = {
  kitchen_photo?: Blob | null
  self_photo?: Blob | null
}

export async function submitKitchenLead(fields: KitchenLeadFields, files: KitchenLeadFiles = {}): Promise<void> {
  const body = new FormData()
  body.append('form-name', KITCHEN_LEAD_FORM)
  for (const [key, value] of Object.entries(fields)) {
    if (value != null) body.append(key, value)
  }
  for (const [key, blob] of Object.entries(files)) {
    if (blob) body.append(key, blob, `${key}.jpg`)
  }

  // Netlify Forms only exists on a deployed site; locally the lead is just logged.
  if (process.env.NODE_ENV !== 'production') {
    console.info('[kitchen-lead] dev mode — not sent to Netlify', Object.fromEntries(body.entries()))
    return
  }

  const res = await fetch(FORMS_ENDPOINT, { method: 'POST', body })
  if (!res.ok) throw new Error(`Lead not saved (HTTP ${res.status})`)
}

/** Short readable id shared by a lead's rows, e.g. "MB-7K3QX9". */
export function newLeadId(): string {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'
  let id = ''
  for (let i = 0; i < 6; i++) id += chars[Math.floor(Math.random() * chars.length)]
  return `MB-${id}`
}

/**
 * Shrinks a photo to a small JPEG so leads stay within Netlify's upload allowance.
 * Returns null for anything that is not an image the browser can decode.
 */
export async function compressPhoto(file: File, maxSide = 1280, quality = 0.72): Promise<Blob | null> {
  if (!file.type.startsWith('image/')) return null
  try {
    const bitmap = await createImageBitmap(file)
    const scale = Math.min(1, maxSide / Math.max(bitmap.width, bitmap.height))
    const canvas = document.createElement('canvas')
    canvas.width = Math.round(bitmap.width * scale)
    canvas.height = Math.round(bitmap.height * scale)
    canvas.getContext('2d')?.drawImage(bitmap, 0, 0, canvas.width, canvas.height)
    bitmap.close()
    return await new Promise((resolve) => canvas.toBlob((b) => resolve(b), 'image/jpeg', quality))
  } catch {
    return null
  }
}
