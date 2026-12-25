'use client'

import { usePathname } from 'next/navigation'
import { useRef } from 'react'
import type { Locale } from '@/lib/i18n'

export default function LanguageSwitcher({ locale }: { locale: Locale }) {
  const pathname = usePathname()
  const path = useRef<HTMLInputElement>(null)
  return (
    <form action="/api/language" method="post" className="language-switcher inline-flex shrink-0 items-center border border-[#D5E3EE] bg-white text-xs font-semibold text-[#52606D]" aria-label={locale === 'my' ? 'ဘာသာစကား ရွေးချယ်ရန်' : 'Choose language'} onSubmit={() => {
      if (path.current) path.current.value = window.location.pathname + window.location.search + window.location.hash
    }}>
      <input ref={path} type="hidden" name="path" value={pathname} readOnly />
      <button type="submit" name="locale" value="my" lang="my" aria-pressed={locale === 'my'} className={`min-h-10 px-2.5 transition hover:bg-[#F0F9FF] hover:text-[#0B1220] ${locale === 'my' ? 'bg-[#0B1220] text-[#67E8F9] hover:bg-[#0B1220] hover:text-[#67E8F9]' : ''}`}>မြန်မာ</button>
      <button type="submit" name="locale" value="en" lang="en" aria-pressed={locale === 'en'} className={`min-h-10 border-l border-[#D5E3EE] px-2.5 transition hover:bg-[#F0F9FF] hover:text-[#0B1220] ${locale === 'en' ? 'bg-[#0B1220] text-[#67E8F9] hover:bg-[#0B1220] hover:text-[#67E8F9]' : ''}`}>EN<span className="sr-only"> — English</span></button>
    </form>
  )
}