'use client'

import { useState } from 'react'
import type { Locale } from '@/lib/i18n'
import { generateStrongPassword } from '@/lib/tickets/password'
import { CloseIcon } from './TicketBadges'

export default function ChangePasswordModal({
  open,
  onClose,
  locale = 'en',
}: {
  open: boolean
  onClose: () => void
  locale?: Locale
}) {
  const my = locale === 'my'
  const [currentPassword, setCurrentPassword] = useState('')
  const [newPassword, setNewPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [showPasswords, setShowPasswords] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  if (!open) return null

  const resetForm = () => {
    setCurrentPassword('')
    setNewPassword('')
    setConfirmPassword('')
    setShowPasswords(false)
    setError('')
    setSuccess('')
  }

  const handleClose = () => {
    resetForm()
    onClose()
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (submitting) return
    setError('')
    setSuccess('')

    if (newPassword !== confirmPassword) {
      setError(
        my
          ? 'စကားဝှက်အသစ် နှစ်ခု မတူညီပါ။'
          : 'New password and confirmation do not match.'
      )
      return
    }

    setSubmitting(true)
    try {
      const res = await fetch('/api/tickets/auth/change-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ currentPassword, newPassword }),
      })
      const data = await res.json()
      if (!res.ok) {
        setError(data.error || 'Could not change password.')
        setSubmitting(false)
        return
      }
      setSuccess(
        my
          ? 'စကားဝှက်ကို အောင်မြင်စွာ ပြောင်းလဲပြီးပါပြီ။'
          : 'Password updated successfully.'
      )
      setCurrentPassword('')
      setNewPassword('')
      setConfirmPassword('')
    } catch {
      setError('Network error while updating password.')
    } finally {
      setSubmitting(false)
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
            <h2 className="text-xl font-bold text-[#0B1220]">
              {my ? 'စကားဝှက်ပြောင်းရန်' : 'Change Password'}
            </h2>
            <p className="text-xs text-[#52606D]">
              {my
                ? 'အနည်းဆုံး ၁၂ လုံး (စာလုံးကြီး/သေး၊ ဂဏန်း၊ သင်္ကေတ) ထည့်ပါ။'
                : 'Min 12 chars with uppercase, lowercase, number, and symbol.'}
            </p>
          </div>
          <button
            type="button"
            onClick={handleClose}
            aria-label="Close modal"
            className="p-1 text-[#52606D] hover:text-[#0B1220]"
          >
            <CloseIcon />
          </button>
        </div>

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

        <form onSubmit={handleSubmit} className="mt-4 space-y-3.5">
          <div>
            <label className="mb-1 block text-xs font-semibold uppercase tracking-[0.06em] text-[#52606D]">
              {my ? 'လက်ရှိစကားဝှက်' : 'Current Password'} *
            </label>
            <input
              type={showPasswords ? 'text' : 'password'}
              required
              autoComplete="current-password"
              value={currentPassword}
              onChange={(e) => setCurrentPassword(e.target.value)}
              className="w-full border border-[#CBD5E1] px-3 py-2 text-sm text-[#0B1220] focus:border-[#38BDF8] focus:outline-none"
            />
          </div>

          <div>
            <div className="mb-1 flex items-center justify-between">
              <label className="text-xs font-semibold uppercase tracking-[0.06em] text-[#52606D]">
                {my ? 'စကားဝှက်အသစ်' : 'New Password'} *
              </label>
              <button
                type="button"
                onClick={() => {
                  const pw = generateStrongPassword(16)
                  setNewPassword(pw)
                  setConfirmPassword(pw)
                  setShowPasswords(true)
                }}
                className="text-[11px] font-semibold text-[#0284C7] underline underline-offset-2"
              >
                {my ? 'အလိုအလျောက်ထုတ်ရန်' : 'Generate Strong'}
              </button>
            </div>
            <input
              type={showPasswords ? 'text' : 'password'}
              required
              minLength={12}
              maxLength={128}
              autoComplete="new-password"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              className="w-full border border-[#CBD5E1] px-3 py-2 font-mono text-sm text-[#0B1220] focus:border-[#38BDF8] focus:outline-none"
            />
          </div>

          <div>
            <label className="mb-1 block text-xs font-semibold uppercase tracking-[0.06em] text-[#52606D]">
              {my ? 'စကားဝှက်အသစ် ထပ်မံအတည်ပြုရန်' : 'Confirm New Password'} *
            </label>
            <input
              type={showPasswords ? 'text' : 'password'}
              required
              minLength={12}
              maxLength={128}
              autoComplete="new-password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              className="w-full border border-[#CBD5E1] px-3 py-2 font-mono text-sm text-[#0B1220] focus:border-[#38BDF8] focus:outline-none"
            />
          </div>

          <label className="inline-flex cursor-pointer items-center gap-2 text-xs text-[#52606D]">
            <input
              type="checkbox"
              checked={showPasswords}
              onChange={(e) => setShowPasswords(e.target.checked)}
            />
            {my ? 'စကားဝှက်များ ပြသရန်' : 'Show passwords'}
          </label>

          <div className="flex items-center justify-end gap-2 border-t border-[#D5E3EE] pt-3">
            <button
              type="button"
              onClick={handleClose}
              className="border border-[#CBD5E1] px-4 py-2 text-xs font-semibold text-[#0B1220] hover:bg-[#F4F9FC]"
            >
              {my ? 'ပိတ်ရန်' : 'Close'}
            </button>
            <button
              type="submit"
              disabled={submitting}
              className="bg-[#0B1220] px-5 py-2 text-xs font-semibold text-[#67E8F9] hover:bg-[#132238] disabled:opacity-50"
            >
              {submitting
                ? my
                  ? 'ပြောင်းနေသည်...'
                  : 'Updating...'
                : my
                  ? 'စကားဝှက်ပြောင်းရန်'
                  : 'Update Password'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
