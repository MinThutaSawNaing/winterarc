import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import Link from 'next/link'
import Footer from '@/components/Footer'
import Header from '@/components/Header'
import { languageAlternates, localizedPath, type Locale } from '@/lib/i18n'
import { contactDetails, siteName, siteUrl } from '@/lib/site'

type PolicyPath = '/privacy' | '/terms' | '/cookies'

type PolicySection = {
  id: string
  title: string
  content: ReactNode
}

export function policyMetadata(
  title: string,
  description: string,
  path: PolicyPath,
  locale: Locale = 'en'
): Metadata {
  const fullTitle = `${title} | ${siteName}`
  const url = `${siteUrl}${localizedPath(locale, path)}`
  const image = `${siteUrl}/opengraph-image`

  return {
    title: { absolute: fullTitle },
    description,
    alternates: { canonical: url, languages: languageAlternates(path) },
    openGraph: {
      type: 'website',
      locale: locale === 'my' ? 'my_MM' : 'en_US',
      alternateLocale: locale === 'my' ? ['en_US'] : ['my_MM'],
      siteName,
      title: fullTitle,
      description,
      url,
      images: [{ url: image, alt: siteName }],
    },
    twitter: {
      card: 'summary_large_image',
      title: fullTitle,
      description,
      images: [{ url: image, alt: siteName }],
    },
    // Next's Twitter metadata type has no URL field.
    other: { 'twitter:url': url },
  }
}

export default function PolicyPage({
  title,
  summary,
  path,
  sections,
  locale = 'en',
}: {
  title: string
  summary: string
  path: PolicyPath
  sections: PolicySection[]
  locale?: Locale
}) {
  return (
    <>
      <Header locale={locale} />

      <main id="main-content" className="mx-auto max-w-5xl px-4 pb-16 pt-28 sm:px-6 md:pb-20 md:pt-32">
        <article aria-labelledby="policy-title">
          <span className="section-label">
            {locale === 'my' ? 'Website မူဝါဒများ' : 'Website policies'}
          </span>
          <h1 id="policy-title" className="mt-4 text-4xl font-normal text-[#0B1220] sm:text-5xl">
            {title}
          </h1>
          <p className="mt-5 max-w-3xl text-base leading-8 text-[#52606D] sm:text-lg">{summary}</p>
          <p className="mt-4 font-mono text-xs text-[#64748B]">
            {locale === 'my' ? 'နောက်ဆုံးပြင်ဆင်သည့်ရက် — ' : 'Last updated: '}
            <time dateTime="2026-10-17">{locale === 'my' ? '၂၀၂၆ ခုနှစ်၊ အောက်တိုဘာလ ၁၇ ရက်' : 'October 17, 2026'}</time>
          </p>

          <nav aria-label={locale === 'my' ? 'Website မူဝါဒများ' : 'Website policies'} className="mt-8 flex flex-wrap gap-x-6 gap-y-3 border-y border-[#D5E3EE] py-4 text-sm">
            {[
              { href: '/privacy', label: locale === 'my' ? 'ကိုယ်ရေးအချက်အလက် မူဝါဒ' : 'Privacy policy' },
              { href: '/terms', label: locale === 'my' ? 'အသုံးပြုမှု စည်းကမ်းချက်များ' : 'Terms of use' },
              { href: '/cookies', label: locale === 'my' ? 'Cookie မူဝါဒ' : 'Cookie policy' },
            ].map((item) => (
              <Link
                key={item.href}
                href={localizedPath(locale, item.href)}
                aria-current={path === item.href ? 'page' : undefined}
                className={`font-semibold underline underline-offset-4 transition-colors ${
                  path === item.href
                    ? 'text-[#0B1220] decoration-[#0284C7]'
                    : 'text-[#0284C7] decoration-[#D5E3EE] hover:text-[#0B1220] hover:decoration-[#0B1220]'
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="mt-10 space-y-10">
            {sections.map((section, idx) => (
              <section key={section.id} aria-labelledby={section.id}>
                <div className="flex items-baseline gap-3">
                  <span className="font-mono text-xs font-semibold text-[#0284C7]">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <h2 id={section.id} className="text-2xl font-normal text-[#0B1220]">
                    {section.title}
                  </h2>
                </div>
                <div className="mt-4 space-y-4 leading-8 text-[#52606D] [&_a]:text-[#0284C7] [&_a]:underline [&_a]:underline-offset-4 [&_li]:pl-1 [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-6">
                  {section.content}
                </div>
              </section>
            ))}

            <section aria-labelledby="policy-contact" className="border border-[#D5E3EE] border-l-[3px] border-l-[#0284C7] bg-[#F8FAFC] p-6 sm:p-8">
              <h2 id="policy-contact" className="text-2xl font-normal text-[#0B1220]">
                {locale === 'my' ? 'မေးခွန်းများ သို့မဟုတ် တောင်းဆိုချက်များ' : 'Questions or requests'}
              </h2>
              <p className="mt-4 leading-8 text-[#52606D]">
                {locale === 'my'
                  ? `ဤမူဝါဒများနှင့် ပတ်သက်၍ မေးမြန်းလိုပါက သို့မဟုတ် ကိုယ်ရေးအချက်အလက်ဆိုင်ရာ တောင်းဆိုချက် ပြုလုပ်လိုပါက ${siteName} ထံ ဆက်သွယ်နိုင်ပါသည်။ AI Assistant အစား တိုက်ရိုက်ဆက်သွယ်ရန် နည်းလမ်းများကို အသုံးပြုနိုင်ပါသည်။`
                  : `Contact ${siteName} about these policies or a privacy request. You can use direct contact instead of the AI assistant.`}
              </p>
              <ul className="mt-4 space-y-3 break-words text-sm font-medium text-[#0284C7] [&_a]:underline [&_a]:underline-offset-4">
                <li><a href={`mailto:${contactDetails.email}`}>{contactDetails.email}</a></li>
                <li><a href={`tel:${contactDetails.phone.replace(/\s/g, '')}`}>{contactDetails.phone}</a></li>
                <li><a href={contactDetails.whatsapp}>WhatsApp</a> {locale === 'my' ? 'သို့မဟုတ်' : 'or'} <Link href={localizedPath(locale, '/#contact')}>{locale === 'my' ? 'ဆက်သွယ်နိုင်သည့် နည်းလမ်းအားလုံး' : 'all contact options'}</Link></li>
              </ul>
            </section>
          </div>
        </article>
      </main>

      <Footer locale={locale} />
    </>
  )
}