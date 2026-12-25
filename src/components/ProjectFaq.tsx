import Link from 'next/link'
import { localizedPath, type Locale } from '@/lib/i18n'

const questions = [
  {
    question: 'How much will my project cost?',
    answer: 'The cost depends on the scope, integrations and delivery requirements. Share your goals with us so we can discuss an estimate. Confirm the deliverables, payment milestones and any third-party costs in a written proposal before work starts.',
  },
  {
    question: 'What happens after I contact you?',
    answer: 'We discuss the problem, the people who will use the software and your priorities. From there, we can define a practical scope and proposed timeline. An inquiry or an AI chat message does not commit you to a paid project.',
  },
  {
    question: 'Can you improve an existing website or system?',
    answer: 'Yes. Tell us what is not working and which technologies you currently use. We can discuss an initial review and whether a targeted improvement or a rebuild is the better fit. Do not send passwords or private customer data in your initial message.',
  },
  {
    question: 'Who owns the code, and what support is included?',
    answer: 'Ownership, third-party licenses, account access, handover, support and maintenance need to be specified in your project agreement. Ask us to confirm these details before you approve a proposal.',
  },
  {
    question: 'Do you guarantee a top Google ranking?',
    answer: 'No. We can improve technical SEO, page content and discoverability, but search engines decide indexing and rankings. Rankings also vary by query, location, competition and time.',
  },
]

