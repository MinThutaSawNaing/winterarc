import type { Locale } from '@/lib/i18n'

const stats = [
  { value: 'Discovery', label: 'Understand the problem before choosing the solution' },
  { value: 'Design', label: 'Make key user journeys clear and practical' },
  { value: 'Development', label: 'Build around the agreed requirements' },
  { value: 'Handover', label: 'Plan documentation, access and ongoing support' },
]

const principles = [
  {
    title: 'Business context comes first',
    description:
      'We connect design and engineering decisions to business goals, risk, and operational realities before defining the solution.',
  },
  {
    title: 'Polish is treated as a requirement',
    description:
      'Spacing, navigation, hierarchy, and micro-decisions shape trust. We build with that level of care from the start.',
  },
  {
    title: 'Delivery stays collaborative',
    description:
      'Stakeholders get a clear line of sight into priorities, progress, and next decisions instead of surprises.',
  },
]

export default function About({ locale = 'en' }: { locale?: Locale }) {
  const my = locale === 'my'
  const localizedStats = my ? [
    { value: 'Discovery', label: 'ဖြေရှင်းနည်း မရွေးခင် လုပ်ငန်းပြဿနာကို သေချာနားလည်အောင် အရင်လေ့လာခြင်း' },
    { value: 'Design', label: 'အဓိက User Flow တွေကို ရှင်းလင်းပြီး လက်တွေ့သုံးရလွယ်အောင် ဒီဇိုင်းဆွဲခြင်း' },
    { value: 'Development', label: 'သဘောတူထားတဲ့ လိုအပ်ချက်တွေအတိုင်း စနစ်တကျ တည်ဆောက်ခြင်း' },
    { value: 'Handover', label: 'Documentation၊ အကောင့်အသုံးပြုခွင့်နဲ့ ဆက်လက်ပံ့ပိုးမယ့် Support အစီအစဉ် ပြင်ဆင်ခြင်း' },
  ] : stats
  const localizedPrinciples = my ? [
    { title: 'လုပ်ငန်းရဲ့ လက်တွေ့အခြေအနေကို ဦးစားပေးတယ်', description: 'ဖြေရှင်းနည်း မသတ်မှတ်ခင် Design နဲ့ Engineering ဆုံးဖြတ်ချက်တိုင်းကို လုပ်ငန်းရည်မှန်းချက်၊ Risk နဲ့ နေ့စဉ်လည်ပတ်ပုံတွေနဲ့ ချိတ်ဆက်စဉ်းစားပါတယ်။' },
    { title: 'အသေးစိတ် သပ်ရပ်မှုကို မဖြစ်မနေ အလေးထားတယ်', description: 'Spacing၊ Navigation၊ အချက်အလက်အစီအစဉ်နဲ့ UI/UX အသေးစိတ်လေးတွေက ယုံကြည်မှုကို တည်ဆောက်ပေးပါတယ်။ ဒါကြောင့် အစကတည်းက သေချာဂရုစိုက် တည်ဆောက်ပါတယ်။' },
    { title: 'အဆင့်တိုင်းမှာ ပွင့်လင်းစွာ ပူးပေါင်းဆောင်ရွက်တယ်', description: 'ဦးစားပေးလုပ်မယ့်အပိုင်းတွေ၊ တိုးတက်မှုအခြေအနေနဲ့ နောက်ထပ်ဆုံးဖြတ်ရမယ့်အချက်တွေကို ပုံမှန်အသိပေးထားတာမို့ မမျှော်လင့်ထားတဲ့ အပြောင်းအလဲတွေ မဖြစ်စေပါဘူး။' },
  ] : principles
  return (
    <section id="about" className="section-shell bg-white py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-[1fr_1fr] lg:items-start">
          <div>
            <span className="section-label">{my ? 'Winter Arc Myanmar အကြောင်း' : 'About Winter Arc Myanmar'}</span>

            <h2 className="mt-4 text-2xl font-bold tracking-[-0.03em] text-[var(--color-ink)] md:text-3xl lg:text-4xl">
              {my ? 'သင့်လုပ်ငန်းရဲ့ အဆင့်အတန်းနဲ့ ထိုက်တန်တဲ့ Software ကို တည်ဆောက်ပေးမယ့် Product-minded Team' : 'A product-minded team for organizations that want software to feel as strong as their business.'}
            </h2>

            <p className="mt-5 max-w-2xl text-sm leading-7 text-[var(--color-muted)] md:text-base">
              {my ? 'ကျွန်တော်တို့က သုံးရရှင်းလင်းတဲ့ UX၊ ခိုင်မာတဲ့ Engineering နဲ့ လက်တွေ့ကျတဲ့ ဆုံးဖြတ်ချက်တွေကို ပေါင်းစပ်လုပ်ဆောင်ပါတယ်။ ဒါကြောင့် အပိုင်းလိုက် ပြတ်တောက်နေတာမျိုး မဖြစ်ဘဲ ပထမဆုံးဆွေးနွေးချိန်ကနေ Launch အထိ အချိတ်အဆက်မိပြီး သေသပ်တဲ့ Product တစ်ခု ရရှိစေပါတယ်။' : <>We work at the intersection of UX clarity, technical execution, and
              practical decision-making. That means fewer disconnected deliverables
              and a more coherent product from first conversation to launch.</>}
            </p>

            <div className="mt-8 grid grid-cols-2 gap-4">
              {localizedStats.map((item) => (
                <div
                  key={item.label}
                  className="panel-card rounded-xl p-5"
                >
                  <div className="text-xl font-bold tracking-[-0.02em] text-[var(--color-brand)] md:text-2xl">
                    {item.value}
                  </div>
                  <div className="mt-2 text-sm font-medium leading-6 text-[var(--color-muted)]">
                    {item.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div data-snow-surface="dark" className="panel-card-dark rounded-2xl p-6 sm:p-8">
            <div className="rounded-xl border border-white/8 bg-[linear-gradient(180deg,rgba(255,255,255,0.04),rgba(255,255,255,0.01))] p-6 sm:p-7">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-blue-200/70">
                {my ? 'ကျွန်တော်တို့ကို ရွေးချယ်ကြရတဲ့ အကြောင်းရင်းများ' : 'Why teams choose us'}
              </p>

              <div className="mt-6 grid gap-4">
                {localizedPrinciples.map((item, index) => (
                  <div
                    key={item.title}
                    className="rounded-xl border border-white/8 bg-white/[0.04] p-5"
                  >
                    <div className="flex items-start gap-4">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/10 text-xs font-semibold text-blue-100">
                        0{index + 1}
                      </span>
                      <div>
                        <h3 className="text-sm font-semibold text-white">
                          {item.title}
                        </h3>
                        <p className="mt-2 text-sm leading-7 text-slate-300">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
