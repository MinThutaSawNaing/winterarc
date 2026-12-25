import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import Footer from '@/components/Footer'
import Header from '@/components/Header'
import { getServices, services } from '@/lib/services'
import { isLocale, languageAlternates, localizedPath } from '@/lib/i18n'
import { siteName, siteUrl } from '@/lib/site'

type ServicePageProps = { params: Promise<{ locale: string; slug: string }> }

export const dynamicParams = false

export function generateStaticParams() {
  return services.map(({ slug }) => ({ slug }))
}

export async function generateMetadata({ params }: ServicePageProps): Promise<Metadata> {
  const { locale, slug } = await params
  if (!isLocale(locale)) notFound()
  const service = getServices(locale).find((item) => item.slug === slug)
  if (!service) notFound()

  const title = locale === 'my' ? `မြန်မာနိုင်ငံအတွက် ${service.title} | ${siteName}` : `${service.title} in Myanmar | ${siteName}`
  const url = `${siteUrl}${localizedPath(locale, service.href)}`

  return {
    title,
    description: service.description,
    alternates: { canonical: url, languages: languageAlternates(service.href) },
    openGraph: {
      type: 'website',
      locale: locale === 'my' ? 'my_MM' : 'en_US',
      alternateLocale: locale === 'my' ? 'en_US' : 'my_MM',
      siteName,
      title,
      description: service.description,
      url,
      images: [{ url: `${siteUrl}/opengraph-image`, alt: siteName }],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description: service.description,
      images: [`${siteUrl}/opengraph-image`],
    },
  }
}

