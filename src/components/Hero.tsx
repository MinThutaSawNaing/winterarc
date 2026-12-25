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
      className="section-shell relative overflow-hidden bg-white pt-24 sm:pt-28"
    >
      <div className="relative mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8 lg:pb-24">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start lg:gap-10">
          <div className="lg:col-span-7">
            <Reveal>
              <span className="section-label">
                {my ? 'Web & Software Development · ရန်ကုန်၊ မြန်မာ' : 'Web & software development · Yangon, Myanmar'}
              </span>
            </Reveal>

            <Reveal delay={0.06}>
              <h1 className="mt-5 max-w-3xl text-4xl font-normal leading-[1.1] tracking-[-0.025em] text-[#0B1220] sm:text-5xl lg:text-[3.5rem]">
                {my ? 'သင့်လုပ်ငန်းကို ' : 'Software that makes '}
                <span className="text-[#0284C7]">
                  {my ? 'ပိုလွယ်ကူချောမွေ့စေမယ့် Software များ' : 'business simpler.'}
                </span>
              </h1>
            </Reveal>

            <Reveal delay={0.1}>
              <p className="mt-5 max-w-2xl text-sm leading-7 text-[#52606D] sm:text-base">
                {my ? 'မြန်မာနိုင်ငံက လုပ်ငန်းတွေအတွက် Website၊ Mobile App နဲ့ Custom Software တွေကို အစအဆုံး ဒီဇိုင်းဆွဲပြီး တည်ဆောက်ပေးနေပါတယ်။ Idea အသစ်တစ်ခုကို စတင်ချင်တာပဲဖြစ်ဖြစ်၊ အချိန်ကုန်နေတဲ့ လုပ်ငန်းစဉ်တွေကို စနစ်တကျ ပြောင်းလဲချင်တာပဲဖြစ်ဖြစ် သင့် Team နဲ့ Customer တွေ စိတ်ချလက်ချ သုံးနိုင်မယ့် Digital စနစ်အဖြစ် အကောင်အထည်ဖော်ပေးပါတယ်။' : <>We design and develop websites, mobile apps and custom software for
                businesses in Myanmar. Turn a new idea or a time-consuming workflow
                into a digital experience your team and customers can use with confidence.</>}
              </p>
            </Reveal>

            <Reveal delay={0.14}>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <a
                  href="#contact"
                  className="inline-flex min-h-11 items-center justify-center bg-[#0B1220] px-6 py-3 text-sm font-semibold tracking-wide text-white transition-colors hover:bg-[#132238]"
                >
                  {my ? 'ပရောဂျက်အကြောင်း ဆွေးနွေးပါ' : 'Discuss Your Project'}
                </a>
                <a
                  href="#portfolio"
                  className="inline-flex min-h-11 items-center justify-center border border-[#CBD5E1] bg-white px-6 py-3 text-sm font-semibold text-[#0B1220] transition-colors hover:border-[#0B1220] hover:bg-[#F8FAFC]"
                >
                  {my ? 'ကျွန်တော်တို့ လက်ရာများ ကြည့်ရန်' : 'View Our Work'}
                </a>
              </div>
              <p className="mt-4 text-xs leading-6 text-[#52606D]">
                {my ? 'လိုအပ်တာကို အရင်ပြောပြပေးပါ။ အလုပ်မစခင် Scope၊ Timeline နဲ့ ကုန်ကျစရိတ်ကို နှစ်ဖက်လုံး ရှင်းရှင်းလင်းလင်း သဘောတူပြီးမှ စတင်ပါတယ်။' : 'Tell us what you need. Scope, timeline and pricing are agreed before project work begins.'}
              </p>
            </Reveal>

            <StaggerReveal
              className="mt-10 divide-y divide-[#D5E3EE] border-y border-[#D5E3EE]"
              stagger={0.07}
            >
              {localizedHighlights.map((item, idx) => (
                <StaggerItem
                  key={item}
                  className="flex items-baseline gap-4 py-3.5 text-sm text-[#0B1220]"
                >
                  <span className="font-mono text-xs font-semibold text-[#0284C7]">
                    0{idx + 1}
                  </span>
                  <span className="font-medium leading-6">{item}</span>
                </StaggerItem>
              ))}
            </StaggerReveal>
          </div>

          <div className="min-w-0 lg:col-span-5">
            <Reveal>
              <div className="border border-b-0 border-[#1E293B] bg-[#0B1220] px-5 py-4 text-white">
                <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#67E8F9]">
                  {my ? 'ကျွန်တော်တို့ရဲ့ Client များ' : 'Our Customers'}
                </p>
                <p className="mt-1.5 text-sm leading-6 text-[#CBD5E1]">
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
          className="mt-14 grid border border-[#D5E3EE] bg-white sm:grid-cols-2 lg:grid-cols-4 [&>*]:border-b [&>*]:border-[#D5E3EE] sm:[&>*:nth-child(odd)]:border-r lg:[&>*]:border-b-0 lg:[&>*:not(:last-child)]:border-r"
          stagger={0.06}
          delayChildren={0.05}
        >
          {localizedMetrics.map((item, idx) => (
            <StaggerItem key={item.label} className="px-5 py-5">
              <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#0284C7]">
                0{idx + 1}
              </span>
              <div className="mt-2 font-[var(--font-display)] text-lg font-semibold tracking-tight text-[#0B1220] sm:text-xl">
                {item.value}
              </div>
              <div className="mt-1.5 text-xs leading-5 text-[#52606D] sm:text-sm sm:leading-6">
                {item.label}
              </div>
            </StaggerItem>
          ))}
        </StaggerReveal>
      </div>
    </section>
  )
}
