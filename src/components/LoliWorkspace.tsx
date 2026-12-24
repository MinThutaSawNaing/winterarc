'use client'

import Image from 'next/image'
import Link from 'next/link'
import { FormEvent, KeyboardEvent, useEffect, useRef, useState } from 'react'
import { LOLI_LIMIT } from '@/lib/loli-config'
import { contactDetails } from '@/lib/site'
import { localizedPath, type Locale } from '@/lib/i18n'

type ChatRole = 'assistant' | 'user'

type ChatMessage = {
  role: ChatRole
  content: string
  createdAt?: string
}

type UsageState = {
  questionsUsed: number
  questionsRemaining: number
  limit: number
  locked: boolean
}

const copyByLocale = {
  en: {
    eyebrow: 'Winter Arc Myanmar · AI Concierge',
    title: 'Loli',
    subtitle:
      'Ask about our web, mobile, and custom software services, delivery timelines, or how to start a project with our Yangon team.',
    intro: `Hello — I'm Loli, Winter Arc Myanmar's project concierge. You have ${LOLI_LIMIT} free questions on this device to explore our services, delivery process, or next steps.`,
    quotaLabel: 'Device Quota',
    quotaLeft: (rem: number, lim: number) => `${rem} of ${lim} questions left`,
    quotaExhausted: `All ${LOLI_LIMIT} free questions used`,
    topicsHeading: 'Quick Topics',
    suggestions: [
      'What software services does Winter Arc Myanmar build?',
      'How do scope, timeline, and pricing work?',
      'How do we start a project with your team?',
      'Can you build both web and mobile apps?',
    ],
    humanHeading: 'Prefer a human?',
    humanBody: 'Talk directly with our engineering team in Yangon.',
    whatsapp: 'WhatsApp',
    email: 'Email Team',
    supportLink: 'Support & Tickets',
    privacyToggle: 'AI Privacy & Usage',
    privacyNotice:
      "Answers are AI-generated and may be inaccurate; confirm project details with our team. Messages are sent to APIFree.ai and the configured AI provider, and a 365-day cookie tracks this device's 6-question limit. Do not share confidential or sensitive data.",
    privacyLink: 'AI privacy policy',
    cookieLink: 'Cookie details',
    consentLabel:
      'I agree to send my chat messages to the AI provider and store the usage-limit cookie.',
    consentActive: 'AI chat consent active',
    consentRevoke: 'Change',
    placeholder: 'Ask about services, timelines, or starting a project...',
    blockedPlaceholder: `This device reached the ${LOLI_LIMIT}-question limit. Reach our team directly below.`,
    send: 'Send',
    sending: 'Sending',
    thinking: 'Loli is preparing a reply...',
    enterHint: 'Press Enter to send · Shift+Enter for new line',
    newChat: 'Reset Chat',
    infoButton: 'Info',
    closeInfo: 'Close',
    genericError:
      'Loli could not answer right now. Please contact our team directly via WhatsApp or email.',
    networkError:
      'Unable to reach the server right now. Please try again in a moment or contact our team directly.',
    limitReached: `This device has reached the ${LOLI_LIMIT}-question limit. Contact our team directly to continue.`,
  },
  my: {
    eyebrow: 'Winter Arc Myanmar · AI Assistant',
    title: 'Loli',
    subtitle:
      'Website၊ Mobile App နဲ့ Custom Software ဝန်ဆောင်မှုများ၊ အချိန်ကာလနဲ့ ပရောဂျက်စတင်ပုံတွေကို မေးမြန်းနိုင်ပါတယ်။',
    intro: `မင်္ဂလာပါ — Winter Arc Myanmar ရဲ့ AI Assistant Loli ပါ။ ဝန်ဆောင်မှုများ၊ အလုပ်လုပ်ပုံနဲ့ ပရောဂျက်စတင်နည်းတွေကို ဒီ Browser ကနေ မေးခွန်း ${LOLI_LIMIT} ခုအထိ အခမဲ့ မေးမြန်းနိုင်ပါတယ်။`,
    quotaLabel: 'မေးခွန်းလက်ကျန်',
    quotaLeft: (rem: number, lim: number) => `${lim} ခုထဲက ${rem} ခု ကျန်ပါသေးတယ်`,
    quotaExhausted: `အခမဲ့မေးခွန်း ${LOLI_LIMIT} ခုလုံး သုံးပြီးပါပြီ`,
    topicsHeading: 'မေးလေ့ရှိသော မေးခွန်းများ',
    suggestions: [
      'Winter Arc Myanmar က ဘာဝန်ဆောင်မှုတွေ လုပ်ပေးနိုင်လဲ။',
      'Scope၊ Timeline နဲ့ ဈေးနှုန်းကို ဘယ်လိုသတ်မှတ်လဲ။',
      'ပရောဂျက်တစ်ခု ဘယ်လိုစတင်ရမလဲ။',
      'Website ရော Mobile App ပါ တည်ဆောက်ပေးနိုင်လား။',
    ],
    humanHeading: 'Team နဲ့ တိုက်ရိုက်ဆွေးနွေးမလား။',
    humanBody: 'ရန်ကုန်ရှိ ကျွန်တော်တို့ Engineering Team နဲ့ တိုက်ရိုက်ဆက်သွယ်နိုင်ပါတယ်။',
    whatsapp: 'WhatsApp',
    email: 'Email ပို့ရန်',
    supportLink: 'အကူအညီနှင့် Ticket',
    privacyToggle: 'AI ကိုယ်ရေးအချက်အလက်',
    privacyNotice:
      'AI အဖြေတွေ မှားယွင်းနိုင်တာမို့ ပရောဂျက်အသေးစိတ်ကို Team နဲ့ အတည်ပြုပါ။ စာပို့ရင် APIFree.ai နဲ့ သတ်မှတ်ထားတဲ့ AI ဝန်ဆောင်မှုပေးသူဆီ ပို့ပေးပြီး ၃၆၅ ရက်သက်တမ်းရှိ Usage-limit Cookie သုံးပါတယ်။ လျှို့ဝှက်အချက်အလက်တွေ ထည့်မပို့ပါနဲ့။',
    privacyLink: 'AI ကိုယ်ရေးအချက်အလက် မူဝါဒ',
    cookieLink: 'Cookie အသေးစိတ်',
    consentLabel:
      'AI ဝန်ဆောင်မှုပေးသူဆီ စာပေးပို့ခြင်းနှင့် Usage-limit Cookie သုံးခြင်းကို သဘောတူပါတယ်။',
    consentActive: 'AI Chat သဘောတူညီမှု ဖွင့်ထားသည်',
    consentRevoke: 'ပြောင်းရန်',
    placeholder: 'ဝန်ဆောင်မှု၊ Timeline သို့မဟုတ် ပရောဂျက်စတင်ပုံ မေးနိုင်ပါတယ်...',
    blockedPlaceholder: `မေးခွန်း ${LOLI_LIMIT} ခု ပြည့်သွားပါပြီ။ Team ဆီ တိုက်ရိုက်ဆက်သွယ်ပေးပါ။`,
    send: 'ပို့ရန်',
    sending: 'ပို့နေသည်',
    thinking: 'Loli အဖြေပြင်ဆင်နေပါတယ်...',
    enterHint: 'Enter နှိပ်၍ ပို့ပါ · Shift+Enter ဖြင့် စာကြောင်းဆင်းပါ',
    newChat: 'အသစ်စရန်',
    infoButton: 'အသေးစိတ်',
    closeInfo: 'ပိတ်ရန်',
    genericError:
      'လောလောဆယ် Loli မဖြေပေးနိုင်သေးပါဘူး။ WhatsApp သို့မဟုတ် Email မှတစ်ဆင့် တိုက်ရိုက်ဆက်သွယ်ပေးပါ။',
    networkError:
      'Server နဲ့ ချိတ်ဆက်လို့မရသေးပါဘူး။ ခဏနေ ပြန်စမ်းကြည့်ပါ သို့မဟုတ် Team ဆီ တိုက်ရိုက်ဆက်သွယ်ပေးပါ။',
    limitReached: `ဒီ Browser အတွက် မေးခွန်း ${LOLI_LIMIT} ခု ပြည့်သွားပါပြီ။ ဆက်လက်ဆွေးနွေးရန် Team ဆီ တိုက်ရိုက်ဆက်သွယ်ပေးပါ။`,
  },
}

