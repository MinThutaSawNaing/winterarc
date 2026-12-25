import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import Footer from '@/components/Footer'
import Header from '@/components/Header'
import { getServices } from '@/lib/services'
import { isLocale, languageAlternates, localizedPath } from '@/lib/i18n'
import { siteName, siteUrl } from '@/lib/site'

type ServicesPageProps = { params: Promise<{ locale: string }> }

export async function generateMetadata({ params }: ServicesPageProps): Promise<Metadata> {
  const { locale } = await params
  if (!isLocale(locale)) notFound()
  const title = locale === 'my'
    ? `မြန်မာနိုင်ငံအတွက် Software ဖန်တီးရေးဝန်ဆောင်မှုများ | ${siteName}`
    : `Software Development Services in Myanmar | ${siteName}`
  const description = locale === 'my'
    ? 'Winter Arc Myanmar ရဲ့ Website၊ Mobile App၊ Cloud နဲ့ Custom Software ဝန်ဆောင်မှုတွေကို လေ့လာကြည့်ပါ။ Scope၊ ပေးအပ်မယ့်ရလဒ်တွေနဲ့ ကြိုတင်ပြင်ဆင်ထားသင့်တဲ့ အချက်တွေကို ကြည့်နိုင်ပါတယ်။'
    : 'Explore web development, mobile app development, cloud solutions, and custom software from Winter Arc Myanmar. Review scope, deliverables, and how to prepare.'
  const url = `${siteUrl}${localizedPath(locale, '/services')}`
  return {
    title,
    description,
    alternates: { canonical: url, languages: languageAlternates('/services') },
    openGraph: {
      type: 'website',
      locale: locale === 'my' ? 'my_MM' : 'en_US',
      alternateLocale: locale === 'my' ? 'en_US' : 'my_MM',
      siteName,
      title,
      description,
      url,
      images: [{ url: `${siteUrl}/opengraph-image`, alt: siteName }],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [`${siteUrl}/opengraph-image`],
    },
  }
}

