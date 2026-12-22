import type { Metadata } from 'next'
import { notFound, redirect } from 'next/navigation'
import Header from '@/components/Header'
import EngineerPortal from '@/components/tickets/EngineerPortal'
import { isLocale, localizedPath } from '@/lib/i18n'
import { getSessionUser } from '@/lib/tickets/auth'

export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: 'Support & Tickets — Support Engineers | Winter Arc Myanmar',
  robots: { index: false, follow: false },
}

export default async function EngineerSupportPortalPage({
  params,
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  if (!isLocale(locale)) notFound()

  const user = await getSessionUser()
  if (!user) {
    redirect(localizedPath(locale, '/support'))
  }
  if (user.role !== 'engineer') {
    redirect(localizedPath(locale, '/support/portal'))
  }

  return (
    <>
      <Header locale={locale} />
      <EngineerPortal locale={locale} user={user} />
    </>
  )
}