export default async function ServicePage({ params }: ServicePageProps) {
  const { locale, slug } = await params
  if (!isLocale(locale)) notFound()
  const services = getServices(locale)
  const t = (en: string, my: string) => locale === 'my' ? my : en
  const service = services.find((item) => item.slug === slug)
  if (!service) notFound()

  const url = `${siteUrl}${localizedPath(locale, service.href)}`
  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Service',
        inLanguage: locale,
        '@id': `${url}#service`,
        name: service.title,
        serviceType: service.title,
        description: service.description,
        url,
        provider: { '@id': `${siteUrl}/#organization` },
        areaServed: { '@type': 'Country', name: t('Myanmar', 'မြန်မာနိုင်ငံ') },
      },
      {
        '@type': 'BreadcrumbList',
        inLanguage: locale,
        '@id': `${url}#breadcrumb`,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: t('Home', 'ပင်မစာမျက်နှာ'), item: `${siteUrl}${localizedPath(locale, '/')}` },
          { '@type': 'ListItem', position: 2, name: t('Services', 'ဝန်ဆောင်မှုများ'), item: `${siteUrl}${localizedPath(locale, '/services')}` },
          { '@type': 'ListItem', position: 3, name: service.title, item: url },
        ],
      },
    ],
  }

  return (
    <>
      <Header locale={locale} />

      <main id="main-content" className="relative bg-[var(--color-bg)] pt-16">
        <script
          id="service-schema"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }}
        />
        <section className="section-shell bg-[#F8FAFC] py-12 sm:py-16 lg:py-20" aria-labelledby="service-heading">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <nav aria-label={t('Breadcrumb', 'စာမျက်နှာလမ်းကြောင်း')} className="mb-8 text-xs font-medium text-[#52606D]">
              <ol className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
                <li><Link href={localizedPath(locale, '/')} className="inline-flex min-h-10 items-center underline-offset-4 hover:text-[#0B1220] hover:underline focus-visible:outline-2 focus-visible:outline-[#0284C7]">{t('Home', 'ပင်မစာမျက်နှာ')}</Link></li>
                <li aria-hidden="true" className="text-[#94A3B8]">/</li>
                <li><Link href={localizedPath(locale, '/services')} className="inline-flex min-h-10 items-center underline-offset-4 hover:text-[#0B1220] hover:underline focus-visible:outline-2 focus-visible:outline-[#0284C7]">{t('Services', 'ဝန်ဆောင်မှုများ')}</Link></li>
                <li aria-hidden="true" className="text-[#94A3B8]">/</li>
                <li aria-current="page" className="text-[#0B1220]">{service.title}</li>
              </ol>
            </nav>
            <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
              <div className="lg:col-span-7">
                <span className="section-label">{t('Software services · Myanmar', 'Software ဝန်ဆောင်မှုများ · မြန်မာ')}</span>
                <h1 id="service-heading" className="mt-4 text-4xl font-normal leading-[1.12] tracking-tight text-[#0B1220] sm:text-5xl">{service.title}</h1>
                <p className="mt-5 max-w-2xl text-sm leading-7 text-[#52606D] sm:text-base">{service.introduction}</p>
                <Link href={localizedPath(locale, '/#contact')} className="mt-8 inline-flex min-h-12 items-center justify-center gap-3 bg-[#0B1220] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#132238] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0284C7]">
                  {t('Discuss your project', 'ပရောဂျက်အကြောင်း ဆွေးနွေးပါ')} <span aria-hidden="true">→</span>
                </Link>
              </div>
              <aside className="border border-[#D5E3EE] bg-white p-6 sm:p-7 lg:col-span-5" aria-labelledby="fit-heading">
                <h2 id="fit-heading" className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#0284C7]">{t('A good fit for', 'သင့်တော်တဲ့ လုပ်ငန်းများ')}</h2>
                <p className="mt-3 text-sm leading-7 text-[#52606D]">{service.bestFor}</p>
                <nav aria-label={t('On this page', 'ဒီစာမျက်နှာမှာ')} className="mt-6 border-t border-[#D5E3EE] pt-4">
                  <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#52606D]">{t('Explore this service', 'ဒီဝန်ဆောင်မှုအကြောင်း')}</p>
                  <ul className="grid gap-x-4 sm:grid-cols-2">
                    {[
                      { href: '#scope', label: t('Scope', 'Scope') },
                      { href: '#deliverables', label: t('Deliverables', 'ပေးအပ်မယ့်ရလဒ်များ') },
                      { href: '#prepare', label: t('What to prepare', 'ကြိုတင်ပြင်ဆင်ရန်') },
                      { href: '#process', label: t('Process', 'လုပ်ဆောင်ပုံအဆင့်ဆင့်') },
                      { href: '#faq', label: t('FAQs', 'မေးလေ့ရှိတဲ့ မေးခွန်းများ') },
                    ].map((item) => (
                      <li key={item.href}>
                        <a href={`${localizedPath(locale, service.href)}${item.href}`} className="inline-flex min-h-10 items-center text-sm font-semibold text-[#0284C7] underline-offset-4 hover:text-[#0B1220] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0284C7]">{item.label}</a>
                      </li>
                    ))}
                  </ul>
                </nav>
              </aside>
            </div>
          </div>
        </section>

        <section id="scope" className="section-shell bg-white py-16 lg:py-24" aria-labelledby="scope-heading">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <span className="section-label">{t('Scope', 'Scope')}</span>
            <h2 id="scope-heading" className="mt-4 text-3xl font-normal text-[#0B1220]">{t('What we can help you build', 'ကျွန်တော်တို့ တည်ဆောက်ပေးနိုင်တဲ့ အပိုင်းများ')}</h2>
            <p className="mt-4 max-w-2xl text-sm leading-7 text-[#52606D] sm:text-base">{t('These capabilities are a starting point for discussion. The final scope reflects your priorities, existing systems, and project constraints.', 'အောက်ပါဝန်ဆောင်မှုတွေကို အခြေခံပြီး စတင်ဆွေးနွေးနိုင်ပါတယ်။ တကယ်လုပ်ဆောင်မယ့် Scope ကိုတော့ သင့်ဦးစားပေးချက်၊ လက်ရှိစနစ်နဲ့ ပရောဂျက်ကန့်သတ်ချက်တွေအလိုက် အတူညှိနှိုင်းသတ်မှတ်ပါတယ်။')}</p>
            <div className="mt-8 grid border border-[#D5E3EE] bg-white md:grid-cols-2 [&>*]:border-b [&>*]:border-[#D5E3EE] md:[&>*:nth-child(odd)]:border-r md:[&>*:nth-last-child(-n+2)]:border-b-0">
              {service.scope.map((item, idx) => (
                <article key={item.title} className="p-6 sm:p-7">
                  <span className="font-mono text-xs font-semibold text-[#0284C7]">0{idx + 1}</span>
                  <h3 className="mt-2 text-lg font-semibold text-[#0B1220]">{item.title}</h3>
                  <p className="mt-2.5 text-sm leading-7 text-[#52606D]">{item.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section-shell bg-[#F8FAFC] py-16 lg:py-24" aria-label={t('Deliverables and preparation', 'ပေးအပ်မယ့်ရလဒ်များနှင့် ကြိုတင်ပြင်ဆင်မှု')}>
          <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:gap-12 lg:px-8">
            <div id="deliverables" className="scroll-mt-24">
              <span className="section-label">{t('Deliverables', 'ပေးအပ်မယ့်ရလဒ်များ')}</span>
              <h2 className="mt-4 text-3xl font-normal text-[#0B1220]">{t('A clear handover, not just a launch', 'Launch လုပ်ပေးရုံမက ရှင်းလင်းတဲ့ Handover')}</h2>
              <p className="mt-4 text-sm leading-7 text-[#52606D] sm:text-base">{t('The exact deliverables are agreed before work begins. A typical scope can include:', 'အလုပ်မစခင် ပေးအပ်မယ့်ရလဒ်တွေကို တိတိကျကျ သဘောတူထားပါတယ်။ ပုံမှန်အားဖြင့် အောက်ပါတို့ ပါဝင်နိုင်ပါတယ်။')}</p>
              <ul className="mt-6 divide-y divide-[#D5E3EE] border-y border-[#D5E3EE] bg-white">
                {service.deliverables.map((item, idx) => (
                  <li key={item} className="flex items-baseline gap-3.5 px-4 py-3.5 text-sm leading-6 text-[#0B1220]">
                    <span aria-hidden="true" className="font-mono text-xs font-semibold text-[#0284C7]">0{idx + 1}</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-6 border-l-[3px] border-l-[#0284C7] border border-[#D5E3EE] bg-white p-5">
                <h3 className="text-sm font-semibold text-[#0B1220]">{t('Important scope considerations', 'Scope နဲ့ပတ်သက်ပြီး သိထားသင့်တဲ့အချက်များ')}</h3>
                <p className="mt-2 text-sm leading-7 text-[#52606D]">{service.scopeNote}</p>
              </div>
            </div>
            <div id="prepare" className="scroll-mt-24 border border-[#1E293B] bg-[#0B1220] p-6 text-white sm:p-8">
              <span className="section-label section-label--dark">{t('Before we start', 'မစတင်ခင်')}</span>
              <h2 className="mt-4 text-3xl font-normal text-white">{t('What to prepare', 'ကြိုတင်ပြင်ဆင်ထားသင့်တာများ')}</h2>
              <p className="mt-4 text-sm leading-7 text-[#CBD5E1]">{t('You do not need a finished specification. The following context helps make the first conversation useful:', 'အပြီးသတ် Specification စာတမ်း ရှိထားဖို့ မလိုပါဘူး။ အောက်ပါအချက်တွေ ပြင်ဆင်လာရင် ပထမဆုံးဆွေးနွေးမှုက ပိုပြီးအကျိုးရှိစေပါတယ်။')}</p>
              <ul className="mt-6 divide-y divide-[#1E293B] border-y border-[#1E293B]">
                {service.preparation.map((item, index) => (
                  <li key={item} className="flex items-baseline gap-4 py-3.5 text-sm leading-6 text-[#E2E8F0]">
                    <span aria-hidden="true" className="font-mono text-xs font-semibold text-[#67E8F9]">0{index + 1}</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-6 text-xs leading-6 text-[#94A3B8]">{t('For your initial enquiry, use anonymized examples and avoid sending passwords, credentials, or sensitive customer data.', 'ပထမဆုံး စုံစမ်းမေးမြန်းရာမှာ ကိုယ်ရေးအချက်အလက်တွေ ဖယ်ထားတဲ့ နမူနာတွေကိုပဲ သုံးပေးပါ။ Password၊ အကောင့်အချက်အလက်နဲ့ Customer တွေရဲ့ လျှို့ဝှက်ဒေတာတွေ ထည့်မပို့ပါနဲ့နော်။')}</p>
            </div>
          </div>
        </section>

        <section id="process" className="section-shell bg-white py-16 lg:py-24" aria-labelledby="process-heading">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <span className="section-label">{t('Process', 'လုပ်ဆောင်ပုံအဆင့်ဆင့်')}</span>
            <h2 id="process-heading" className="mt-4 text-3xl font-normal text-[#0B1220]">{t('From first conversation to handover', 'ပထမဆုံးဆွေးနွေးမှုကနေ Handover အထိ')}</h2>
            <p className="mt-4 max-w-2xl text-sm leading-7 text-[#52606D] sm:text-base">{t('Review points keep decisions visible. Milestones and timing depend on the agreed scope, access to existing systems, and feedback availability.', 'အဆင့်တိုင်းမှာ အတူပြန်စစ်ဆေးသွားတာမို့ ဆုံးဖြတ်ချက်တိုင်းကို နှစ်ဖက်လုံး ရှင်းရှင်းလင်းလင်း သိနိုင်ပါတယ်။ Milestone နဲ့ ကြာချိန်ကတော့ သဘောတူထားတဲ့ Scope၊ လက်ရှိစနစ်တွေကို ဝင်ရောက်စစ်ဆေးနိုင်မှုနဲ့ Feedback ပြန်ရချိန်ပေါ် မူတည်ပါတယ်။')}</p>
            <ol className="mt-10 grid border border-[#D5E3EE] bg-white sm:grid-cols-2 lg:grid-cols-4 [&>*]:border-b [&>*]:border-[#D5E3EE] sm:[&>*:nth-child(odd)]:border-r lg:[&>*]:border-b-0 lg:[&>*:not(:last-child)]:border-r">
              {service.process.map((step, index) => (
                <li key={step.title} className="p-6">
                  <span aria-hidden="true" className="font-mono text-xs font-semibold text-[#0284C7]">0{index + 1}</span>
                  <h3 className="mt-3 text-lg font-semibold text-[#0B1220]">{step.title}</h3>
                  <p className="mt-2.5 text-sm leading-7 text-[#52606D]">{step.description}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="faq" className="section-shell bg-[#F8FAFC] py-16 lg:py-24" aria-labelledby="faq-heading">
          <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:gap-14 lg:px-8">
            <div className="lg:col-span-5">
              <span className="section-label">{t('Common questions', 'မေးလေ့ရှိတဲ့ မေးခွန်းများ')}</span>
              <h2 id="faq-heading" className="mt-4 text-3xl font-normal text-[#0B1220]">{t('Before you get started', 'မစတင်ခင် သိထားသင့်တာများ')}</h2>
              <p className="mt-4 text-sm leading-7 text-[#52606D] sm:text-base">{t('Have a question specific to your setup? Include it when you contact us so we can discuss the relevant dependencies.', 'သင့်လက်ရှိစနစ်နဲ့ ပတ်သက်ပြီး သီးသန့်မေးချင်တာ ရှိလား။ ဆက်သွယ်တဲ့အခါ ထည့်ပြောပေးရင် သက်ဆိုင်ရာအချက်တွေကို အတူဆွေးနွေးပေးနိုင်ပါတယ်။')}</p>
            </div>
            <div className="divide-y divide-[#D5E3EE] border-y border-[#D5E3EE] bg-white lg:col-span-7">
              {service.faqs.map((faq, idx) => (
                <details key={faq.question} className="group">
                  <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 text-sm font-semibold text-[#0B1220] transition-colors hover:bg-[#F0F9FF] sm:text-base [&::-webkit-details-marker]:hidden">
                    <span className="flex items-baseline gap-3.5">
                      <span className="font-mono text-xs font-semibold text-[#0284C7]">0{idx + 1}</span>
                      <span>{faq.question}</span>
                    </span>
                    <span aria-hidden="true" className="shrink-0 font-mono text-lg text-[#0284C7] group-open:hidden">+</span>
                    <span aria-hidden="true" className="hidden shrink-0 font-mono text-lg text-[#0B1220] group-open:block">−</span>
                  </summary>
                  <p className="border-t border-[#E2E8F0] bg-[#F8FAFC] px-5 py-4 pl-12 text-sm leading-7 text-[#52606D]">{faq.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section data-snow-surface="dark" className="section-shell bg-[#0B1220] py-14 text-white sm:py-16" aria-labelledby="contact-heading">
          <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-[1fr_auto] lg:items-center lg:px-8">
            <div className="max-w-2xl">
              <h2 id="contact-heading" className="text-2xl font-normal text-white sm:text-3xl">{t('Let’s define the next useful step.', 'နောက်တစ်ဆင့်အတွက် အတူစီစဉ်ကြရအောင်')}</h2>
              <p className="mt-4 text-sm leading-7 text-[#CBD5E1] sm:text-base">{t('Share what you want to build, who it is for, and the constraints we should understand. We can discuss scope and open questions from there.', 'ဘာတည်ဆောက်ချင်လဲ၊ ဘယ်သူတွေသုံးမှာလဲနဲ့ ကျွန်တော်တို့ သိထားသင့်တဲ့ ကန့်သတ်ချက်တွေကို မျှဝေပေးပါ။ အဲဒီကနေ Scope နဲ့ မရှင်းသေးတဲ့ မေးခွန်းတွေကို ဆက်ဆွေးနွေးနိုင်ပါတယ်။')}</p>
            </div>
            <Link href={localizedPath(locale, '/#contact')} className="inline-flex min-h-12 items-center justify-center gap-3 justify-self-start bg-[#38BDF8] px-6 py-3 text-sm font-bold text-[#0B1220] transition-colors hover:bg-[#67E8F9] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#38BDF8]">
              {t('Start a conversation', 'စတင်ဆွေးနွေးပါ')} <span aria-hidden="true">→</span>
            </Link>
          </div>
        </section>

        <section className="section-shell bg-white py-12 sm:py-16" aria-labelledby="related-heading">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 id="related-heading" className="text-xl font-normal text-[#0B1220]">{t('Explore other services', 'တခြားဝန်ဆောင်မှုများ ကြည့်ရန်')}</h2>
            <div className="mt-6 grid border border-[#D5E3EE] bg-white md:grid-cols-3 [&>*]:border-b [&>*]:border-[#D5E3EE] md:[&>*]:border-b-0 md:[&>*:not(:last-child)]:border-r">
              {services.filter((item) => item.slug !== service.slug).map((item) => (
                <Link key={item.slug} href={localizedPath(locale, item.href)} className="flex min-h-16 items-center justify-between gap-4 border-l-[3px] border-l-transparent p-5 text-sm font-semibold text-[#0B1220] transition-colors hover:border-l-[#0284C7] hover:bg-[#F0F9FF] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0284C7]">
                  {item.title}<span aria-hidden="true" className="font-mono text-[#0284C7]">→</span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer locale={locale} />
    </>
  )
}