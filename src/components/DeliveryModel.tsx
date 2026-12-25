import { Reveal, StaggerItem, StaggerReveal } from '@/components/Reveal'
import type { Locale } from '@/lib/i18n'

const deliveryTracks = [
  {
    name: 'Discovery',
    description: 'Align goals, user journeys, and scope before execution begins.',
  },
  {
    name: 'Experience Design',
    description: 'Clear interfaces, reusable patterns, and stakeholder-ready polish.',
  },
  {
    name: 'Engineering',
    description: 'Reliable implementation, cloud architecture, and launch readiness.',
  },
]

/**
 * The delivery-model content that previously lived as the dark card on the
 * right side of the hero. It is now a full-width section of its own so the
 * hero's right column can host the customer showcase instead.
 */
export default function DeliveryModel({ locale = 'en' }: { locale?: Locale }) {
  const my = locale === 'my'
  const localizedTracks = my ? [
    { name: 'Discovery', description: 'အလုပ်မစခင် လုပ်ငန်းရည်မှန်းချက်၊ User Flow နဲ့ Scope ကို သေချာညှိနှိုင်း သတ်မှတ်ပေးပါတယ်။' },
    { name: 'Experience Design', description: 'အသုံးပြုရ ရှင်းလင်းလွယ်ကူတဲ့ UI၊ ပြန်သုံးလို့ရတဲ့ Design စနစ်နဲ့ သပ်ရပ်သေသပ်တဲ့ လက်ရာဖြစ်အောင် ပြင်ဆင်ပါတယ်။' },
    { name: 'Engineering', description: 'စိတ်ချရတဲ့ Code တည်ဆောက်မှု၊ Cloud Architecture နဲ့ Launch လုပ်ဖို့ အသင့်ဖြစ်အောင် အကောင်အထည်ဖော်ပါတယ်။' },
  ] : deliveryTracks
  return (
    <section
      id="delivery"
      data-snow-surface="dark"
      className="section-shell bg-[#0B1220] py-20 text-white md:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-6 border-b border-[#1E293B] pb-8">
            <div>
              <span className="section-label section-label--dark">
                {my ? 'အလုပ်လုပ်ပုံ အဆင့်ဆင့်' : 'Delivery model'}
              </span>
              <h2 className="mt-4 max-w-3xl text-3xl font-normal tracking-tight text-white md:text-4xl">
                {my ? 'လုပ်ငန်းအစီအစဉ်၊ UI/UX နဲ့ Engineering ကို လုပ်ငန်းစဉ်တစ်ခုတည်းမှာ ချိတ်ဆက်ထားပါတယ်' : 'Strategy, UX, and engineering in one integrated workflow.'}
              </h2>
            </div>
            <span className="inline-flex items-center gap-2 border border-[#38BDF8]/40 bg-[#111C30] px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#67E8F9]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#67E8F9]" aria-hidden="true" />
              {my ? 'ပရောဂျက်အသစ်များ လက်ခံနေပါတယ်' : 'Available'}
            </span>
          </div>
        </Reveal>

        <StaggerReveal
          className="mt-8 grid border border-[#1E293B] bg-[#111C30]/50 md:grid-cols-3 [&>*]:border-b [&>*]:border-[#1E293B] md:[&>*]:border-b-0 md:[&>*:not(:last-child)]:border-r"
          stagger={0.08}
        >
          {localizedTracks.map((track, index) => (
            <StaggerItem
              key={track.name}
              className="p-6 transition-colors hover:bg-[#132238] sm:p-7"
            >
              <span className="font-mono text-xs font-semibold tracking-[0.12em] text-[#38BDF8]">
                0{index + 1}
              </span>
              <h3 className="mt-3 text-lg font-semibold text-white">{track.name}</h3>
              <p className="mt-2.5 text-sm leading-6 text-[#CBD5E1]">
                {track.description}
              </p>
            </StaggerItem>
          ))}
        </StaggerReveal>

        <Reveal delay={0.1}>
          <div className="mt-8 flex flex-col gap-5 border-t border-[#1E293B] pt-7 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#38BDF8]">
                {my ? 'အဓိက ဝန်ဆောင်မှုနယ်ပယ်များ' : 'Focus areas'}
              </p>
              <p className="mt-2 text-sm leading-6 text-white sm:max-w-xl">
                {my ? 'Website များ၊ လုပ်ငန်းသုံး Software စနစ်များ၊ SaaS Platform များနဲ့ Digital စနစ် အဆင့်မြှင့်တင်ခြင်း' : 'Websites, business systems, SaaS platforms, and digital modernization.'}
              </p>
            </div>
            <p className="border-l-[3px] border-l-[#38BDF8] bg-[#111C30] px-4 py-3 text-xs leading-6 text-[#CBD5E1] sm:max-w-xs sm:text-sm">
              {my ? 'Feature စာရင်းသက်သက်မဟုတ်ဘဲ သင့်လုပ်ငန်းရဲ့ လက်တွေ့လိုအပ်ချက်ပေါ် အခြေခံပြီး Scope သတ်မှတ်ပါတယ်။' : 'Scoped with business context, not just feature lists.'}
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