export default function ProjectFaq({ locale = 'en' }: { locale?: Locale }) {
  const my = locale === 'my'
  const localizedQuestions = my ? [
    { question: 'ပရောဂျက်တစ်ခု ကုန်ကျစရိတ် ဘယ်လောက်ရှိမလဲ။', answer: 'ကုန်ကျစရိတ်က Scope၊ စနစ်ချိတ်ဆက်မှုတွေနဲ့ လိုအပ်ချက်ပေါ် မူတည်ပါတယ်။ ခန့်မှန်းခြေ တွက်ချက်ပေးနိုင်အောင် သင့်ရည်မှန်းချက်ကို အရင်ပြောပြပေးပါ။ အလုပ်မစခင် ပေးအပ်မယ့်ရလဒ်တွေ၊ အဆင့်လိုက် ငွေပေးချေမှုနဲ့ ပြင်ပဝန်ဆောင်မှု ကုန်ကျစရိတ်တွေကို စာနဲ့ရေးထားတဲ့ Proposal မှာ သေချာအတည်ပြုပေးပါတယ်။' },
    { question: 'ဆက်သွယ်ပြီးရင် ဘာတွေ ဆက်လုပ်ရမလဲ။', answer: 'ဖြေရှင်းချင်တဲ့ ပြဿနာ၊ Software ကို တကယ်သုံးမယ့်သူတွေနဲ့ သင့်ဦးစားပေးချက်တွေကို အရင်ဆွေးနွေးပါတယ်။ အဲဒီကနေ လက်တွေ့ကျတဲ့ Scope နဲ့ Timeline ကို အတူသတ်မှတ်နိုင်ပါတယ်။ စုံစမ်းမေးမြန်းရုံ ဒါမှမဟုတ် AI Chat မှာ မေးမြန်းရုံနဲ့ အခကြေးငွေပေးရမယ့် ပရောဂျက်အတွက် ကတိကဝတ် မဖြစ်သွားပါဘူး။' },
    { question: 'ရှိပြီးသား Website ဒါမှမဟုတ် စနစ်ကို ပြန်ပြင်ပေးနိုင်လား။', answer: 'ရပါတယ်။ လက်ရှိ အဆင်မပြေဖြစ်နေတဲ့ အပိုင်းတွေနဲ့ သုံးနေတဲ့ နည်းပညာတွေကို ပြောပြပေးပါ။ အရင်စစ်ဆေးသုံးသပ်ပြီး လိုအပ်တဲ့နေရာပဲ ပြင်တာနဲ့ အသစ်ပြန်ဆောက်တာ ဘယ်ဟာက ပိုအဆင်ပြေမလဲဆိုတာ ဆွေးနွေးပေးနိုင်ပါတယ်။ ပထမဆုံးဆက်သွယ်တဲ့စာမှာ Password တွေ ဒါမှမဟုတ် Customer တွေရဲ့ ကိုယ်ရေးအချက်အလက်တွေတော့ ထည့်မပို့ပါနဲ့နော်။' },
    { question: 'Source Code ကို ဘယ်သူပိုင်ဆိုင်မလဲ၊ Support ကရော ဘာတွေပါမလဲ။', answer: 'Code ပိုင်ဆိုင်မှု၊ ပြင်ပ Software လိုင်စင်တွေ၊ အကောင့်အသုံးပြုခွင့်၊ Handover၊ Support နဲ့ Maintenance အပိုင်းတွေကို ပရောဂျက်သဘောတူညီချက်မှာ အတိအကျ ထည့်သွင်းသတ်မှတ်ထားဖို့ လိုပါတယ်။ Proposal ကို အတည်မပြုခင် ဒီအသေးစိတ်အချက်တွေကို ကျွန်တော်တို့နဲ့ သေချာအတည်ပြုမေးမြန်းနိုင်ပါတယ်။' },
    { question: 'Google မှာ ထိပ်ဆုံးအဆင့် ရောက်မယ်လို့ အာမခံပေးလား။', answer: 'အာမမခံနိုင်ပါဘူး။ Technical SEO၊ Page Content နဲ့ ရှာဖွေရလွယ်ကူမှုတွေကို ကောင်းမွန်အောင် လုပ်ပေးနိုင်ပေမယ့် Indexing နဲ့ Ranking ကို Search Engine တွေကပဲ ဆုံးဖြတ်ပါတယ်။ ရှာဖွေတဲ့စကားလုံး၊ တည်နေရာ၊ ပြိုင်ဆိုင်မှုနဲ့ အချိန်ပေါ်လိုက်ပြီး Ranking က ပြောင်းလဲနိုင်ပါတယ်။' },
  ] : questions
  return (
    <section id="faq" aria-labelledby="faq-heading" className="section-shell bg-[#F8FAFC] py-20 md:py-24">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-14 lg:px-8">
        <div className="lg:col-span-5">
          <span className="section-label">{my ? 'မစတင်ခင် သိထားသင့်တာများ' : 'Before we start'}</span>
          <h2 id="faq-heading" className="mt-4 text-3xl font-normal tracking-tight text-[#0B1220] sm:text-4xl">{my ? 'ပရောဂျက်တစ်ခု အောင်မြင်ဖို့ ရှင်းလင်းတဲ့ နားလည်မှုကနေ စတင်ပါတယ်' : 'Good projects start with clear expectations.'}</h2>
          <p className="mt-4 text-sm leading-7 text-[#52606D] sm:text-base">{my ? 'နောက်တစ်ဆင့် စတင်နိုင်ဖို့ အထောက်အကူဖြစ်မယ့် လက်တွေ့ကျတဲ့ အဖြေတွေပါ။ သင့်ပရောဂျက်အတွက် အသေးစိတ်သိချင်ရင် ကျွန်တော်တို့ Team နဲ့ တိုက်ရိုက်ဆွေးနွေးနိုင်ပါတယ်။' : 'A few practical answers to help you take the next step. For details specific to your project, talk directly with our team.'}</p>
          <Link href={localizedPath(locale, '/terms')} className="mt-5 inline-flex min-h-11 items-center text-sm font-semibold text-[#0284C7] underline underline-offset-4 transition-colors hover:text-[#0B1220]">{my ? 'Website အသုံးပြုမှု စည်းကမ်းချက်များ ဖတ်ရန်' : 'Read our website terms'}</Link>
        </div>
        <div className="divide-y divide-[#D5E3EE] border-y border-[#D5E3EE] bg-white lg:col-span-7">
          {localizedQuestions.map(({ question, answer }, idx) => (
            <details key={question} className="group">
              <summary className="flex min-h-16 list-none items-center justify-between gap-5 px-5 py-4 text-sm font-semibold text-[#0B1220] transition-colors hover:bg-[#F0F9FF] sm:text-base [&::-webkit-details-marker]:hidden">
                <span className="flex items-baseline gap-3.5">
                  <span className="font-mono text-xs font-semibold text-[#0284C7]">0{idx + 1}</span>
                  <span>{question}</span>
                </span>
                <span aria-hidden="true" className="shrink-0 font-mono text-lg text-[#0284C7] group-open:hidden">+</span>
                <span aria-hidden="true" className="hidden shrink-0 font-mono text-lg text-[#0B1220] group-open:block">−</span>
              </summary>
              <p className="border-t border-[#E2E8F0] bg-[#F8FAFC] px-5 py-4 pl-12 text-sm leading-7 text-[#52606D]">{answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}