export default async function ServicesPage({ params }: ServicesPageProps) {
  const { locale } = await params
  if (!isLocale(locale)) notFound()
  const services = getServices(locale)
  const t = (en: string, my: string) => locale === 'my' ? my : en
  const url = `${siteUrl}${localizedPath(locale, '/services')}`
  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      ...services.map((service) => ({
        '@type': 'Service',
        '@id': `${siteUrl}${localizedPath(locale, service.href)}#service`,
        inLanguage: locale,
        name: service.title,
        serviceType: service.title,
        description: service.description,
        url: `${siteUrl}${localizedPath(locale, service.href)}`,
        provider: { '@id': `${siteUrl}/#organization` },
        areaServed: { '@type': 'Country', name: t('Myanmar', 'မြန်မာနိုင်ငံ') },
      })),
      {
        '@type': 'BreadcrumbList',
        inLanguage: locale,
        '@id': `${url}#breadcrumb`,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: t('Home', 'ပင်မစာမျက်နှာ'), item: `${siteUrl}${localizedPath(locale, '/')}` },
          { '@type': 'ListItem', position: 2, name: t('Services', 'ဝန်ဆောင်မှုများ'), item: url },
        ],
      },
    ],
  }

  return (
    <>
      <Header locale={locale} />

      <main id="main-content" className="relative bg-[var(--color-bg)] pt-16">
        <script
          id="services-schema"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }}
        />
        <section className="section-shell bg-[#F8FAFC] py-12 sm:py-16 lg:py-20" aria-labelledby="services-heading">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <nav aria-label={t('Breadcrumb', 'စာမျက်နှာလမ်းကြောင်း')} className="mb-8 text-xs font-medium text-[#52606D]">
              <ol className="flex flex-wrap items-center gap-2.5">
                <li><Link href={localizedPath(locale, '/')} className="inline-flex min-h-10 items-center underline-offset-4 hover:text-[#0B1220] hover:underline focus-visible:outline-2 focus-visible:outline-[#0284C7]">{t('Home', 'ပင်မစာမျက်နှာ')}</Link></li>
                <li aria-hidden="true" className="text-[#94A3B8]">/</li>
                <li aria-current="page" className="text-[#0B1220]">{t('Services', 'ဝန်ဆောင်မှုများ')}</li>
              </ol>
            </nav>
            <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
              <div className="lg:col-span-7">
                <span className="section-label">{t('Software services · Myanmar', 'Software ဝန်ဆောင်မှုများ · မြန်မာ')}</span>
                <h1 id="services-heading" className="mt-4 max-w-3xl text-4xl font-normal leading-[1.12] tracking-tight text-[#0B1220] sm:text-5xl">
                  {t('The right software starts with a clear scope.', 'သင့်လုပ်ငန်းနဲ့ ကိုက်ညီတဲ့ Software အတွက် ရှင်းလင်းတဲ့ Scope ကနေ စတင်ပါ')}
                </h1>
                <p className="mt-5 max-w-2xl text-sm leading-7 text-[#52606D] sm:text-base">
                  {t('Websites, mobile apps, cloud infrastructure, and business systems. Explore what each service covers, what you can expect to receive, and what to bring to the first conversation.', 'Website၊ Mobile App၊ Cloud Infrastructure နဲ့ လုပ်ငန်းသုံးစနစ်များ။ ဝန်ဆောင်မှုတစ်ခုချင်းစီမှာ ဘာတွေပါဝင်မလဲ၊ ဘယ်ရလဒ်တွေ ရရှိမလဲနဲ့ ပထမဆုံးဆွေးနွေးမှုအတွက် ဘာတွေပြင်ဆင်လာသင့်လဲဆိုတာ ကြည့်ရှုနိုင်ပါတယ်။')}
                </p>
              </div>
              <aside className="border border-[#1E293B] bg-[#0B1220] p-6 text-white sm:p-7 lg:col-span-5" aria-label={t('Choosing a service', 'ဝန်ဆောင်မှုရွေးချယ်ခြင်း')}>
                <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#67E8F9]">{t('Start with the problem', 'ဖြေရှင်းချင်တဲ့ ပြဿနာကနေ စတင်ပါ')}</p>
                <h2 className="mt-3 text-xl font-normal text-white">{t('Not sure which service fits?', 'ဘယ်ဝန်ဆောင်မှု ရွေးရမလဲ မသေချာသေးဘူးလား။')}</h2>
                <p className="mt-3 text-sm leading-7 text-[#CBD5E1]">
                  {t('Tell us what your team or customers need to do, what is getting in the way, and which tools you already use. We can discuss the appropriate starting point before defining a project.', 'သင့် Team ဒါမှမဟုတ် Customer တွေ ဘာလုပ်ချင်တာလဲ၊ လက်ရှိ ဘာအခက်အခဲတွေ ရှိနေလဲနဲ့ ဘယ် Tool တွေ သုံးနေလဲဆိုတာ ပြောပြပေးပါ။ ပရောဂျက် Scope မသတ်မှတ်ခင် ဘယ်ကစသင့်လဲဆိုတာ အတူဆွေးနွေးပေးနိုင်ပါတယ်။')}
                </p>
                <Link href={localizedPath(locale, '/#contact')} className="mt-4 inline-flex min-h-11 items-center gap-2 text-xs font-semibold uppercase tracking-[0.08em] text-[#67E8F9] underline underline-offset-4 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#38BDF8]">
                  {t('Discuss your project', 'ပရောဂျက်အကြောင်း ဆွေးနွေးပါ')} <span aria-hidden="true">→</span>
                </Link>
              </aside>
            </div>
          </div>
        </section>

        <section className="section-shell bg-white py-16 lg:py-24" aria-labelledby="capabilities-heading">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#D5E3EE] pb-6">
              <h2 id="capabilities-heading" className="text-2xl font-normal text-[#0B1220] sm:text-3xl">{t('Explore our services', 'ကျွန်တော်တို့ရဲ့ ဝန်ဆောင်မှုများ')}</h2>
              <p className="text-sm text-[#52606D]">{t('A focused starting point. A scope shaped together.', 'ဦးစားပေးအပိုင်းကနေ စတင်ပြီး Scope ကို အတူသတ်မှတ်ကြပါမယ်။')}</p>
            </div>
            <div className="mt-8 grid border border-[#D5E3EE] bg-white md:grid-cols-2 [&>*]:border-b [&>*]:border-[#D5E3EE] md:[&>*:nth-child(odd)]:border-r md:[&>*:nth-last-child(-n+2)]:border-b-0">
              {services.map((service, index) => (
                <Link
                  key={service.slug}
                  href={localizedPath(locale, service.href)}
                  className="group flex flex-col border-l-[3px] border-l-transparent p-6 transition-colors hover:border-l-[#0284C7] hover:bg-[#F0F9FF] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0284C7] sm:p-8"
                >
                  <div className="flex items-center justify-between gap-4">
                    <span aria-hidden="true" className="font-mono text-xs font-semibold text-[#0284C7]">0{index + 1}</span>
                    <span aria-hidden="true" className="font-mono text-base text-[#52606D] transition-colors group-hover:text-[#0284C7]">↗</span>
                  </div>
                  <h3 className="mt-5 text-2xl font-normal text-[#0B1220]">{service.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-[#52606D] sm:text-base">{service.description}</p>
                  <p className="mt-5 border-t border-[#E2E8F0] pt-4 text-sm leading-7 text-[#52606D]">
                    <span className="font-semibold text-[#0B1220]">{t('A good fit for: ', 'သင့်တော်တဲ့ လုပ်ငန်းများ — ')}</span>{service.bestFor}
                  </p>
                  <span className="mt-auto inline-flex items-center gap-2 pt-5 text-xs font-semibold uppercase tracking-[0.08em] text-[#0284C7] underline underline-offset-4 group-hover:text-[#0B1220]">
                    {t('Explore scope and deliverables', 'Scope နဲ့ ပေးအပ်မယ့်ရလဒ်များ ကြည့်ရန်')} <span aria-hidden="true">→</span>
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section data-snow-surface="dark" className="section-shell bg-[#0B1220] py-14 text-white sm:py-16" aria-labelledby="contact-heading">
          <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-[1fr_auto] lg:items-center lg:px-8">
            <div className="max-w-2xl">
              <h2 id="contact-heading" className="text-2xl font-normal text-white sm:text-3xl">{t('Bring the context. We can work through the scope.', 'သင့်လုပ်ငန်းအခြေအနေကို ပြောပြပေးပါ။ Scope ကို အတူသတ်မှတ်ကြပါမယ်။')}</h2>
              <p className="mt-4 text-sm leading-7 text-[#CBD5E1] sm:text-base">
                {t('Share your goal, current setup, essential features, and any timing constraints. Deliverables, dependencies, and responsibilities are discussed before implementation begins.', 'သင့်ရည်မှန်းချက်၊ လက်ရှိစနစ်၊ မရှိမဖြစ် Feature တွေနဲ့ အချိန်ကန့်သတ်ချက်တွေကို ပြောပြပေးပါ။ အလုပ်မစခင် ပေးအပ်မယ့်ရလဒ်တွေ၊ လိုအပ်ချက်တွေနဲ့ တာဝန်ခွဲဝေမှုကို ရှင်းရှင်းလင်းလင်း ဆွေးနွေးသဘောတူပါတယ်။')}
              </p>
            </div>
            <Link href={localizedPath(locale, '/#contact')} className="inline-flex min-h-12 items-center justify-center gap-3 justify-self-start bg-[#38BDF8] px-6 py-3 text-sm font-bold text-[#0B1220] transition-colors hover:bg-[#67E8F9] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#38BDF8]">
              {t('Start a conversation', 'စတင်ဆွေးနွေးပါ')} <span aria-hidden="true">→</span>
            </Link>
          </div>
        </section>
      </main>
      <Footer locale={locale} />
    </>
  )
}