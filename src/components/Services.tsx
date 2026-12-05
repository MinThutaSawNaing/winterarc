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
    { title: 'Web Platforms', description: 'Marketing Website, Customer Portal, Dashboard နဲ့ Custom Web App များကို ရှင်းလင်းမှု၊ Performance နဲ့ Maintainability အတွက် Design ရေးဆွဲ တည်ဆောက်ပေးပါတယ်။', outcome: 'Brand Refresh လုပ်ခြင်း၊ Service အသစ် Launch လုပ်ခြင်းနဲ့ Operation ကို ရှင်းလင်းစွာ မြင်တွေ့လိုခြင်းတို့အတွက် အသင့်တော်ဆုံးပါ။' },
    { title: 'Mobile Products', description: 'သပ်ရပ်တဲ့ UI/UX Design, လက်တွေ့ကျတဲ့ Architecture နဲ့ Real User များကို အခြေခံတဲ့ Release Plan တို့ပါဝင်တဲ့ Cross-platform Mobile App များ။', outcome: 'Customer App အသစ် Launch လုပ်မယ့် Team များ ဒါမှမဟုတ် Field Operations Tool လိုအပ်သူများအတွက် အကောင်းဆုံးပါ။' },
    { title: 'Cloud Delivery', description: 'ယုံကြည်စိတ်ချရတဲ့ Launch နဲ့ ရေရှည် Growth ကို ပံ့ပိုးပေးမယ့် Infrastructure Planning, Deployment Pipeline နဲ့ Scalable Hosting setup များ။', outcome: 'Uptime, Deployment ယုံကြည်စိတ်ချရမှုနဲ့ အနာဂတ် Scale လုပ်နိုင်ရေးကို အစောပိုင်းကတည်းက ဦးစားပေးလိုချိန်မှာ အသုံးဝင်ပါတယ်။' },
    { title: 'Custom Systems', description: 'သင့် Workflow, Reporting လိုအပ်ချက်၊ Integration များနဲ့ သင့် Team ရဲ့ လက်ရှိလုပ်ကိုင်ပုံတို့နဲ့ ကိုက်ညီအောင် ဖန်တီးထားတဲ့ Internal Business Software။', outcome: 'မလိုအပ်တဲ့ ရှုပ်ထွေးမှုများ မတိုးစေဘဲ Manual Process များကို Digital စနစ်သို့ ပြောင်းလဲဖို့ အသင့်တော်ဆုံးပါ။' },
  ]
  const localizedServices = services.map((service, index) => my ? { ...service, ...translations[index] } : service)
  return (
    <section
      id="services"
      className="section-shell relative bg-[var(--color-bg-alt)] py-20 md:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-[0.92fr_1.08fr] lg:items-end">
          <div>
            <span className="section-label">{my ? 'Services ဝန်ဆောင်မှုများ' : 'Services'}</span>
            <h2 className="mt-4 text-2xl font-bold tracking-[-0.03em] text-[var(--color-ink)] md:text-3xl lg:text-4xl">
              {my ? 'ပိုမိုကောင်းမွန်တဲ့ UX နဲ့ ယုံကြည်စိတ်ချရတဲ့ Execution ကို ပေးစွမ်းနိုင်မယ့် ဝန်ဆောင်မှုများ။' : 'Capabilities that deliver sharper UX and more dependable execution.'}
            </h2>
          </div>

          <div className="panel-card rounded-xl p-6">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--color-brand-deep)]">
              {my ? 'Engagement Approach' : 'Engagement approach'}
            </p>
            <p className="mt-3 text-sm leading-7 text-[var(--color-muted)] md:text-base">
              {my ? 'ပြန့်ကျဲနေတဲ့ Requirement များနဲ့ မရှင်းလင်းတဲ့ UI များကနေ စနစ်တကျစီစဉ်ထားပြီး Scalable ဖြစ်ကာ လုပ်ငန်းကို ကောင်းစွာကိုယ်စားပြုနိုင်တဲ့ Software ဆီသို့ ကူးပြောင်းနိုင်အောင် ကူညီပေးပါတယ်။' : <>We help teams move from fragmented requirements and unclear interfaces
              toward software that feels deliberate, scalable, and ready to represent
              the business well.</>}
            </p>
          </div>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {localizedServices.map((service) => (
            <article
              key={service.title}
              className="panel-card group rounded-xl p-6 transition duration-300 hover:-translate-y-1 hover:shadow-[var(--shadow-elevated)]"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-[var(--color-brand-soft)] text-lg text-[var(--color-brand)]">
                <FontAwesomeIcon icon={service.icon} />
              </div>

              <h3 className="mt-5 text-lg font-bold tracking-[-0.02em] text-[var(--color-ink)]">
                {service.title}
              </h3>

              <p className="mt-3 text-sm leading-7 text-[var(--color-muted)]">
                {service.description}
              </p>

              <div className="mt-6 h-px w-full bg-[var(--color-line)]" />
              <p className="mt-4 text-sm font-medium leading-7 text-[var(--color-ink)]">
                {service.outcome}
              </p>
              <a href={localizedPath(locale, `/services/${service.slug}`)} className="mt-5 inline-flex min-h-11 items-center gap-2 rounded font-semibold text-[var(--color-brand-deep)] underline underline-offset-4">
                {my ? `${service.title} အကြောင်း လေ့လာရန်` : `Explore ${service.title.toLowerCase()}`} <span aria-hidden="true">→</span>
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
