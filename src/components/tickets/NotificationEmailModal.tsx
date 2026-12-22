'use client'

import { useEffect, useState } from 'react'
import type { Locale } from '@/lib/i18n'
import { CloseIcon } from './TicketBadges'

export default function NotificationEmailModal({
  open,
  onClose,
  locale = 'en',
  initialEmail = '',
  initialEnabled = false,
  onUpdated,
}: {
  open: boolean
  onClose: () => void
  locale?: Locale
  initialEmail?: string
  initialEnabled?: boolean
  onUpdated?: (email: string, enabled: boolean) => void
}) {
  const my = locale === 'my'

  const [currentEmail, setCurrentEmail] = useState(initialEmail)
  const [enabled, setEnabled] = useState(initialEnabled)
  const [step, setStep] = useState<'view' | 'email' | 'otp'>(
    initialEnabled && initialEmail ? 'view' : 'email'
  )
  const [inputEmail, setInputEmail] = useState('')
  const [otpCode, setOtpCode] = useState('')
  const [sendingOtp, setSendingOtp] = useState(false)
  const [verifying, setVerifying] = useState(false)
  const [removing, setRemoving] = useState(false)
  const [cooldownSec, setCooldownSec] = useState(0)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  useEffect(() => {
    if (!open) return
    setError('')
    setSuccess('')
    setOtpCode('')
    fetch('/api/tickets/notifications', { cache: 'no-store' })
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (!data) return
        const email = data.notifyEmail || ''
        const isOn = Boolean(data.notifyEnabled && email)
        setCurrentEmail(email)
        setEnabled(isOn)
        setStep(isOn ? 'view' : 'email')
        setInputEmail('')
      })
      .catch(() => {})
  }, [open])

  useEffect(() => {
    if (cooldownSec <= 0) return
    const timer = setInterval(() => {
      setCooldownSec((prev) => (prev <= 1 ? 0 : prev - 1))
    }, 1000)
    return () => clearInterval(timer)
  }, [cooldownSec])

  if (!open) return null

  const handleRequestOtp = async (e: React.FormEvent) => {
    e.preventDefault()
    if (sendingOtp || cooldownSec > 0) return
    setError('')
    setSuccess('')
    setSendingOtp(true)

    try {
      const res = await fetch('/api/tickets/notifications/request-otp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: inputEmail.trim() }),
      })
      const data = await res.json()
      if (!res.ok) {
        setError(data.error || 'Could not send verification code.')
        if (typeof data.retryAfterSec === 'number') {
          setCooldownSec(data.retryAfterSec)
        }
        setSendingOtp(false)
        return
      }
      setStep('otp')
      setOtpCode('')
      setCooldownSec(60)
      setSuccess(
        my
          ? `${data.email} သို့ ဂဏန်း ၆ လုံးပါ အတည်ပြုကုဒ် ပို့လိုက်ပါပြီ။`
          : `A 6-digit verification code has been sent to ${data.email}.`
      )
    } catch {
      setError('Network error while sending verification code.')
    } finally {
      setSendingOtp(false)
    }
  }

  const handleVerifyOtp = async (e: React.FormEvent) => {
    e.preventDefault()
    if (verifying) return
    setError('')
    setSuccess('')
    setVerifying(true)

    try {
      const res = await fetch('/api/tickets/notifications/verify-otp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ code: otpCode.trim() }),
      })
      const data = await res.json()
      if (!res.ok) {
        setError(data.error || 'Verification failed.')
        setVerifying(false)
        return
      }
      setCurrentEmail(data.notifyEmail)
      setEnabled(true)
      setStep('view')
      setInputEmail('')
      setOtpCode('')
      setSuccess(
        my
          ? 'အီးမေးလ်အတည်ပြုပြီးပါပြီ။ Ticket အပ်ဒိတ်တိုင်း အီးမေးလ်ဖြင့် အကြောင်းကြားပေးပါမည်။'
          : 'Email verified. You will now receive email notifications on ticket updates.'
      )
      onUpdated?.(data.notifyEmail, true)
    } catch {
      setError('Network error while verifying code.')
    } finally {
      setVerifying(false)
    }
  }

  const handleDisable = async () => {
    if (removing) return
    setRemoving(true)
    setError('')
    setSuccess('')
    try {
      const res = await fetch('/api/tickets/notifications', { method: 'DELETE' })
      if (res.ok) {
        setCurrentEmail('')
        setEnabled(false)
        setInputEmail('')
        setStep('email')
        setSuccess(
          my
            ? 'အီးမေးလ်အကြောင်းကြားချက်ကို ပိတ်လိုက်ပါပြီ။'
            : 'Email notifications disabled.'
        )
        onUpdated?.('', false)
      }
    } finally {
      setRemoving(false)
    }
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-[95] flex items-center justify-center bg-[#0B1220]/70 p-4"
    >
      <div className="w-full max-w-md border border-[#D5E3EE] bg-white p-6 text-[#0B1220] shadow-xl">
        <div className="flex items-center justify-between border-b border-[#D5E3EE] pb-3">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#0284C7]">
              Push Notifications
            </p>
            <h2 className="mt-0.5 text-xl font-bold text-[#0B1220]">
              {enabled && step === 'view'
                ? my
                  ? 'အီးမေးလ်အကြောင်းကြားချက်'
                  : 'Email Push Notifications'
                : enabled
                  ? my
                    ? 'လက်ရှိအီးမေးလ် ပြောင်းလဲရန်'
                    : 'Change Current Email'
                  : my
                    ? 'အီးမေးလ်အကြောင်းကြားချက် ထည့်ရန်'
                    : 'Add Email for Push Notifications'}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="p-1 text-[#52606D] hover:text-[#0B1220]"
          >
            <CloseIcon />
          </button>
        </div>

        {/* Active verified email banner (limit: 1 email per user) */}
        {enabled && currentEmail && (
          <div className="mt-4 flex items-center justify-between gap-2 border border-[#38BDF8] border-l-[3px] border-l-[#0B1220] bg-[#F4F9FC] px-3.5 py-2.5 text-xs">
            <div className="min-w-0">
              <p className="font-semibold uppercase tracking-[0.08em] text-[#0284C7]">
                {my ? 'အတည်ပြုပြီး အီးမေးလ် (၁ ခုသာ)' : 'Verified Notification Email'}
              </p>
              <p className="truncate font-mono text-sm font-bold text-[#0B1220]">
                {currentEmail}
              </p>
            </div>
            <button
              type="button"
              disabled={removing}
              onClick={handleDisable}
              className="shrink-0 border border-[#DC2626]/40 bg-white px-2.5 py-1 text-[11px] font-semibold text-[#991B1B] hover:bg-[#FEF2F2]"
            >
              {removing ? 'Removing...' : my ? 'ပိတ်ရန်' : 'Disable'}
            </button>
          </div>
        )}

        {error && (
          <div className="mt-3 border border-[#DC2626]/40 bg-[#FEF2F2] px-3 py-2 text-xs text-[#991B1B]">
            {error}
          </div>
        )}
        {success && (
          <div className="mt-3 border border-[#059669]/40 bg-[#ECFDF5] px-3 py-2 text-xs text-[#065F46]">
            {success}
          </div>
        )}

        {step === 'view' && enabled ? (
          <div className="mt-4 space-y-4">
            <p className="text-xs leading-relaxed text-[#52606D]">
              {my
                ? 'အကောင့်တစ်ခုလျှင် အကြောင်းကြားချက်အီးမေးလ် ၁ ခုသာ ထည့်သွင်းနိုင်ပါသည်။ အခြားအီးမေးလ်သို့ ပြောင်းလဲလိုပါက အောက်ပါခလုတ်ကို နှိပ်ပါ။'
                : 'Each account supports one verified notification email. Ticket updates and replies are sent automatically to the address above.'}
            </p>
            <div className="flex items-center justify-end gap-2 border-t border-[#D5E3EE] pt-3">
              <button
                type="button"
                onClick={onClose}
                className="border border-[#CBD5E1] px-4 py-2 text-xs font-semibold text-[#0B1220] hover:bg-[#F4F9FC]"
              >
                {my ? 'ပိတ်ရန်' : 'Close'}
              </button>
              <button
                type="button"
                onClick={() => {
                  setError('')
                  setSuccess('')
                  setInputEmail('')
                  setStep('email')
                }}
                className="bg-[#0B1220] px-5 py-2 text-xs font-semibold text-[#67E8F9] hover:bg-[#132238]"
              >
                {my ? 'လက်ရှိအီးမေးလ် ပြောင်းရန်' : 'Change Current Email'}
              </button>
            </div>
          </div>
        ) : step === 'email' ? (
          <form onSubmit={handleRequestOtp} className="mt-4 space-y-3.5">
            <p className="text-xs leading-relaxed text-[#52606D]">
              {enabled
                ? my
                  ? 'အီးမေးလ်အသစ်ကို ထည့်ပြီး ဂဏန်း ၆ လုံးကုဒ်ဖြင့် အတည်ပြုပါ။ အတည်ပြုပြီးပါက လက်ရှိအီးမေးလ်ကို အစားထိုးသွားပါမည်။'
                  : 'Enter your new notification email address. Verifying the 6-digit code will replace your current notification email.'
                : my
                  ? 'Ticket အသစ်၊ ပြန်ကြားချက်နှင့် အခြေအနေပြောင်းလဲမှုတိုင်းကို အီးမေးလ်ဖြင့် ချက်ချင်းလက်ခံရယူရန် အီးမေးလ် ၁ ခုထည့်ပြီး ဂဏန်း ၆ လုံးကုဒ်ဖြင့် အတည်ပြုပါ။'
                  : 'Receive instant email updates whenever a ticket is created, replied to, or updated. Each account supports one verified email.'}
            </p>
            <div>
              <label className="mb-1 block text-xs font-semibold uppercase tracking-[0.06em] text-[#52606D]">
                {enabled
                  ? my
                    ? 'အီးမေးလ်အသစ်'
                    : 'New Notification Email Address'
                  : my
                    ? 'အကြောင်းကြားချက်လက်ခံမည့် အီးမေးလ်'
                    : 'Notification Email Address'}{' '}
                *
              </label>
              <input
                type="email"
                required
                placeholder="you@company.com"
                value={inputEmail}
                onChange={(e) => setInputEmail(e.target.value)}
                className="w-full border border-[#CBD5E1] px-3 py-2 text-sm text-[#0B1220] focus:border-[#38BDF8] focus:outline-none"
              />
            </div>

            <div className="flex items-center justify-end gap-2 border-t border-[#D5E3EE] pt-3">
              <button
                type="button"
                onClick={() => {
                  if (enabled) {
                    setError('')
                    setSuccess('')
                    setStep('view')
                  } else {
                    onClose()
                  }
                }}
                className="border border-[#CBD5E1] px-4 py-2 text-xs font-semibold text-[#0B1220] hover:bg-[#F4F9FC]"
              >
                {enabled ? (my ? 'ပယ်ဖျက်ရန်' : 'Cancel') : my ? 'ပိတ်ရန်' : 'Close'}
              </button>
              <button
                type="submit"
                disabled={sendingOtp || cooldownSec > 0}
                className="bg-[#0B1220] px-5 py-2 text-xs font-semibold text-[#67E8F9] hover:bg-[#132238] disabled:opacity-50"
              >
                {sendingOtp
                  ? my
                    ? 'ကုဒ်ပို့နေသည်...'
                    : 'Sending Code...'
                  : cooldownSec > 0
                    ? `Wait ${cooldownSec}s`
                    : my
                      ? 'ဂဏန်း ၆ လုံးကုဒ်ပို့ရန်'
                      : 'Send 6-Digit Code'}
              </button>
            </div>
          </form>
        ) : (
          <form onSubmit={handleVerifyOtp} className="mt-4 space-y-3.5">
            <div>
              <label className="mb-1 block text-xs font-semibold uppercase tracking-[0.06em] text-[#52606D]">
                {my ? 'ဂဏန်း ၆ လုံး အတည်ပြုကုဒ်' : '6-Digit Verification Code'} *
              </label>
              <input
                type="text"
                inputMode="numeric"
                pattern="[0-9\s]{6,7}"
                maxLength={7}
                required
                autoFocus
                placeholder="123456"
                value={otpCode}
                onChange={(e) => setOtpCode(e.target.value.replace(/[^0-9\s]/g, ''))}
                className="w-full border border-[#38BDF8] bg-[#F4F9FC] px-3 py-2.5 text-center font-mono text-2xl font-bold tracking-[0.35em] text-[#0B1220] focus:outline-none"
              />
              <p className="mt-1.5 text-[11px] text-[#52606D]">
                {my
                  ? `ကုဒ်သည် ၁၀ မိနစ်အတွင်း သက်တမ်းကုန်ဆုံးပါမည်။ (${inputEmail})`
                  : `Code expires in 10 minutes. Sent to ${inputEmail}.`}
              </p>
            </div>

            <div className="flex items-center justify-between border-t border-[#D5E3EE] pt-3">
              <button
                type="button"
                onClick={() => {
                  setStep('email')
                  setError('')
                  setSuccess('')
                }}
                className="text-xs font-semibold text-[#0284C7] underline underline-offset-2"
              >
                {my ? 'အီးမေးလ်ပြန်ပြင်ရန်' : 'Change Email'}
              </button>
              <button
                type="submit"
                disabled={verifying || otpCode.replace(/\s+/g, '').length !== 6}
                className="bg-[#0B1220] px-5 py-2 text-xs font-semibold text-[#67E8F9] hover:bg-[#132238] disabled:opacity-50"
              >
                {verifying
                  ? my
                    ? 'စစ်ဆေးနေသည်...'
                    : 'Verifying...'
                  : my
                    ? 'အတည်ပြုပြီး ဖွင့်ရန်'
                    : 'Verify & Enable'}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  )
}
