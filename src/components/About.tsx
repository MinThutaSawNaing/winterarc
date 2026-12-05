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
    { value: 'Discovery', label: 'Solution မရွေးချယ်မီ ပြဿနာကို သေချာနားလည်အောင် လေ့လာခြင်း' },
    { value: 'Design', label: 'အဓိက User Flow များကို ရှင်းလင်းပြီး လက်တွေ့ကျအောင် Design ဆွဲခြင်း' },
    { value: 'Development', label: 'သဘောတူထားတဲ့ Requirement များအတိုင်း တည်ဆောက်ခြင်း' },
    { value: 'Handover', label: 'Documentation, Account Access နဲ့ Support ပိုင်းကို စနစ်တကျ စီစဉ်ခြင်း' },
  ] : stats
  const localizedPrinciples = my ? [
    { title: 'Business Context ကို ဦးစားပေးသည်', description: 'Solution မသတ်မှတ်မီ Design နဲ့ Engineering ဆုံးဖြတ်ချက်များကို လုပ်ငန်းရည်မှန်းချက်၊ Risk နဲ့ လက်တွေ့ Operation အခြေအနေများနဲ့ ချိတ်ဆက်စဉ်းစားပါတယ်။' },
    { title: 'Polish နဲ့ Quality ကို မဖြစ်မနေ အလေးထားသည်', description: 'Spacing, Navigation, Hierarchy နဲ့ အသေးစိတ် UI/UX ဆုံးဖြတ်ချက်များက ယုံကြည်မှုကို တည်ဆောက်ပေးပါတယ်။ ဒီအသေးစိတ်များကို အစကတည်းက ဂရုတစိုက် တည်ဆောက်ပါတယ်။' },
    { title: 'Collaborative Delivery ဖြင့် ဆောင်ရွက်သည်', description: 'Priority များ၊ Progress နဲ့ နောက်တစ်ဆင့် ဆုံးဖြတ်ရမယ့်အချက်များကို Stakeholder များထံ ပုံမှန် Update ပေးပါတယ်။ ဒါကြောင့် မမျှော်လင့်ထားတဲ့ Surprise များ မရှိစေပါဘူး။' },
  ] : principles
  return (
    <section id="about" className="section-shell bg-white py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-[1fr_1fr] lg:items-start">
          <div>
            <span className="section-label">{my ? 'Winter Arc Myanmar အကြောင်း' : 'About Winter Arc Myanmar'}</span>

            <h2 className="mt-4 text-2xl font-bold tracking-[-0.03em] text-[var(--color-ink)] md:text-3xl lg:text-4xl">
              {my ? 'သင့်လုပ်ငန်းနဲ့ ထိုက်တန်တဲ့ Software ကို ဖန်တီးပေးမယ့် Product-minded Team။' : 'A product-minded team for organizations that want software to feel as strong as their business.'}
            </h2>

            <p className="mt-5 max-w-2xl text-sm leading-7 text-[var(--color-muted)] md:text-base">
              {my ? 'UX ရှင်းလင်းမှု၊ Technical Execution နဲ့ လက်တွေ့ကျတဲ့ ဆုံးဖြတ်ချက်ချမှုတို့ကို ပေါင်းစပ်လုပ်ဆောင်ပါတယ်။ ဒါကြောင့် တစ်ခုနဲ့တစ်ခု မချိတ်ဆက်တဲ့ Deliverable များ လျော့နည်းပြီး ပထမဆုံးဆွေးနွေးမှုကနေ Launch အထိ စုစည်းညီညွတ်တဲ့ Product တစ်ခု ရရှိစေပါတယ်။' : <>We work at the intersection of UX clarity, technical execution, and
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
                {my ? 'ကျွန်တော်တို့ကို ရွေးချယ်ရတဲ့ အကြောင်းရင်းများ' : 'Why teams choose us'}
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
