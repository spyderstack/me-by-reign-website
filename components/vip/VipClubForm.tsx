'use client'

import { useActionState } from 'react'
import Link from 'next/link'
import { ArrowRight, CheckCircle, WarningCircle } from '@phosphor-icons/react'
import { joinVipClub, type VipClubState } from '@/app/actions/vip'

const sans = { fontFamily: "'Montserrat', sans-serif" }
const serif = { fontFamily: "'Playfair Display', serif" }

const initialState: VipClubState = { status: 'idle', message: '' }

// 16px text on phones stops iOS from zooming in when a field is tapped
const inputClass =
  'w-full bg-white/5 border border-white/20 px-4 py-3 text-base sm:text-sm text-white placeholder:text-gray-500 focus:outline-none focus:border-[#C5A059] focus:ring-1 focus:ring-[#C5A059] transition-colors disabled:opacity-50'

const labelClass = 'block mb-2 text-[10px] uppercase tracking-[0.25em] font-semibold text-gray-300'

export function VipClubForm() {
  const [state, formAction, pending] = useActionState(joinVipClub, initialState)

  if (state.status === 'success') {
    return (
      <div role="status" aria-live="polite" className="text-center py-6" id="vip-success">
        <div className="w-14 h-14 rounded-full bg-[#C5A059]/10 text-[#C5A059] flex items-center justify-center mx-auto mb-5">
          <CheckCircle size={32} weight="fill" />
        </div>
        <h2 className="text-2xl sm:text-3xl text-white mb-3" style={serif}>
          You&apos;re on the list! 💛
        </h2>
        <p className="text-gray-300 text-sm leading-relaxed max-w-sm mx-auto mb-8" style={sans}>
          {state.message}
        </p>
        <Link
          href="/catalog"
          className="group inline-flex items-center gap-3 bg-[#C5A059] text-white px-8 py-4 uppercase tracking-widest text-xs font-semibold hover:bg-white hover:text-black transition-colors duration-300"
          style={sans}
        >
          Shop the Collection
          <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform duration-200" />
        </Link>
      </div>
    )
  }

  const values = state.values

  return (
    <form action={formAction} className="space-y-5" id="vip-form" style={sans}>
      {/* Hidden from people; bots that fill it in are quietly ignored */}
      <div className="absolute -left-[9999px] h-0 w-0 overflow-hidden" aria-hidden="true">
        <label htmlFor="vip-website">Leave this field empty</label>
        <input type="text" id="vip-website" name="website" tabIndex={-1} autoComplete="off" />
      </div>

      <div>
        <label htmlFor="vip-name" className={labelClass}>
          Name <span className="normal-case tracking-normal text-gray-500 font-normal">(optional)</span>
        </label>
        <input
          id="vip-name"
          name="name"
          type="text"
          autoComplete="name"
          maxLength={100}
          defaultValue={values?.name}
          disabled={pending}
          className={inputClass}
        />
      </div>

      <div>
        <label htmlFor="vip-email" className={labelClass}>
          Email
        </label>
        <input
          id="vip-email"
          name="email"
          type="email"
          autoComplete="email"
          required
          maxLength={254}
          placeholder="you@example.com"
          defaultValue={values?.email}
          disabled={pending}
          className={inputClass}
        />
      </div>

      <div>
        <label htmlFor="vip-phone" className={labelClass}>
          Phone
        </label>
        <input
          id="vip-phone"
          name="phone"
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          required
          maxLength={30}
          placeholder="(555) 123-4567"
          defaultValue={values?.phone}
          disabled={pending}
          className={inputClass}
        />
      </div>

      <div>
        <label htmlFor="vip-feedback" className={labelClass}>
          Feedback <span className="normal-case tracking-normal text-gray-500 font-normal">(optional)</span>
        </label>
        <textarea
          id="vip-feedback"
          name="feedback"
          rows={4}
          maxLength={2000}
          placeholder="What do you love? What would you like to see next?"
          defaultValue={values?.feedback}
          disabled={pending}
          className={`${inputClass} resize-y`}
        />
      </div>

      <div className="flex items-start gap-3">
        <input
          id="vip-consent"
          name="consent"
          type="checkbox"
          required
          defaultChecked={values?.consent}
          disabled={pending}
          className="mt-0.5 h-4 w-4 shrink-0 accent-[#C5A059] cursor-pointer disabled:opacity-50"
        />
        <label htmlFor="vip-consent" className="text-xs text-gray-400 leading-relaxed cursor-pointer select-none">
          I agree to receive emails and texts from ME byREIGN about sales, new products, and special
          offers. I can opt out anytime.
        </label>
      </div>

      {state.status === 'error' && (
        <div role="alert" className="flex items-start gap-2 text-rose-400 text-sm" id="vip-error">
          <WarningCircle size={18} className="shrink-0 mt-0.5" />
          <span>{state.message}</span>
        </div>
      )}

      <button
        type="submit"
        disabled={pending}
        className="group w-full flex items-center justify-center gap-3 bg-[#C5A059] text-white px-8 py-4 uppercase tracking-widest text-xs font-bold hover:bg-white hover:text-black transition-colors duration-300 disabled:opacity-60 disabled:cursor-wait"
        id="vip-submit"
      >
        {pending ? (
          <>
            <span className="inline-block h-4 w-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
            Joining…
          </>
        ) : (
          <>
            Join the VIP Club
            <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform duration-200" />
          </>
        )}
      </button>
    </form>
  )
}
