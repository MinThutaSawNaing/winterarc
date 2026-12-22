import type { Metadata } from 'next'
import { notFound, redirect } from 'next/navigation'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import SupportLoginPortal from '@/components/tickets/SupportLoginPortal'
import { isLocale, localizedPath } from '@/lib/i18n'
import { getSessionUser } from '@/lib/tickets/auth'

export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: 'Support & Ticketing Portal | Winter Arc Myanmar',
  robots: { index: false, follow: false },
}

export default async function SupportPage({
  params,
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  if (!isLocale(locale)) notFound()

  const user = await getSessionUser()
  if (user) {
    redirect(
      localizedPath(
        locale,
        user.role === 'engineer' ? '/support/engineer' : '/support/portal'
      )
    )
  }

  return (
    <>
      <Header locale={locale} />
      <SupportLoginPortal locale={locale} />
      <Footer locale={locale} />
    </>
  )
}
