import Link from 'next/link'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import {
  faBuilding,
  faClock,
  faEnvelope,
  faLocationDot,
  faPhone,
} from '@fortawesome/free-solid-svg-icons'
import {
  faFacebook,
  faWhatsapp,
} from '@fortawesome/free-brands-svg-icons'
import { contactDetails } from '@/lib/site'
import type { Locale } from '@/lib/i18n'

const contactMethods = [
  {
    label: 'WhatsApp',
    value: contactDetails.phone,
    href: contactDetails.whatsapp,
    icon: faWhatsapp,
    iconClass: 'text-emerald-600',
  },
  {
    label: 'Email',
    value: contactDetails.email,
    href: `mailto:${contactDetails.email}?subject=Project%20inquiry`,
    icon: faEnvelope,
    iconClass: 'text-blue-600',
  },
  {
    label: 'Phone',
    value: contactDetails.phone,
    href: `tel:${contactDetails.phone.replace(/\s/g, '')}`,
    icon: faPhone,
    iconClass: 'text-[var(--color-brand)]',
  },
  {
    label: 'Facebook',
    value: 'Winter Arc Myanmar',
    href: contactDetails.facebook,
    icon: faFacebook,
    iconClass: 'text-blue-600',
  },
  {
    label: 'Location',
    value: contactDetails.location,
    href: 'https://maps.google.com/?q=Insein,Yangon,Myanmar',
    icon: faLocationDot,
    iconClass: 'text-amber-600',
  },
]

const conversationPoints = [
  'Your business goals and user needs',
  'Timeline, scope, and delivery risks',
  'The most practical path from idea to launch',
]

