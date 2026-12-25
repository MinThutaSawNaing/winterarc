import Link from 'next/link'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { localizedPath, type Locale } from '@/lib/i18n'
import {
  faCloud,
  faGear,
  faLaptopCode,
  faMobileScreen,
} from '@fortawesome/free-solid-svg-icons'

const services = [
  {
    title: 'Web Platforms',
    slug: 'web-development',
    description:
      'Marketing sites, portals, dashboards, and custom web applications designed for clarity, performance, and maintainability.',
    outcome: 'Ideal for brand refreshes, service launches, and operational visibility.',
    icon: faLaptopCode,
  },
  {
    title: 'Mobile Products',
    slug: 'mobile-app-development',
    description:
      'Cross-platform mobile experiences with polished interaction design, practical architecture, and a release plan built around real users.',
    outcome: 'Best for teams launching customer experiences or field operations tools.',
    icon: faMobileScreen,
  },
  {
    title: 'Cloud Delivery',
    slug: 'cloud-solutions',
    description:
      'Infrastructure planning, deployment pipelines, and scalable hosting patterns that support reliable launches and healthy growth.',
    outcome: 'Useful when uptime, deployment confidence, and future scale matter early.',
    icon: faCloud,
  },
  {
    title: 'Custom Systems',
    slug: 'custom-software',
    description:
      'Internal business software shaped around workflows, reporting needs, integrations, and the way your team already operates.',
    outcome: 'A strong fit for digitizing manual processes without adding unnecessary complexity.',
    icon: faGear,
  },
]

