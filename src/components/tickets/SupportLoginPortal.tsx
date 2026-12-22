'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { localizedPath, type Locale } from '@/lib/i18n'
import { LockIcon, SERIF_FONT_STYLE } from './TicketBadges'

type PortalType = 'customer' | 'engineer'

export default function SupportLoginPortal({ locale }: { locale: Locale }) {
  const my = locale === 'my'
  const router = useRouter()

  const [portal, setPortal] = useState<PortalType>('customer')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [website, setWebsite] = useState('') // Honeypot anti-bot field
  const [showPassword, setShowPassword] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')
  const [remainingAttempts, setRemainingAttempts] = useState<number | null>(null)
  const [lockoutSec, setLockoutSec] = useState(0)

  useEffect(() => {
    if (lockoutSec <= 0) return
    const timer = setInterval(() => {
      setLockoutSec((prev) => (prev <= 1 ? 0 : prev - 1))
    }, 1000)
    return () => clearInterval(timer)
  }, [lockoutSec])

  const formatCountdown = (sec: number) => {
    const m = Math.floor(sec / 60)
    const s = sec % 60
    return `${m}:${String(s).padStart(2, '0')}`
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (submitting || lockoutSec > 0) return
    setError('')
    setSubmitting(true)

    try {
      const res = await fetch('/api/tickets/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: email.trim(),
          password,
          portal,
          website,
        }),
      })
      const data = await res.json()

      if (!res.ok) {
        setError(data.error || 'Authentication failed.')
        if (typeof data.remainingAttempts === 'number') {
          setRemainingAttempts(data.remainingAttempts)
        }
        if (typeof data.retryAfterSec === 'number' && data.retryAfterSec > 0) {
          setLockoutSec(data.retryAfterSec)
        }
        setSubmitting(false)
        return
      }

      const target =
        data.user?.role === 'engineer'
          ? localizedPath(locale, '/support/engineer')
          : localizedPath(locale, '/support/portal')
      router.push(target)
      router.refresh()
    } catch {
      setError(
        my
          ? 'ဆာဗာနှင့် ချိတ်ဆက်မရပါ။ ခဏနေမှ ထပ်စမ်းကြည့်ပါ။'
          : 'Unable to reach the server. Try again shortly.'
      )
      setSubmitting(false)
    }
  }

  return (
    <main
      id="main-content"
      style={SERIF_FONT_STYLE}
      className="fixed inset-0 flex flex-col overflow-hidden bg-[#FFFFFF] pt-16 text-[#0B1220]"
    >
      <div className="mx-auto grid h-full w-full max-w-6xl grid-cols-1 border-x border-[#D5E3EE] lg:grid-cols-12">
        {/* Left Editorial Rail: Midnight Navy Brand Panel & Dual Portal Selector */}
        <section className="flex flex-col justify-between border-b border-[#1E293B] bg-[#0B1220] px-6 py-6 text-white sm:px-10 lg:col-span-6 lg:border-b-0 lg:border-r lg:py-10">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#67E8F9]">
              Winter Arc Myanmar
            </p>
            <h1 className="mt-2 text-3xl font-normal tracking-tight text-white sm:text-4xl">
              {my ? 'Support & Tickets' : 'Support & Tickets'}
            </h1>
            <p className="mt-2 max-w-md text-sm leading-relaxed text-[#CBD5E1]">
              {my
                ? 'Customer၊ Partner များနှင့် Support Engineers များအတွက် တိုက်ရိုက်ချိတ်ဆက် ဖြေရှင်းနိုင်သော Ticket စနစ်။'
                : 'Direct correspondence and issue tracking between your team and Winter Arc Myanmar engineering.'}
            </p>

            {/* Two Portal Buttons */}
            <div className="mt-6 lg:mt-8">
              <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#38BDF8]">
                {my ? 'ဝင်ရောက်မည့် အမျိုးအစား ရွေးချယ်ပါ' : 'Select Access Desk'}
              </p>
              <div
                role="tablist"
                aria-label="Portal selection"
                className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-1"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={portal === 'customer'}
                  onClick={() => {
                    setPortal('customer')
                    setError('')
                  }}
                  className={`flex flex-col items-start border px-4 py-3.5 text-left transition ${
                    portal === 'customer'
                      ? 'border-[#38BDF8] border-l-[3px] bg-white text-[#0B1220]'
                      : 'border-[#1E293B] bg-[#111C30] text-[#CBD5E1] hover:border-[#38BDF8]/60 hover:bg-[#152238]'
                  }`}
                >
                  <span
                    className={`text-base font-bold ${
                      portal === 'customer' ? 'text-[#0B1220]' : 'text-white'
                    }`}
                  >
                    Customers &amp; Partners
                  </span>
                  <span
                    className={`mt-0.5 text-xs ${
                      portal === 'customer' ? 'text-[#475569]' : 'text-[#94A3B8]'
                    }`}
                  >
                    {my
                      ? 'Ticket အသစ်ဖွင့်ရန်၊ ဓာတ်ပုံတွဲရန်နှင့် အခြေအနေကြည့်ရန်'
                      : 'Open issues, attach screenshots, and follow engineer updates.'}
                  </span>
                </button>

                <button
                  type="button"
                  role="tab"
                  aria-selected={portal === 'engineer'}
                  onClick={() => {
                    setPortal('engineer')
                    setError('')
                  }}
                  className={`flex flex-col items-start border px-4 py-3.5 text-left transition ${
                    portal === 'engineer'
                      ? 'border-[#67E8F9] border-l-[3px] bg-[#132238] text-white'
                      : 'border-[#1E293B] bg-[#111C30] text-[#CBD5E1] hover:border-[#67E8F9]/60 hover:bg-[#152238]'
                  }`}
                >
                  <span className="text-base font-bold text-white">
                    Support Engineers
                  </span>
                  <span className="mt-0.5 text-xs text-[#94A3B8]">
                    {my
                      ? 'Ticket များကို စီမံခန့်ခွဲရန်၊ အခြေအနေပြောင်းရန်နှင့် ဖြေရှင်းရန်'
                      : 'Triage priority queues, assign owners, and resolve tickets.'}
                  </span>
                </button>
              </div>
            </div>
          </div>

          <div className="mt-4 hidden items-center justify-between border-t border-[#1E293B] pt-4 text-xs text-[#94A3B8] lg:flex">
            <span className="inline-flex items-center gap-1.5">
              <LockIcon className="h-3.5 w-3.5 text-[#67E8F9]" />
              {my
                ? 'အကောင့်အားလုံးကို Winter Arc Myanmar မှ စီစဉ်ပေးထားပါသည်။'
                : 'Provisioned access only. Rate-limited session authentication.'}
            </span>
          </div>
        </section>

        {/* Right Sign-In Desk */}
        <section className="flex flex-col justify-center bg-white px-6 py-6 sm:px-10 lg:col-span-6 lg:px-14">
          <div className="mx-auto w-full max-w-md">
            <div className="border-b border-[#D5E3EE] pb-3">
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#0284C7]">
                {portal === 'engineer' ? 'Support Engineers' : 'Customers & Partners'}
              </p>
              <h2 className="mt-1 text-2xl font-normal text-[#0B1220]">
                {my ? 'အကောင့်ဝင်ရောက်ရန်' : 'Sign in to continue'}
              </h2>
            </div>

            {error && (
              <div
                role="alert"
                className="mt-4 border border-[#DC2626]/40 border-l-[3px] border-l-[#DC2626] bg-[#FEF2F2] px-3.5 py-2.5 text-sm text-[#991B1B]"
              >
                <p>{error}</p>
                {lockoutSec > 0 && (
                  <p className="mt-1 font-mono text-xs font-semibold">
                    {my ? 'ထပ်မံကြိုးစားနိုင်မည့်အချိန်:' : 'Cooldown:'}{' '}
                    {formatCountdown(lockoutSec)}
                  </p>
                )}
                {lockoutSec === 0 && remainingAttempts !== null && remainingAttempts <= 3 && (
                  <p className="mt-1 text-xs">
                    {my
                      ? `ကျန်ရှိသော ကြိုးစားခွင့်: ${remainingAttempts}`
                      : `Attempts remaining before lockout: ${remainingAttempts}`}
                  </p>
                )}
              </div>
            )}

            <form onSubmit={handleSubmit} className="mt-5 space-y-4" autoComplete="on">
              {/* Hidden honeypot field */}
              <div className="hidden" aria-hidden="true">
                <label htmlFor="website">Website</label>
                <input
                  id="website"
                  name="website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={website}
                  onChange={(e) => setWebsite(e.target.value)}
                />
              </div>

              <div>
                <label
                  htmlFor="ticket-email"
                  className="mb-1 block text-xs font-semibold uppercase tracking-[0.08em] text-[#52606D]"
                >
                  {my ? 'အီးမေးလ်လိပ်စာ' : 'Email Address'}
                </label>
                <input
                  id="ticket-email"
                  type="email"
                  required
                  autoComplete="email"
                  placeholder={
                    portal === 'engineer' ? 'engineer@winterarc.mm' : 'partner@company.com'
                  }
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  disabled={submitting || lockoutSec > 0}
                  className="w-full border border-[#CBD5E1] bg-white px-3.5 py-2.5 text-sm text-[#0B1220] placeholder:text-[#94A3B8] focus:border-[#38BDF8] focus:outline-none disabled:bg-[#F4F9FC]"
                />
              </div>

              <div>
                <label
                  htmlFor="ticket-password"
                  className="mb-1 block text-xs font-semibold uppercase tracking-[0.08em] text-[#52606D]"
                >
                  {my ? 'စကားဝှက်' : 'Password'}
                </label>
                <div className="relative">
                  <input
                    id="ticket-password"
                    type={showPassword ? 'text' : 'password'}
                    required
                    minLength={6}
                    maxLength={128}
                    autoComplete="current-password"
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    disabled={submitting || lockoutSec > 0}
                    className="w-full border border-[#CBD5E1] bg-white px-3.5 py-2.5 pr-16 text-sm text-[#0B1220] placeholder:text-[#94A3B8] focus:border-[#38BDF8] focus:outline-none disabled:bg-[#F4F9FC]"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 px-2 py-1 text-xs text-[#52606D] hover:text-[#111827]"
                  >
                    {showPassword ? (my ? 'ဖျောက်' : 'Hide') : my ? 'ပြ' : 'Show'}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                disabled={submitting || lockoutSec > 0}
                className={`w-full px-4 py-3 text-sm font-semibold tracking-wide transition disabled:opacity-50 ${
                  portal === 'engineer'
                    ? 'bg-[#0B1220] text-[#67E8F9] hover:bg-[#132238]'
                    : 'bg-[#0B1220] text-white hover:bg-[#132238]'
                }`}
              >
                {submitting
                  ? my
                    ? 'ဝင်ရောက်နေသည်...'
                    : 'Signing in...'
                  : lockoutSec > 0
                    ? `${my ? 'ခဏစောင့်ပါ' : 'Locked'} (${formatCountdown(lockoutSec)})`
                    : portal === 'engineer'
                      ? my
                        ? 'Support Engineers သို့ ဝင်ရောက်ရန်'
                        : 'Sign in as Support Engineer'
                      : my
                        ? 'Customers & Partners သို့ ဝင်ရောက်ရန်'
                        : 'Sign in as Customer & Partner'}
              </button>
            </form>

            <div className="mt-5 flex items-center justify-between border-t border-[#D8DFE6] pt-3 text-xs text-[#52606D]">
              <span>
                {my
                  ? 'အကောင့်လိုအပ်ပါက ဆက်သွယ်ပါ။'
                  : 'Need an account provisioned?'}
              </span>
              <Link
                href={localizedPath(locale, '/#contact')}
                className="font-semibold text-[#0284C7] underline underline-offset-4 hover:text-[#0B1220]"
              >
                {my ? 'ဆက်သွယ်ရန်' : 'Contact Winter Arc'}
              </Link>
            </div>
          </div>
        </section>
      </div>
    </main>
  )
}
