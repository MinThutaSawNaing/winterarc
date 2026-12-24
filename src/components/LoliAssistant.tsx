'use client'

import Image from 'next/image'
import Link from 'next/link'
import { localizedPath, type Locale } from '@/lib/i18n'

export default function LoliAssistant({ locale = 'en' }: { locale?: Locale }) {
  const my = locale === 'my'
  return (
    <Link
      href={localizedPath(locale, '/loli')}
      aria-label={my ? 'Loli AI Assistant စာမျက်နှာဖွင့်ရန်' : 'Open Loli AI Concierge page'}
      className="fixed bottom-4 right-4 z-40 flex items-center gap-2.5 border border-[#38BDF8]/50 bg-[#0B1220] px-3.5 py-2.5 text-left text-white shadow-[0_12px_32px_rgba(11,18,32,0.28)] transition hover:-translate-y-0.5 hover:border-[#67E8F9] hover:bg-[#132238] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#38BDF8]/30 sm:bottom-6 sm:right-6"
    >
      <span className="relative flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-md border border-[#38BDF8]/40 bg-[#132238]">
        <Image
          src="/images/portfolio/loli-logo.png"
          alt=""
          fill
          sizes="36px"
          className="object-cover"
        />
      </span>
      <span className="flex min-w-0 flex-col">
        <span className="flex items-center gap-1.5 text-xs font-bold tracking-[-0.01em] text-white sm:text-sm">
          <span className="h-1.5 w-1.5 rounded-full bg-[#67E8F9]" />
          {my ? 'Loli ကို မေးမယ်' : 'Ask Loli'}
        </span>
        <span className="text-[11px] text-[#94A3B8]">
          {my ? 'AI Assistant' : 'AI Concierge'}
        </span>
      </span>
    </Link>
  )
}
