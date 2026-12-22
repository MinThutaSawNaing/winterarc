'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { localizedPath, type Locale } from '@/lib/i18n'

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
          : 'Unable to reach the server. Please try again.'
      )
      setSubmitting(false)
    }
  }

  return (
    <main id="main-content" className="min-h-screen bg-slate-50/70 pt-24 pb-16">
      <div className="mx-auto max-w-xl px-4 sm:px-6">
        {/* Top intro */}
        <div className="mb-8 text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-3.5 py-1 text-xs font-semibold text-blue-700">
            <span className="h-2 w-2 rounded-full bg-blue-600" />
            {my ? 'Winter Arc Support Desk' : 'Winter Arc Support Desk'}
          </span>
          <h1 className="mt-4 font-[var(--font-display)] text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            {my ? 'အကူအညီနှင့် Ticket စနစ်' : 'Support & Ticketing Portal'}
          </h1>
          <p className="mt-2 text-sm text-slate-600">
            {my
              ? 'သင့်အကောင့်အမျိုးအစားကို ရွေးချယ်ပြီး ဝင်ရောက်ပါ။ အကောင့်အားလုံးကို Winter Arc Myanmar မှ စီစဉ်ဖန်တီးပေးထားပါသည်။'
              : 'Select your portal to sign in. All accounts are provisioned by Winter Arc Myanmar.'}
          </p>
        </div>

        {/* Two Portal Buttons */}
        <div
          role="tablist"
          aria-label="Portal selection"
          className="mb-6 grid grid-cols-1 gap-3 sm:grid-cols-2"
        >
          <button
            type="button"
            role="tab"
            aria-selected={portal === 'customer'}
            onClick={() => {
              setPortal('customer')
              setError('')
            }}
            className={`group flex flex-col items-start rounded-2xl border p-4 text-left transition ${
              portal === 'customer'
                ? 'border-blue-600 bg-white shadow-md ring-2 ring-blue-600/15'
                : 'border-slate-200 bg-white/70 hover:border-slate-300 hover:bg-white'
            }`}
          >
            <div className="flex w-full items-center justify-between">
              <span
                className={`flex h-10 w-10 items-center justify-center rounded-xl text-lg ${
                  portal === 'customer'
                    ? 'bg-blue-600 text-white'
                    : 'bg-slate-100 text-slate-600 group-hover:bg-blue-50 group-hover:text-blue-600'
                }`}
              >
                🤝
              </span>
              {portal === 'customer' && (
                <span className="rounded-full bg-blue-50 px-2.5 py-0.5 text-[11px] font-semibold text-blue-700">
                  {my ? 'ရွေးထားသည်' : 'Selected'}
                </span>
              )}
            </div>
            <span className="mt-3 text-base font-bold text-slate-900">
              {my ? 'Customers & Partners' : 'Customers & Partners'}
            </span>
            <span className="mt-0.5 text-xs text-slate-500">
              {my
                ? 'Ticket အသစ်တင်ရန်နှင့် အခြေအနေစစ်ဆေးရန်'
                : 'Submit tickets, upload screenshots & track replies'}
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
            className={`group flex flex-col items-start rounded-2xl border p-4 text-left transition ${
              portal === 'engineer'
                ? 'border-slate-900 bg-slate-900 text-white shadow-md ring-2 ring-slate-900/20'
                : 'border-slate-200 bg-white/70 hover:border-slate-300 hover:bg-white'
            }`}
          >
            <div className="flex w-full items-center justify-between">
              <span
                className={`flex h-10 w-10 items-center justify-center rounded-xl text-lg ${
                  portal === 'engineer'
                    ? 'bg-cyan-500 text-slate-950'
                    : 'bg-slate-100 text-slate-600 group-hover:bg-slate-200'
                }`}
              >
                🛠️
              </span>
              {portal === 'engineer' && (
                <span className="rounded-full bg-cyan-500/20 px-2.5 py-0.5 text-[11px] font-semibold text-cyan-300">
                  {my ? 'ရွေးထားသည်' : 'Selected'}
                </span>
              )}
            </div>
            <span
              className={`mt-3 text-base font-bold ${
                portal === 'engineer' ? 'text-white' : 'text-slate-900'
              }`}
            >
              {my ? 'Support Engineers' : 'Support Engineers'}
            </span>
            <span
              className={`mt-0.5 text-xs ${
                portal === 'engineer' ? 'text-slate-300' : 'text-slate-500'
              }`}
            >
              {my
                ? 'Ticket များကို စီမံခန့်ခွဲရန်နှင့် ဖြေရှင်းရန်'
                : 'Triage, assign, resolve tickets & manage accounts'}
            </span>
          </button>
        </div>

        {/* Login Card */}
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
          <div className="mb-5 flex items-center justify-between border-b border-slate-100 pb-4">
            <div>
              <h2 className="text-lg font-bold text-slate-900">
                {portal === 'engineer'
                  ? my
                    ? 'Support Engineers ဝင်ရောက်ရန်'
                    : 'Support Engineers Sign In'
                  : my
                    ? 'Customers & Partners ဝင်ရောက်ရန်'
                    : 'Customers & Partners Sign In'}
              </h2>
              <p className="text-xs text-slate-500">
                {my
                  ? 'Winter Arc Myanmar မှ ပေးအပ်ထားသော အီးမေးလ်နှင့် စကားဝှက်ကို ထည့်ပါ။'
                  : 'Use the credentials provided by Winter Arc Myanmar.'}
              </p>
            </div>
            <span
              className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-semibold text-emerald-700"
              title="Rate-limited & HttpOnly cookie protected"
            >
              🔒 {my ? 'လုံခြုံစိတ်ချ' : 'Protected'}
            </span>
          </div>

          {error && (
            <div
              role="alert"
              className="mb-5 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-800"
            >
              <p className="font-medium">{error}</p>
              {lockoutSec > 0 && (
                <p className="mt-1 text-xs font-semibold text-rose-700">
                  {my ? 'ထပ်မံကြိုးစားနိုင်မည့်အချိန်:' : 'Try again in:'}{' '}
                  <span className="font-mono">{formatCountdown(lockoutSec)}</span>
                </p>
              )}
              {lockoutSec === 0 && remainingAttempts !== null && remainingAttempts <= 3 && (
                <p className="mt-1 text-xs text-rose-600">
                  {my
                    ? `ကျန်ရှိသော ကြိုးစားခွင့်: ${remainingAttempts} ကြိမ်`
                    : `Remaining attempts before cooldown: ${remainingAttempts}`}
                </p>
              )}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4" autoComplete="on">
            {/* Hidden honeypot field for bot detection */}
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
                className="mb-1.5 block text-sm font-semibold text-slate-700"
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
                className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20 disabled:bg-slate-100"
              />
            </div>

            <div>
              <label
                htmlFor="ticket-password"
                className="mb-1.5 block text-sm font-semibold text-slate-700"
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
                  placeholder="••••••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  disabled={submitting || lockoutSec > 0}
                  className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 pr-16 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20 disabled:bg-slate-100"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-lg px-2 py-1 text-xs font-semibold text-slate-500 hover:bg-slate-100 hover:text-slate-800"
                >
                  {showPassword ? (my ? 'ဖျောက်' : 'Hide') : my ? 'ပြ' : 'Show'}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={submitting || lockoutSec > 0}
              className={`mt-2 flex w-full items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold text-white shadow-sm transition disabled:opacity-60 ${
                portal === 'engineer'
                  ? 'bg-slate-900 hover:bg-slate-800'
                  : 'bg-blue-600 hover:bg-blue-700'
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

          <div className="mt-6 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-4 text-xs text-slate-500">
            <span>
              {my
                ? 'အကောင့်မရှိသေးပါက Winter Arc Myanmar သို့ ဆက်သွယ်ပါ။'
                : 'Need an account? Contact Winter Arc Myanmar.'}
            </span>
            <Link
              href={localizedPath(locale, '/#contact')}
              className="font-semibold text-blue-600 hover:underline"
            >
              {my ? 'ဆက်သွယ်ရန် →' : 'Contact us →'}
            </Link>
          </div>
        </div>
      </div>
    </main>
  )
}
