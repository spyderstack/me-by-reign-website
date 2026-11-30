'use server'

import { headers } from 'next/headers'
import { sendVipSignupNotification } from '@/lib/email'

export interface VipClubState {
  status: 'idle' | 'success' | 'error'
  message: string
  /** What the customer typed, so the form keeps it after an error */
  values?: { name: string; email: string; phone: string; feedback: string; consent: boolean }
}

const SUCCESS_MESSAGE =
  'Thank you for your love and support! Keep an eye out for exclusive sales, new products, and special offers.'

const EMAIL_REGEX =
  /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)+$/

// ─── Rate limiting ───────────────────────────────────────────────────────────
// Stops one visitor from flooding Reign's inbox. In-memory, so it's per server
// instance: enough to slow down abuse, not a hard guarantee.
const WINDOW_MS = 10 * 60 * 1000
const MAX_SIGNUPS_PER_WINDOW = 5
const attempts = new Map<string, { count: number; resetAt: number }>()

function allowAttempt(key: string) {
  const now = Date.now()
  for (const [k, record] of attempts) if (now > record.resetAt) attempts.delete(k)

  const record = attempts.get(key)
  if (!record) {
    attempts.set(key, { count: 1, resetAt: now + WINDOW_MS })
    return true
  }
  if (record.count >= MAX_SIGNUPS_PER_WINDOW) return false
  record.count += 1
  return true
}

const text = (value: FormDataEntryValue | null) => (typeof value === 'string' ? value.trim() : '')

/**
 * VIP Club sign-up: validates the form, then emails Reign the new member's details.
 */
export async function joinVipClub(_prev: VipClubState, formData: FormData): Promise<VipClubState> {
  const values = {
    name: text(formData.get('name')).slice(0, 100),
    email: text(formData.get('email')).toLowerCase(),
    phone: text(formData.get('phone')).slice(0, 30),
    feedback: text(formData.get('feedback')).slice(0, 2000),
    consent: formData.get('consent') === 'on',
  }
  const fail = (message: string): VipClubState => ({ status: 'error', message, values })

  // Bots fill in the hidden field; pretend it worked and send nothing
  if (text(formData.get('website'))) return { status: 'success', message: SUCCESS_MESSAGE }

  if (!EMAIL_REGEX.test(values.email) || values.email.length > 254) {
    return fail('Please enter a valid email address.')
  }

  const digits = values.phone.replace(/\D/g, '')
  if (digits.length < 10 || digits.length > 15) {
    return fail('Please enter a valid phone number, including area code.')
  }

  if (!values.consent) {
    return fail('Please tick the box to agree to receive emails and texts.')
  }

  const requestHeaders = await headers()
  const ip =
    requestHeaders.get('x-forwarded-for')?.split(',')[0]?.trim() ||
    requestHeaders.get('x-real-ip') ||
    'unknown'

  if (!allowAttempt(`ip:${ip}`)) {
    return fail('Too many sign-ups from this device. Please wait a few minutes and try again.')
  }

  const result = await sendVipSignupNotification(values)
  if (!result.success) {
    return fail('Something went wrong on our end. Please try again in a moment.')
  }

  return { status: 'success', message: SUCCESS_MESSAGE }
}
