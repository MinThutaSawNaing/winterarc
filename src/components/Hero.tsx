import CustomerHoverGallery from '@/components/customers/CustomerHoverGallery'
import { Reveal, StaggerItem, StaggerReveal } from '@/components/Reveal'
import type { Locale } from '@/lib/i18n'

const highlights = [
  'Websites built around your customers',
  'Software that fits your workflows',
  'A clear path from idea to launch',
]

const metrics = [
  { value: 'Web & mobile', label: 'Customer-facing digital experiences' },
  { value: 'Custom software', label: 'Tools for day-to-day operations' },
  { value: 'Design to delivery', label: 'UX, engineering and launch planning' },
  { value: 'Yangon, Myanmar', label: 'Talk directly with our team' },
]

export default function Hero({ locale = 'en' }: { locale?: Locale }) {
  const my = locale === 'my'
  const localizedHighlights = my ? [
    'Customer များကို ဦးစားပေး တည်ဆောက်ထားတဲ့ Website များ',
    'သင့် Business Workflow နဲ့ ကိုက်ညီတဲ့ Software',
    'Idea ကနေ Launch အထိ ရှင်းလင်းတဲ့ Roadmap',
  ] : highlights
  const localizedMetrics = my ? [
    { value: 'Web & Mobile', label: 'Customer များ တိုက်ရိုက်အသုံးပြုမယ့် Digital Experience များ' },
    { value: 'Custom Software', label: 'နေ့စဉ် Operation များအတွက် Business Tools' },
    { value: 'Design to Delivery', label: 'UI/UX, Engineering နဲ့ Launch Plan အပြည့်အစုံ' },
    { value: 'Yangon, Myanmar', label: 'ကျွန်တော်တို့ Team နဲ့ တိုက်ရိုက် ဆွေးနွေးပါ' },
  ] : metrics
  return (
    <section
      id="home"
      className="section-shell relative overflow-hidden bg-white pt-28 sm:pt-32"
    >
      <div className="absolute inset-0 enterprise-grid opacity-60" />

      <div className="relative mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8 lg:pb-28">
        <div className="grid gap-12 lg:grid-cols-[1fr_0.9fr] lg:items-start">
          <div className="max-w-3xl">
            <Reveal>
              <span className="section-label">
                {my ? 'Web & Software Development · ရန်ကုန်၊ မြန်မာ' : 'Web & software development · Yangon, Myanmar'}
              </span>
            </Reveal>

            <Reveal delay={0.06}>
              <h1 className="mt-6 max-w-4xl text-4xl font-bold leading-[1.12] tracking-[-0.04em] text-[var(--color-ink)] sm:text-5xl lg:text-6xl">
                {my ? 'သင့်လုပ်ငန်းကို ' : 'Software that makes '}<span className="text-[var(--color-brand)]">{my ? 'ပိုမိုလွယ်ကူစေမယ့် Software။' : 'business simpler.'}</span>
              </h1>
            </Reveal>

            <Reveal delay={0.1}>
              <p className="mt-5 max-w-2xl text-sm leading-7 text-[var(--color-muted)] sm:text-base">
                {my ? 'မြန်မာနိုင်ငံရှိ လုပ်ငန်းများအတွက် Website, Mobile App နဲ့ Custom Software များကို Design ရေးဆွဲပြီး တည်ဆောက်ပေးပါတယ်။ Idea အသစ်တစ်ခု ဒါမှမဟုတ် အချိန်ကုန်နေတဲ့ Manual Workflow တစ်ခုကို သင့် Team နဲ့ Customer များ ယုံကြည်စိတ်ချစွာ အသုံးပြုနိုင်မယ့် Digital Experience အဖြစ် ပြောင်းလဲပေးပါတယ်။' : <>We design and develop websites, mobile apps and custom software for
                businesses in Myanmar. Turn a new idea or a time-consuming workflow
                into a digital experience your team and customers can use with confidence.</>}
              </p>
            </Reveal>

            <Reveal delay={0.14}>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <a
                  href="#contact"
                  className="inline-flex items-center justify-center rounded-lg bg-[var(--color-brand)] px-6 py-3 text-sm font-semibold text-white shadow-[0_1px_3px_rgba(0,0,0,0.08)] transition hover:-translate-y-0.5 hover:bg-[var(--color-brand-deep)] hover:shadow-[0_4px_6px_rgba(37,99,235,0.18)]"
                >
                  {my ? 'သင့် Project အကြောင်း ဆွေးနွေးပါ' : 'Discuss Your Project'}
                </a>
                <a
                  href="#portfolio"
                  className="inline-flex items-center justify-center rounded-lg border border-[var(--color-line)] bg-white px-6 py-3 text-sm font-semibold text-[var(--color-ink)] shadow-[var(--shadow-card)] transition hover:-translate-y-0.5 hover:bg-[var(--color-bg-alt)]"
                >
                  {my ? 'ကျွန်တော်တို့ရဲ့ Work များကို ကြည့်ပါ' : 'View Our Work'}
                </a>
              </div>
              <p className="mt-4 text-xs leading-6 text-[var(--color-muted)]">
                {my ? 'သင့်လိုအပ်ချက်ကို ပြောပြပါ။ Project မစတင်မီ Scope, Timeline နဲ့ Pricing ကို ရှင်းရှင်းလင်းလင်း သဘောတူညီထားမှာဖြစ်ပါတယ်။' : 'Tell us what you need. Scope, timeline and pricing are agreed before project work begins.'}
              </p>
            </Reveal>

            <StaggerReveal
              className="mt-10 grid gap-3 text-sm text-[var(--color-ink)] sm:grid-cols-3"
              stagger={0.09}
            >
              {localizedHighlights.map((item) => (
                <StaggerItem key={item} className="panel-card rounded-xl px-5 py-5">
                  <div className="mb-3 h-1 w-10 rounded-full bg-[var(--color-brand)]" />
                  <span className="font-semibold leading-6">{item}</span>
                </StaggerItem>
              ))}
            </StaggerReveal>
          </div>

          <div className="min-w-0 lg:justify-self-end">
            <Reveal>
              <div className="mb-5">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--color-brand)]">
                  {my ? 'ကျွန်တော်တို့၏ Client များ' : 'Our Customers'}
                </p>
                <p className="mt-2 text-base font-semibold leading-6 tracking-[-0.01em] text-[var(--color-ink)] sm:text-lg">
                  {my ? 'Clinic, Fitness နဲ့ Enterprise Team များအထိ လက်တွေ့ ပူးပေါင်းဆောင်ရွက်မှုများ။' : 'Real partnerships across clinics, fitness, and enterprise teams.'}
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.06} className="min-w-0">
              <CustomerHoverGallery locale={locale} />
            </Reveal>
          </div>
        </div>

        <StaggerReveal
          className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
          stagger={0.08}
          delayChildren={0.06}
        >
          {localizedMetrics.map((item) => (
            <StaggerItem key={item.label} className="panel-card rounded-xl px-5 py-5">
              <div className="text-lg font-bold tracking-[-0.02em] text-[var(--color-brand)] sm:text-2xl">
                {item.value}
              </div>
              <div className="mt-1.5 text-sm leading-6 text-[var(--color-muted)]">
                {item.label}
              </div>
            </StaggerItem>
          ))}
        </StaggerReveal>
      </div>
    </section>
  )
}
