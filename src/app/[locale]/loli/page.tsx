import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Header from '@/components/Header'
import LoliWorkspace from '@/components/LoliWorkspace'
import { isLocale, languageAlternates, localizedPath } from '@/lib/i18n'
import { siteName, siteUrl } from '@/lib/site'

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>
}): Promise<Metadata> {
  const { locale } = await params
  if (!isLocale(locale)) return {}
  const my = locale === 'my'
  const title = my
    ? `Loli AI Assistant | ${siteName}`
    : `Loli AI Concierge | ${siteName}`
  const description = my
    ? 'Winter Arc Myanmar ရဲ့ Website၊ Mobile App နဲ့ Custom Software ဝန်ဆောင်မှုများအကြောင်း Loli AI Assistant ထံ တိုက်ရိုက်မေးမြန်းပါ။'
    : "Ask Loli, Winter Arc Myanmar's AI project concierge, about our web, mobile, and custom software services, timelines, and how to get started."

  return {
    title,
    description,
    alternates: siteUrl
      ? {
          canonical: `${siteUrl}${localizedPath(locale, '/loli')}`,
          languages: languageAlternates('/loli'),
        }
      : undefined,
  }
}

export default async function LoliPage({
  params,
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  if (!isLocale(locale)) notFound()

  return (
    <>
      <Header locale={locale} />
      <LoliWorkspace locale={locale} />
    </>
  )
}