export default function Contact({ locale = 'en' }: { locale?: Locale }) {
  const my = locale === 'my'
  const methods = contactMethods.map((method) => ({
    ...method,
    label: my ? ({ Email: 'Email', Phone: 'ဖုန်း', Location: 'တည်နေရာ' }[method.label] ?? method.label) : method.label,
    value: my && method.label === 'Location' ? 'အင်းစိန်၊ ရန်ကုန်၊ မြန်မာ 11011' : method.value,
    href: my && method.label === 'Email'
      ? `mailto:${contactDetails.email}?subject=${encodeURIComponent('ပရောဂျက်အကြောင်း စုံစမ်းမေးမြန်းခြင်း')}`
      : method.href,
  }))
  const points = my ? [
    'သင့်လုပ်ငန်းရည်မှန်းချက်နဲ့ အသုံးပြုသူတွေရဲ့ လိုအပ်ချက်',
    'Timeline၊ Scope နဲ့ ထည့်သွင်းစဉ်းစားရမယ့် အချက်များ',
    'Idea ကနေ Launch အထိ လက်တွေ့အကျဆုံး လမ်းကြောင်း',
  ] : conversationPoints
  return (
    <section
      id="contact"
      className="section-shell bg-white py-20 md:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid border border-[#D5E3EE] lg:grid-cols-12">
          {/* Left Editorial Rail: Midnight Navy (mirrors SupportLoginPortal) */}
          <div
            data-snow-surface="dark"
            className="flex flex-col justify-between border-b border-[#1E293B] bg-[#0B1220] p-6 text-white sm:p-8 lg:col-span-6 lg:border-b-0 lg:border-r lg:p-10"
          >
            <div>
              <span className="section-label section-label--dark">
                {my ? 'ဆက်သွယ်ရန်' : 'Contact'}
              </span>

              <h2 className="mt-4 text-3xl font-normal tracking-tight text-white md:text-4xl">
                {my ? 'သင့်ပရောဂျက်အကြောင်း ပြောပြပေးပါ' : 'Tell us what you want to build.'}
              </h2>

              <p className="mt-4 max-w-xl text-sm leading-7 text-[#CBD5E1]">
                {my ? 'ပရောဂျက်အသစ် စုံစမ်းချင်တာ၊ Product အစီအစဉ် ဆွေးနွေးချင်တာ၊ Website Redesign လုပ်ချင်တာ ဒါမှမဟုတ် နည်းပညာပံ့ပိုးမှု လိုအပ်တာပဲဖြစ်ဖြစ် ဆက်သွယ်နိုင်ပါတယ်။ နောက်တစ်ဆင့် ဘာဆက်လုပ်ရမလဲဆိုတာ ရှင်းရှင်းလင်းလင်းနဲ့ လက်တွေ့စတင်နိုင်အောင် ကူညီပေးပါတယ်။' : 'Reach out for project inquiries, product planning, redesign work, or support discussions. We aim to make the next step feel clear, practical, and easy to act on.'}
              </p>

              <div className="mt-7 border border-[#1E293B] bg-[#111C30] p-5">
                <div className="flex items-start gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center border border-[#1E293B] bg-[#0B1220] text-[#67E8F9]">
                    <FontAwesomeIcon icon={faBuilding} />
                  </div>
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#38BDF8]">
                      {my ? 'သင့်ပရောဂျက်အတွက် ဆက်သွယ်ရန်' : 'Your project contact'}
                    </p>
                    <p className="mt-1 text-base font-semibold text-white">
                      Winter Arc Myanmar
                    </p>
                    <div className="mt-2.5 flex items-start gap-2.5 text-xs leading-6 text-[#CBD5E1] sm:text-sm">
                      <FontAwesomeIcon
                        icon={faClock}
                        className="mt-1 text-[#67E8F9]"
                      />
                      <span>{my ? 'တနင်္လာ - သောကြာ၊ မနက် ၉:၀၀ - ညနေ ၆:၀၀ (မြန်မာစံတော်ချိန်)' : 'Monday - Friday, 9:00 AM - 6:00 PM (Myanmar Time)'}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-7 border-t border-[#1E293B] pt-6">
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#38BDF8]">
                {my ? 'ပထမဆုံး ဆွေးနွေးမှုမှာ ဘာတွေပါဝင်မလဲ' : 'A good first conversation covers'}
              </p>
              <ul className="mt-3 divide-y divide-[#1E293B] border-y border-[#1E293B]">
                {points.map((item, idx) => (
                  <li
                    key={item}
                    className="flex items-baseline gap-3.5 py-3 text-sm text-[#E2E8F0]"
                  >
                    <span className="font-mono text-xs font-semibold text-[#67E8F9]">
                      0{idx + 1}
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right Direct Channels Desk */}
          <div className="flex flex-col justify-between bg-white lg:col-span-6">
            <div className="border-b border-[#D5E3EE] bg-[#F8FAFC] px-6 py-4 sm:px-8">
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#0284C7]">
                {my ? 'တိုက်ရိုက်ဆက်သွယ်ရန် လမ်းကြောင်းများ' : 'Direct Channels'}
              </p>
              <p className="mt-1 text-sm text-[#52606D]">
                {my ? 'အဆင်ပြေတဲ့ နည်းလမ်းတစ်ခုခုကို ရွေးချယ်ဆက်သွယ်နိုင်ပါတယ်။' : 'Choose the channel that fits your workflow.'}
              </p>
            </div>

            <div className="divide-y divide-[#D5E3EE]">
              {methods.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  target={item.href.startsWith('http') ? '_blank' : undefined}
                  rel={item.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                  className="group flex items-center justify-between gap-4 border-l-[3px] border-l-transparent px-6 py-4 transition-colors hover:border-l-[#0284C7] hover:bg-[#F0F9FF] sm:px-8"
                >
                  <div className="flex min-w-0 items-center gap-4">
                    <span
                      className={`flex h-10 w-10 shrink-0 items-center justify-center border border-[#D5E3EE] bg-[#F8FAFC] transition-colors group-hover:border-[#0284C7] group-hover:bg-white ${item.iconClass}`}
                    >
                      <FontAwesomeIcon icon={item.icon} />
                    </span>
                    <div className="min-w-0">
                      <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#52606D]">
                        {item.label}
                      </p>
                      <p className="mt-0.5 break-words text-sm font-semibold text-[#0B1220] sm:text-base">
                        {item.value}
                      </p>
                    </div>
                  </div>
                  <span
                    aria-hidden="true"
                    className="shrink-0 font-mono text-sm text-[#94A3B8] transition-colors group-hover:text-[#0284C7]"
                  >
                    →
                  </span>
                </a>
              ))}
            </div>

            <div className="border-t border-[#D5E3EE] bg-[#F8FAFC] px-6 py-4 text-xs leading-6 text-[#52606D] sm:px-8">
              {my ? 'စတင်ဆွေးနွေးဖို့ သင့်ရည်မှန်းချက်၊ လိုအပ်တဲ့ Feature တွေနဲ့ မျှော်မှန်းထားတဲ့ Timeline ကို မျှဝေပေးပါ။ Password တွေ၊ ငွေရေးကြေးရေး အချက်အလက်တွေ ဒါမှမဟုတ် လူနာမှတ်တမ်းတွေကိုတော့ ထည့်မပို့ပါနဲ့။ ပြင်ပ ဆက်သွယ်ရေးဝန်ဆောင်မှုတွေမှာ သူတို့ရဲ့ ကိုယ်ပိုင်မူဝါဒတွေ ရှိပါတယ်။ ကျွန်တော်တို့ရဲ့ ' : "To get started, share your goals, the features you need and your preferred timeline. Please don't send passwords, financial details or patient records. External contact services have their own privacy practices. Read our "}
              <Link href={`/${locale}/privacy`} className="font-semibold text-[#0284C7] underline underline-offset-4 hover:text-[#0B1220]">{my ? 'ကိုယ်ရေးအချက်အလက် မူဝါဒ' : 'Privacy Policy'}</Link>{my ? 'ကို ဖတ်ရှုနိုင်ပါတယ်။' : '.'}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
