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
    'Customer တွေ အသုံးပြုရလွယ်ကူမယ့် Website များ',
    'သင့်လုပ်ငန်း Workflow နဲ့ အံဝင်ခွင်ကျဖြစ်မယ့် Software',
    'Idea ကနေ Launch အထိ ရှင်းလင်းတဲ့ အဆင့်ဆင့်',
  ] : highlights
  const localizedMetrics = my ? [
    { value: 'Web & Mobile', label: 'Customer တွေ တိုက်ရိုက်သုံးနိုင်မယ့် Website နဲ့ App များ' },
    { value: 'Custom Software', label: 'နေ့စဉ်လုပ်ငန်းလည်ပတ်မှုကို သက်သာစေမယ့် စနစ်များ' },
    { value: 'Design to Delivery', label: 'UI/UX၊ Engineering နဲ့ Launch အထိ အစအဆုံး' },
    { value: 'ရန်ကုန်၊ မြန်မာ', label: 'ကျွန်တော်တို့ Team နဲ့ တိုက်ရိုက်ဆွေးနွေးနိုင်ပါတယ်' },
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
                {my ? 'သင့်လုပ်ငန်းကို ' : 'Software that makes '}<span className="text-[var(--color-brand)]">{my ? 'ပိုလွယ်ကူချောမွေ့စေမယ့် Software များ' : 'business simpler.'}</span>
              </h1>
            </Reveal>

            <Reveal delay={0.1}>
              <p className="mt-5 max-w-2xl text-sm leading-7 text-[var(--color-muted)] sm:text-base">
                {my ? 'မြန်မာနိုင်ငံက လုပ်ငန်းတွေအတွက် Website၊ Mobile App နဲ့ Custom Software တွေကို အစအဆုံး ဒီဇိုင်းဆွဲပြီး တည်ဆောက်ပေးနေပါတယ်။ Idea အသစ်တစ်ခုကို စတင်ချင်တာပဲဖြစ်ဖြစ်၊ အချိန်ကုန်နေတဲ့ လုပ်ငန်းစဉ်တွေကို စနစ်တကျ ပြောင်းလဲချင်တာပဲဖြစ်ဖြစ် သင့် Team နဲ့ Customer တွေ စိတ်ချလက်ချ သုံးနိုင်မယ့် Digital စနစ်အဖြစ် အကောင်အထည်ဖော်ပေးပါတယ်။' : <>We design and develop websites, mobile apps and custom software for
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
                  {my ? 'ပရောဂျက်အကြောင်း ဆွေးနွေးပါ' : 'Discuss Your Project'}
                </a>
                <a
                  href="#portfolio"
                  className="inline-flex items-center justify-center rounded-lg border border-[var(--color-line)] bg-white px-6 py-3 text-sm font-semibold text-[var(--color-ink)] shadow-[var(--shadow-card)] transition hover:-translate-y-0.5 hover:bg-[var(--color-bg-alt)]"
                >
                  {my ? 'ကျွန်တော်တို့ လက်ရာများ ကြည့်ရန်' : 'View Our Work'}
                </a>
              </div>
              <p className="mt-4 text-xs leading-6 text-[var(--color-muted)]">
                {my ? 'လိုအပ်တာကို အရင်ပြောပြပေးပါ။ အလုပ်မစခင် Scope၊ Timeline နဲ့ ကုန်ကျစရိတ်ကို နှစ်ဖက်လုံး ရှင်းရှင်းလင်းလင်း သဘောတူပြီးမှ စတင်ပါတယ်။' : 'Tell us what you need. Scope, timeline and pricing are agreed before project work begins.'}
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
                  {my ? 'ကျွန်တော်တို့ရဲ့ Client များ' : 'Our Customers'}
                </p>
                <p className="mt-2 text-base font-semibold leading-6 tracking-[-0.01em] text-[var(--color-ink)] sm:text-lg">
                  {my ? 'ဆေးခန်း၊ Fitness နဲ့ စီးပွားရေးလုပ်ငန်းအသီးသီးက မိတ်ဖက်တွေနဲ့ လက်တွဲလုပ်ဆောင်ထားမှုများ' : 'Real partnerships across clinics, fitness, and enterprise teams.'}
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