export default function Services({ locale = 'en' }: { locale?: Locale }) {
  const my = locale === 'my'
  const translations = [
    { title: 'Web Platforms', description: 'Marketing Website၊ Customer Portal၊ Dashboard နဲ့ Custom Web App တွေကို ရှင်းလင်းမြန်ဆန်ပြီး ရေရှည်ထိန်းသိမ်းရလွယ်အောင် ဒီဇိုင်းဆွဲ တည်ဆောက်ပေးပါတယ်။', outcome: 'Brand ပုံရိပ် အသစ်ပြောင်းချင်တာ၊ ဝန်ဆောင်မှုအသစ် မိတ်ဆက်ချင်တာနဲ့ လုပ်ငန်းအခြေအနေကို တစ်နေရာတည်းမှာ မြင်ချင်တဲ့အဖွဲ့တွေအတွက် အသင့်တော်ဆုံးပါ။' },
    { title: 'Mobile Products', description: 'သုံးရချောမွေ့တဲ့ UI/UX ဒီဇိုင်း၊ လက်တွေ့ကျတဲ့ Architecture နဲ့ တကယ်သုံးမယ့်သူတွေကို အခြေခံတဲ့ Release အစီအစဉ်ပါဝင်တဲ့ Cross-platform Mobile App များ။', outcome: 'Customer သုံး App အသစ်ထုတ်ချင်တဲ့အဖွဲ့တွေ ဒါမှမဟုတ် ကွင်းဆင်းဝန်ထမ်းသုံး App လိုအပ်တဲ့ လုပ်ငန်းတွေအတွက် အသင့်တော်ဆုံးပါ။' },
    { title: 'Cloud Delivery', description: 'Launch လုပ်ချိန်မှာ စိတ်ချရပြီး လုပ်ငန်းတိုးတက်လာတာနဲ့အမျှ လိုက်ချဲ့နိုင်မယ့် Cloud Infrastructure စီမံခြင်း၊ Deployment Pipeline နဲ့ Hosting စနစ်များ။', outcome: 'စနစ်မပြတ်တောက်ဘဲ တည်ငြိမ်ဖို့၊ စိတ်ချလက်ချ Deploy လုပ်နိုင်ဖို့နဲ့ နောင်တိုးချဲ့နိုင်ဖို့ အစကတည်းက ပြင်ဆင်ချင်ချိန်မှာ အသုံးဝင်ပါတယ်။' },
    { title: 'Custom Systems', description: 'သင့်လုပ်ငန်း Workflow၊ Report လိုအပ်ချက်၊ စနစ်ချိတ်ဆက်မှုနဲ့ သင့် Team လက်ရှိအလုပ်လုပ်ပုံအတိုင်း အံဝင်ခွင်ကျ ဖန်တီးပေးတဲ့ လုပ်ငန်းတွင်းသုံး Software များ။', outcome: 'မလိုအပ်ဘဲ မရှုပ်ထွေးစေဘဲ Manual လုပ်နေရတဲ့ အလုပ်တွေကို Digital စနစ်ပြောင်းချင်တဲ့ လုပ်ငန်းတွေအတွက် အကိုက်ညီဆုံးပါ။' },
  ]
  const localizedServices = services.map((service, index) => my ? { ...service, ...translations[index] } : service)
  return (
    <section
      id="services"
      className="section-shell relative bg-white py-20 md:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-6">
            <span className="section-label">{my ? 'ဝန်ဆောင်မှုများ' : 'Services'}</span>
            <h2 className="mt-4 text-3xl font-normal tracking-tight text-[#0B1220] md:text-4xl">
              {my ? 'သုံးရလွယ်ကူတဲ့ UX နဲ့ စိတ်ချရတဲ့ လက်ရာအတွက် ဝန်ဆောင်မှုများ' : 'Capabilities that deliver sharper UX and more dependable execution.'}
            </h2>
          </div>

          <div className="border-l-[3px] border-l-[#0284C7] bg-[#F8FAFC] py-4 pl-5 pr-4 lg:col-span-6">
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#0284C7]">
              {my ? 'ပူးပေါင်းဆောင်ရွက်ပုံ' : 'Engagement approach'}
            </p>
            <p className="mt-2 text-sm leading-7 text-[#52606D]">
              {my ? 'မရှင်းမလင်းဖြစ်နေတဲ့ လိုအပ်ချက်တွေနဲ့ သုံးရခက်တဲ့ UI တွေအစား စနစ်တကျစီစဉ်ထားပြီး နောင်တိုးချဲ့လို့ရကာ သင့်လုပ်ငန်းပုံရိပ်ကို မြှင့်တင်ပေးမယ့် Software ဖြစ်လာအောင် ကူညီပေးပါတယ်။' : <>We help teams move from fragmented requirements and unclear interfaces
              toward software that feels deliberate, scalable, and ready to represent
              the business well.</>}
            </p>
          </div>
        </div>

        <div className="mt-12 grid border border-[#D5E3EE] bg-white md:grid-cols-2 xl:grid-cols-4 [&>*]:border-b [&>*]:border-[#D5E3EE] md:[&>*:nth-child(odd)]:border-r xl:[&>*]:border-b-0 xl:[&>*:not(:last-child)]:border-r">
          {localizedServices.map((service, idx) => (
            <article
              key={service.title}
              className="group flex flex-col p-6 transition-colors hover:bg-[#F0F9FF]"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs font-semibold text-[#0284C7]">
                  0{idx + 1}
                </span>
                <span className="flex h-9 w-9 items-center justify-center border border-[#D5E3EE] bg-[#F8FAFC] text-sm text-[#0B1220] transition-colors group-hover:border-[#0284C7] group-hover:bg-[#0B1220] group-hover:text-[#67E8F9]">
                  <FontAwesomeIcon icon={service.icon} />
                </span>
              </div>

              <h3 className="mt-5 text-xl font-semibold tracking-tight text-[#0B1220]">
                {service.title}
              </h3>

              <p className="mt-3 text-sm leading-7 text-[#52606D]">
                {service.description}
              </p>

              <div className="mt-6 h-px w-full bg-[#E2E8F0]" />
              <p className="mt-4 text-xs font-medium leading-6 text-[#0B1220] sm:text-sm">
                {service.outcome}
              </p>
              <Link
                href={localizedPath(locale, `/services/${service.slug}`)}
                className="mt-auto inline-flex min-h-11 items-center gap-2 pt-5 text-xs font-semibold uppercase tracking-[0.08em] text-[#0284C7] underline underline-offset-4 transition-colors hover:text-[#0B1220]"
              >
                {my ? `${service.title} အကြောင်း ကြည့်ရန်` : `Explore ${service.title.toLowerCase()}`} <span aria-hidden="true">→</span>
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
