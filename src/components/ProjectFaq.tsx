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
    { question: 'Project တစ်ခုအတွက် Cost ဘယ်လောက်ကျမလဲ?', answer: 'Cost က Project Scope, Integration များနဲ့ Delivery Requirement များပေါ် မူတည်ပါတယ်။ Estimate တွက်ချက်နိုင်ဖို့ သင့် Goal များကို မျှဝေပေးပါ။ အလုပ်မစတင်မီ Deliverables, Payment Milestone များနဲ့ Third-party Cost များကို Written Proposal မှာ ရှင်းရှင်းလင်းလင်း အတည်ပြုထားပါမယ်။' },
    { question: 'ဆက်သွယ်ပြီးနောက် ဘာတွေ ဆက်ဖြစ်မလဲ?', answer: 'ဖြေရှင်းလိုတဲ့ ပြဿနာ၊ Software အသုံးပြုမယ့် User များနဲ့ သင့် Priority များကို ဆွေးနွေးပါတယ်။ အဲ့ဒီကနေ လက်တွေ့ကျတဲ့ Scope နဲ့ Proposed Timeline ကို သတ်မှတ်နိုင်ပါတယ်။ Inquiry ပို့ခြင်း ဒါမှမဟုတ် AI Chat မှာ မေးမြန်းခြင်းက Paid Project အတွက် ကတိကဝတ် မဖြစ်သွားပါဘူး။' },
    { question: 'လက်ရှိ Website ဒါမှမဟုတ် System ကို ပိုကောင်းအောင် ပြင်ဆင်ပေးနိုင်ပါသလား?', answer: 'ရပါတယ်။ အဆင်မပြေတဲ့အချက်များနဲ့ လက်ရှိအသုံးပြုနေတဲ့ Tech Stack ကို ပြောပြပါ။ Initial Review လုပ်ပြီး လိုအပ်တဲ့အပိုင်းကိုပဲ ပြင်ဆင်တာ ဒါမှမဟုတ် Rebuild လုပ်တာ ဘယ်ဟာက ပိုသင့်တော်မလဲ ဆွေးနွေးနိုင်ပါတယ်။ ပထမဆုံး Message မှာ Password များ ဒါမှမဟုတ် Customer Private Data များကို မပို့ပါနှင့်။' },
    { question: 'Source Code ကို ဘယ်သူပိုင်ဆိုင်မလဲ၊ Support ပိုင်း ဘာတွေပါဝင်မလဲ?', answer: 'Code Ownership, Third-party License များ၊ Account Access, Handover, Support နဲ့ Maintenance ပိုင်းကို Project Agreement မှာ အတိအကျ သတ်မှတ်ရပါတယ်။ Proposal ကို Approve မလုပ်မီ ဒီအသေးစိတ်အချက်များကို ကျွန်တော်တို့ထံ အတည်ပြုမေးမြန်းနိုင်ပါတယ်။' },
    { question: 'Google Search မှာ Top Ranking ရမယ်လို့ အာမခံပါသလား?', answer: 'အာမမခံပါဘူး။ Technical SEO, Page Content နဲ့ Discoverability ကို မြှင့်တင်ပေးနိုင်ပေမယ့် Indexing နဲ့ Ranking ကို Search Engine များကသာ ဆုံးဖြတ်ပါတယ်။ Ranking က Keyword, Location, Competition နဲ့ အချိန်ကာလအလိုက် ပြောင်းလဲနိုင်ပါတယ်။' },
  ] : questions
  return (
    <section id="faq" aria-labelledby="faq-heading" className="section-shell bg-[var(--color-bg-alt)] py-20 md:py-28">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20 lg:px-8">
        <div>
          <span className="section-label">{my ? 'မစတင်မီ သိထားရန်' : 'Before we start'}</span>
          <h2 id="faq-heading" className="mt-5 text-3xl font-bold tracking-tight sm:text-4xl">{my ? 'ကောင်းမွန်တဲ့ Project များက ရှင်းလင်းတဲ့ Expectation များကနေ စတင်ပါတယ်။' : 'Good projects start with clear expectations.'}</h2>
          <p className="mt-5 text-base leading-8 text-[var(--color-muted)]">{my ? 'နောက်တစ်ဆင့် ဆက်လက်ဆောင်ရွက်နိုင်ဖို့ အထောက်အကူဖြစ်စေမယ့် လက်တွေ့ကျတဲ့ အဖြေများ။ သင့် Project နဲ့ သက်ဆိုင်တဲ့ အသေးစိတ်အချက်များအတွက် ကျွန်တော်တို့ Team နဲ့ တိုက်ရိုက် ဆွေးနွေးပါ။' : 'A few practical answers to help you take the next step. For details specific to your project, talk directly with our team.'}</p>
          <a href={localizedPath(locale, '/terms')} className="mt-5 inline-flex min-h-11 items-center font-semibold text-[var(--color-brand-deep)] underline underline-offset-4">{my ? 'Website Terms of Use ကို ဖတ်ရှုပါ' : 'Read our website terms'}</a>
        </div>
        <div className="divide-y divide-[var(--color-line)] border-y border-[var(--color-line)]">
          {localizedQuestions.map(({ question, answer }) => (
            <details key={question} className="group py-2">
              <summary className="flex min-h-16 list-none items-center justify-between gap-5 rounded-lg py-4 text-base font-semibold [&::-webkit-details-marker]:hidden">
                {question}
                <span aria-hidden="true" className="shrink-0 text-xl text-[var(--color-brand)] group-open:hidden">+</span>
                <span aria-hidden="true" className="hidden shrink-0 text-xl text-[var(--color-brand)] group-open:block">−</span>
              </summary>
              <p className="pb-5 pr-6 text-sm leading-7 text-[var(--color-muted)]">{answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}