const fallbackUsage: UsageState = {
  questionsUsed: 0,
  questionsRemaining: LOLI_LIMIT,
  limit: LOLI_LIMIT,
  locked: false,
}

function SendArrowIcon() {
  return (
    <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden>
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M5 12h14m-6-6l6 6-6 6"
      />
    </svg>
  )
}

function QuotaMeter({
  remaining,
  limit,
  compact = false,
}: {
  remaining: number
  limit: number
  compact?: boolean
}) {
  return (
    <div
      className="flex items-center gap-1"
      aria-label={`${remaining} of ${limit} questions remaining`}
    >
      {Array.from({ length: limit }, (_, idx) => {
        const filled = idx < remaining
        return (
          <span
            key={idx}
            className={`${compact ? 'h-1.5 w-3' : 'h-1.5 flex-1'} transition-colors ${
              filled ? 'bg-[#67E8F9]' : 'bg-[#1E293B]'
            }`}
          />
        )
      })}
    </div>
  )
}

export default function LoliWorkspace({ locale = 'en' }: { locale?: Locale }) {
  const copy = copyByLocale[locale]
  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: 'assistant', content: copy.intro },
  ])
  const [input, setInput] = useState('')
  const [usage, setUsage] = useState<UsageState>(fallbackUsage)
  const [isLoading, setIsLoading] = useState(false)
  const [privacyAcknowledged, setPrivacyAcknowledged] = useState(false)
  const [consentExpanded, setConsentExpanded] = useState(true)
  const [mobileInfoOpen, setMobileInfoOpen] = useState(false)

  const bottomRef = useRef<HTMLDivElement | null>(null)
  const inputRef = useRef<HTMLTextAreaElement | null>(null)

  useEffect(() => {
    let active = true
    const loadUsage = async () => {
      try {
        const response = await fetch('/api/loli', { cache: 'no-store' })
        const data = (await response.json()) as { usage?: UsageState }
        if (active && data.usage) {
          setUsage(data.usage)
        }
      } catch {
        // Keep default fallback usage
      }
    }
    void loadUsage()
    return () => {
      active = false
    }
  }, [])

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' })
  }, [messages, isLoading])

  // Auto-resize composer textarea cleanly up to 112px
  useEffect(() => {
    const el = inputRef.current
    if (!el) return
    el.style.height = 'auto'
    el.style.height = `${Math.min(el.scrollHeight, 112)}px`
  }, [input])

  const sendMessage = async (questionText: string) => {
    const question = questionText.trim()
    if (!question || isLoading || usage.locked || !privacyAcknowledged) {
      return
    }

    const nextMessages: ChatMessage[] = [
      ...messages,
      { role: 'user', content: question },
    ]
    setMessages(nextMessages)
    setInput('')
    setIsLoading(true)

    try {
      const response = await fetch('/api/loli', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: nextMessages.slice(-6),
          privacyAcknowledged,
          locale,
        }),
      })

      const data = (await response.json()) as {
        answer?: string
        message?: string
        usage?: UsageState
      }

      if (data.usage) {
        setUsage(data.usage)
      }

      if (!response.ok) {
        const fallbackReply =
          (locale === 'en' ? data.message : undefined) || copy.genericError
        setMessages((current) => [
          ...current,
          { role: 'assistant', content: fallbackReply },
        ])
        return
      }

      const assistantReply = data.answer?.trim()
      if (assistantReply) {
        setMessages((current) => [
          ...current,
          { role: 'assistant', content: assistantReply },
        ])
      }
    } catch {
      setMessages((current) => [
        ...current,
        { role: 'assistant', content: copy.networkError },
      ])
    } finally {
      setIsLoading(false)
      inputRef.current?.focus()
    }
  }

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    void sendMessage(input)
  }

  const handleKeyDown = (event: KeyboardEvent<HTMLTextAreaElement>) => {
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault()
      void sendMessage(input)
    }
  }

  const handlePickSuggestion = (question: string) => {
    setMobileInfoOpen(false)
    if (privacyAcknowledged && !usage.locked && !isLoading) {
      void sendMessage(question)
    } else {
      setInput(question)
      setConsentExpanded(true)
      inputRef.current?.focus()
    }
  }

  const hasUserMessages = messages.some((m) => m.role === 'user')
  const isBlocked = usage.locked

  return (
    <main
      id="main-content"
      className="fixed inset-0 flex flex-col overflow-hidden bg-[#F4F9FC] pt-16 text-[#0B1220]"
    >
      {/* Mobile Top Bar (compact, single-row, zero clutter) */}
      <div className="flex shrink-0 items-center justify-between gap-3 border-b border-[#1E293B] bg-[#0B1220] px-4 py-2.5 text-white lg:hidden">
        <div className="flex min-w-0 items-center gap-2.5">
          <span className="relative h-8 w-8 shrink-0 overflow-hidden rounded-lg border border-[#38BDF8]/40 bg-[#132238]">
            <Image
              src="/images/portfolio/loli-logo.png"
              alt="Loli"
              fill
              sizes="32px"
              className="object-cover"
            />
          </span>
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <span className="font-[var(--font-display)] text-sm font-bold tracking-[-0.02em] text-white">
                {copy.title}
              </span>
              <span className="inline-flex items-center gap-1 font-mono text-[11px] text-[#67E8F9]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#67E8F9]" />
                {usage.questionsRemaining}/{usage.limit}
              </span>
            </div>
            <div className="mt-1">
              <QuotaMeter remaining={usage.questionsRemaining} limit={usage.limit} compact />
            </div>
          </div>
        </div>

        <div className="flex shrink-0 items-center gap-2">
          {hasUserMessages && (
            <button
              type="button"
              onClick={() => setMessages([{ role: 'assistant', content: copy.intro }])}
              className="border border-[#334155] bg-[#132238] px-2.5 py-1.5 text-xs font-medium text-[#CBD5E1]"
            >
              {copy.newChat}
            </button>
          )}
          <button
            type="button"
            onClick={() => setMobileInfoOpen(true)}
            className="border border-[#38BDF8]/50 bg-[#132238] px-3 py-1.5 text-xs font-semibold text-[#67E8F9]"
          >
            {copy.infoButton}
          </button>
        </div>
      </div>

      {/* Main Split Workspace */}
      <div className="flex min-h-0 flex-1 overflow-hidden">
        {/* Desktop Left Concierge Rail */}
        <aside className="hidden w-[336px] shrink-0 flex-col justify-between overflow-y-auto border-r border-[#1E293B] bg-[#0B1220] p-6 text-white lg:flex">
          <div className="space-y-6">
            {/* Identity */}
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#67E8F9]">
                {copy.eyebrow}
              </p>
              <div className="mt-3 flex items-center gap-3.5">
                <span className="relative h-12 w-12 shrink-0 overflow-hidden rounded-xl border border-[#38BDF8]/40 bg-[#132238]">
                  <Image
                    src="/images/portfolio/loli-logo.png"
                    alt="Loli AI Concierge"
                    fill
                    sizes="48px"
                    className="object-cover"
                  />
                </span>
                <div>
                  <h1 className="font-[var(--font-display)] text-2xl font-bold tracking-[-0.03em] text-white">
                    {copy.title}
                  </h1>
                  <p className="mt-0.5 flex items-center gap-1.5 text-xs text-[#94A3B8]">
                    <span className="h-2 w-2 rounded-full bg-[#67E8F9]" />
                    Online · Yangon
                  </p>
                </div>
              </div>
              <p className="mt-4 text-xs leading-6 text-[#CBD5E1]">
                {copy.subtitle}
              </p>
            </div>

            {/* Signature 6-Segment Quota Meter */}
            <div className="border border-[#1E293B] bg-[#132238]/80 p-4">
              <div className="flex items-center justify-between text-xs">
                <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#94A3B8]">
                  {copy.quotaLabel}
                </span>
                <span className="font-mono font-bold text-[#67E8F9]">
                  {String(usage.questionsRemaining).padStart(2, '0')} /{' '}
                  {String(usage.limit).padStart(2, '0')}
                </span>
              </div>
              <div className="mt-2.5">
                <QuotaMeter remaining={usage.questionsRemaining} limit={usage.limit} />
              </div>
              <p className="mt-2 text-[11px] text-[#94A3B8]">
                {isBlocked
                  ? copy.quotaExhausted
                  : copy.quotaLeft(usage.questionsRemaining, usage.limit)}
              </p>
            </div>

            {/* Curated Topics */}
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#94A3B8]">
                {copy.topicsHeading}
              </p>
              <div className="mt-2.5 space-y-1.5">
                {copy.suggestions.map((q) => (
                  <button
                    key={q}
                    type="button"
                    disabled={isBlocked || isLoading}
                    onClick={() => handlePickSuggestion(q)}
                    className="w-full border border-[#1E293B] bg-[#111C30] px-3 py-2 text-left text-xs leading-5 text-[#E2E8F0] transition hover:border-[#38BDF8]/60 hover:bg-[#132238] hover:text-white disabled:opacity-45"
                  >
                    {q}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Bottom Human Handoff & Privacy */}
          <div className="mt-6 space-y-4 border-t border-[#1E293B] pt-5">
            <div>
              <p className="text-xs font-semibold text-white">{copy.humanHeading}</p>
              <p className="mt-1 text-[11px] leading-5 text-[#94A3B8]">
                {copy.humanBody}
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                <a
                  href={contactDetails.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-[#38BDF8] px-3 py-1.5 text-xs font-bold text-[#0B1220] transition hover:bg-[#67E8F9]"
                >
                  {copy.whatsapp}
                </a>
                <a
                  href={`mailto:${contactDetails.email}`}
                  className="border border-[#334155] bg-[#132238] px-3 py-1.5 text-xs font-semibold text-white transition hover:border-[#38BDF8]"
                >
                  {copy.email}
                </a>
                <Link
                  href={localizedPath(locale, '/support')}
                  className="border border-[#334155] px-3 py-1.5 text-xs font-medium text-[#CBD5E1] transition hover:border-[#38BDF8] hover:text-white"
                >
                  {copy.supportLink}
                </Link>
              </div>
            </div>

            <div className="text-[11px] leading-5 text-[#94A3B8]">
              <p>{copy.privacyNotice}</p>
              <div className="mt-1.5 flex gap-3">
                <Link
                  href={localizedPath(locale, '/privacy#ai-assistant')}
                  className="text-[#67E8F9] underline underline-offset-2"
                >
                  {copy.privacyLink}
                </Link>
                <Link
                  href={localizedPath(locale, '/cookies')}
                  className="text-[#67E8F9] underline underline-offset-2"
                >
                  {copy.cookieLink}
                </Link>
              </div>
            </div>
          </div>
        </aside>

        {/* Right Conversation Stage */}
        <section className="flex min-h-0 flex-1 flex-col bg-[#F4F9FC]">
          {/* Desktop Thin Sub-header */}
          <div className="hidden shrink-0 items-center justify-between border-b border-[#D5E3EE] bg-white px-6 py-3 lg:flex">
            <div className="flex items-center gap-2.5 text-xs text-[#52606D]">
              <span className="h-2 w-2 rounded-full bg-[#38BDF8]" />
              <span className="font-semibold text-[#0B1220]">
                {isBlocked
                  ? copy.quotaExhausted
                  : copy.quotaLeft(usage.questionsRemaining, usage.limit)}
              </span>
            </div>
            {hasUserMessages && (
              <button
                type="button"
                onClick={() => setMessages([{ role: 'assistant', content: copy.intro }])}
                className="border border-[#CBD5E1] bg-white px-3 py-1 text-xs font-semibold text-[#0B1220] transition hover:border-[#38BDF8]"
              >
                {copy.newChat}
              </button>
            )}
          </div>

          {/* Scrollable Message Thread */}
          <div
            className="min-h-0 flex-1 overflow-y-auto px-4 py-4 sm:px-6 sm:py-6"
            role="log"
            aria-live="polite"
            aria-relevant="additions text"
          >
            <div className="mx-auto flex max-w-3xl flex-col gap-3.5">
              {messages.map((message, index) => {
                const isAssistant = message.role === 'assistant'
                return (
                  <div
                    key={`${message.role}-${index}`}
                    className={`flex items-start gap-2.5 ${
                      isAssistant ? 'justify-start' : 'justify-end'
                    }`}
                  >
                    {isAssistant && (
                      <span className="relative mt-0.5 hidden h-7 w-7 shrink-0 overflow-hidden rounded-md border border-[#D5E3EE] bg-white sm:block">
                        <Image
                          src="/images/portfolio/loli-logo.png"
                          alt=""
                          fill
                          sizes="28px"
                          className="object-cover"
                        />
                      </span>
                    )}

                    <div
                      className={`max-w-[92%] px-4 py-3 text-[15px] leading-relaxed sm:max-w-[80%] sm:text-sm sm:leading-6 ${
                        isAssistant
                          ? 'border border-[#D5E3EE] border-l-[3px] border-l-[#38BDF8] bg-white text-[#0B1220] shadow-[0_1px_2px_rgba(11,18,32,0.04)]'
                          : 'bg-[#0B1220] text-white shadow-[0_2px_6px_rgba(11,18,32,0.12)]'
                      }`}
                    >
                      <p className="whitespace-pre-wrap">{message.content}</p>
                    </div>
                  </div>
                )
              })}

              {isLoading && (
                <div className="flex items-start gap-2.5">
                  <span className="relative mt-0.5 hidden h-7 w-7 shrink-0 overflow-hidden rounded-md border border-[#D5E3EE] bg-white sm:block">
                    <Image
                      src="/images/portfolio/loli-logo.png"
                      alt=""
                      fill
                      sizes="28px"
                      className="object-cover"
                    />
                  </span>
                  <div className="inline-flex items-center gap-2 border border-[#D5E3EE] border-l-[3px] border-l-[#67E8F9] bg-white px-4 py-3 text-xs font-medium text-[#52606D]">
                    <span className="h-2 w-2 animate-pulse rounded-full bg-[#38BDF8]" />
                    {copy.thinking}
                  </div>
                </div>
              )}

              {/* Mobile-only starter suggestions (disappear after first message to maximize reading space) */}
              {!hasUserMessages && !isBlocked && (
                <div className="mt-2 grid gap-2 sm:grid-cols-2 lg:hidden">
                  {copy.suggestions.map((q) => (
                    <button
                      key={q}
                      type="button"
                      onClick={() => handlePickSuggestion(q)}
                      className="border border-[#D5E3EE] bg-white px-3.5 py-2.5 text-left text-xs font-medium leading-5 text-[#0B1220] transition active:bg-[#E0F2FE]"
                    >
                      {q}
                    </button>
                  ))}
                </div>
              )}

              {/* When quota is exhausted, show clean human handoff card right inside the thread */}
              {isBlocked && (
                <div className="mt-2 border border-[#38BDF8]/40 bg-[#0B1220] p-4 text-white">
                  <p className="text-xs font-semibold text-[#67E8F9]">
                    {copy.quotaExhausted}
                  </p>
                  <p className="mt-1 text-xs leading-5 text-[#CBD5E1]">
                    {copy.limitReached}
                  </p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    <a
                      href={contactDetails.whatsapp}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-[#38BDF8] px-3.5 py-2 text-xs font-bold text-[#0B1220]"
                    >
                      {copy.whatsapp}
                    </a>
                    <a
                      href={`mailto:${contactDetails.email}`}
                      className="border border-[#334155] bg-[#132238] px-3.5 py-2 text-xs font-semibold text-white"
                    >
                      {copy.email}
                    </a>
                  </div>
                </div>
              )}

              <div ref={bottomRef} />
            </div>
          </div>

          {/* Docked Bottom Composer */}
          <div className="shrink-0 border-t border-[#D5E3EE] bg-white px-3.5 py-2.5 pb-[calc(env(safe-area-inset-bottom)+0.65rem)] sm:px-6 sm:py-3.5">
            <div className="mx-auto max-w-3xl">
              {/* Collapsible One-Tap Consent Strip */}
              {!isBlocked && (
                <div className="mb-2">
                  {consentExpanded || !privacyAcknowledged ? (
                    <label className="flex cursor-pointer items-start gap-2.5 border border-[#D5E3EE] bg-[#F4F9FC] px-3 py-2 text-xs leading-5 text-[#0B1220]">
                      <input
                        type="checkbox"
                        checked={privacyAcknowledged}
                        disabled={isLoading}
                        onChange={(e) => {
                          const checked = e.target.checked
                          setPrivacyAcknowledged(checked)
                          if (checked) setConsentExpanded(false)
                        }}
                        className="mt-0.5 h-4 w-4 shrink-0 accent-[#0B1220]"
                      />
                      <span>
                        {copy.consentLabel}{' '}
                        <Link
                          href={localizedPath(locale, '/privacy#ai-assistant')}
                          className="font-semibold text-[#0284C7] underline underline-offset-2"
                        >
                          {copy.privacyLink}
                        </Link>
                      </span>
                    </label>
                  ) : (
                    <div className="flex items-center justify-between text-[11px] text-[#52606D]">
                      <span className="inline-flex items-center gap-1.5">
                        <span className="h-1.5 w-1.5 rounded-full bg-[#0284C7]" />
                        {copy.consentActive}
                      </span>
                      <button
                        type="button"
                        onClick={() => setConsentExpanded(true)}
                        className="font-semibold text-[#0284C7] underline underline-offset-2"
                      >
                        {copy.consentRevoke}
                      </button>
                    </div>
                  )}
                </div>
              )}

              <form onSubmit={handleSubmit} className="flex items-end gap-2">
                <label htmlFor="loli-page-input" className="sr-only">
                  {copy.placeholder}
                </label>
                <textarea
                  ref={inputRef}
                  id="loli-page-input"
                  rows={1}
                  maxLength={1200}
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={handleKeyDown}
                  disabled={isBlocked || isLoading}
                  placeholder={isBlocked ? copy.blockedPlaceholder : copy.placeholder}
                  className="max-h-28 min-h-[44px] flex-1 resize-none border border-[#CBD5E1] bg-[#F8FAFC] px-3.5 py-2.5 text-[16px] leading-5 text-[#0B1220] placeholder:text-[#64748B] focus:border-[#38BDF8] focus:bg-white focus:outline-none disabled:cursor-not-allowed disabled:opacity-60 sm:text-sm"
                />
                <button
                  type="submit"
                  disabled={
                    !input.trim() || isBlocked || isLoading || !privacyAcknowledged
                  }
                  aria-label={copy.send}
                  className="inline-flex h-[44px] shrink-0 items-center justify-center gap-1.5 bg-[#0B1220] px-4 text-xs font-bold text-[#67E8F9] transition hover:bg-[#132238] disabled:cursor-not-allowed disabled:bg-[#94A3B8] disabled:text-white"
                >
                  <span className="hidden sm:inline">
                    {isLoading ? copy.sending : copy.send}
                  </span>
                  <SendArrowIcon />
                </button>
              </form>

              <p className="mt-1.5 hidden text-[11px] text-[#64748B] sm:block">
                {copy.enterHint}
              </p>
            </div>
          </div>
        </section>
      </div>

      {/* Mobile Info & Human Handoff Drawer */}
      {mobileInfoOpen && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-[90] flex items-end bg-[#0B1220]/70 lg:hidden"
        >
          <button
            type="button"
            aria-label={copy.closeInfo}
            onClick={() => setMobileInfoOpen(false)}
            className="absolute inset-0 h-full w-full"
          />
          <div className="relative z-10 max-h-[85dvh] w-full overflow-y-auto border-t-2 border-[#38BDF8] bg-[#0B1220] p-5 pb-[calc(env(safe-area-inset-bottom)+1.25rem)] text-white">
            <div className="flex items-center justify-between border-b border-[#1E293B] pb-3">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#67E8F9]">
                  {copy.eyebrow}
                </p>
                <h2 className="font-[var(--font-display)] text-lg font-bold text-white">
                  {copy.title}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setMobileInfoOpen(false)}
                className="border border-[#334155] px-3 py-1.5 text-xs font-semibold text-[#CBD5E1]"
              >
                {copy.closeInfo}
              </button>
            </div>

            <p className="mt-3 text-xs leading-6 text-[#CBD5E1]">{copy.subtitle}</p>

            <div className="mt-4 border border-[#1E293B] bg-[#132238] p-3.5">
              <div className="flex items-center justify-between text-xs">
                <span className="text-[#94A3B8]">{copy.quotaLabel}</span>
                <span className="font-mono font-bold text-[#67E8F9]">
                  {usage.questionsRemaining} / {usage.limit}
                </span>
              </div>
              <div className="mt-2">
                <QuotaMeter remaining={usage.questionsRemaining} limit={usage.limit} />
              </div>
            </div>

            <div className="mt-4">
              <p className="text-xs font-semibold text-white">{copy.humanHeading}</p>
              <div className="mt-2.5 flex flex-wrap gap-2">
                <a
                  href={contactDetails.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-[#38BDF8] px-3.5 py-2 text-xs font-bold text-[#0B1220]"
                >
                  {copy.whatsapp}
                </a>
                <a
                  href={`mailto:${contactDetails.email}`}
                  className="border border-[#334155] bg-[#132238] px-3.5 py-2 text-xs font-semibold text-white"
                >
                  {copy.email}
                </a>
                <Link
                  href={localizedPath(locale, '/support')}
                  onClick={() => setMobileInfoOpen(false)}
                  className="border border-[#334155] px-3.5 py-2 text-xs font-medium text-[#CBD5E1]"
                >
                  {copy.supportLink}
                </Link>
              </div>
            </div>

            <div className="mt-4 border-t border-[#1E293B] pt-3 text-[11px] leading-5 text-[#94A3B8]">
              <p>{copy.privacyNotice}</p>
              <div className="mt-2 flex gap-4">
                <Link
                  href={localizedPath(locale, '/privacy#ai-assistant')}
                  onClick={() => setMobileInfoOpen(false)}
                  className="text-[#67E8F9] underline underline-offset-2"
                >
                  {copy.privacyLink}
                </Link>
                <Link
                  href={localizedPath(locale, '/cookies')}
                  onClick={() => setMobileInfoOpen(false)}
                  className="text-[#67E8F9] underline underline-offset-2"
                >
                  {copy.cookieLink}
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </main>
  )
}
