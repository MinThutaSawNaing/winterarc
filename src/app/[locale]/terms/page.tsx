import Link from 'next/link'
import { notFound } from 'next/navigation'
import PolicyPage, { policyMetadata } from '@/components/PolicyPage'
import { isLocale, localizedPath } from '@/lib/i18n'
import { LOLI_LIMIT } from '@/lib/loli-config'
import { siteName } from '@/lib/site'

type PageProps = { params: Promise<{ locale: string }> }

export async function generateMetadata({ params }: PageProps) {
  const { locale } = await params
  if (!isLocale(locale)) notFound()
  return policyMetadata(
    locale === 'my' ? 'Terms of Use' : 'Terms of Use',
    locale === 'my'
      ? 'Written Project Agreement များနဲ့ ဥပဒေအရ မဖြစ်မနေ ရရှိတဲ့ အခွင့်အရေးများကို မထိခိုက်စေဘဲ Winter Arc Myanmar Website နဲ့ Optional AI Assistant ကို အသုံးပြုရန် စည်းကမ်းချက်များ။'
      : 'Terms for using the Winter Arc Myanmar website and optional AI assistant, separate from written project agreements and mandatory legal rights.',
    '/terms',
    locale
  )
}

export default async function TermsPage({ params }: PageProps) {
  const { locale } = await params
  if (!isLocale(locale)) notFound()
  return (
    <PolicyPage
      locale={locale}
      title={locale === 'my' ? 'Terms of Use' : 'Terms of use'}
      summary={locale === 'my' ? 'ဒီ Terms များက Website နဲ့ Optional AI Assistant အသုံးပြုခြင်းအတွက် ဖြစ်ပါတယ်။ Paid Project များအတွက် သီးခြား Written Project Agreement ချုပ်ဆိုဖို့ လိုအပ်ပါတယ်။' : 'These terms cover this website and its optional assistant. Paid work needs a separate written project agreement.'}
      path="/terms"
      sections={locale === 'my' ? [
        {
          id: 'website-scope',
          title: 'Website Info သာဖြစ်ပြီး Project Contract မဟုတ်ပါ',
          content: <>
            <p>ဒီ Terms များက {siteName} Website ကို သင့်လျော်စွာ အသုံးပြုဖို့ ဖော်ပြထားခြင်း ဖြစ်ပါတယ်။ သင်သဘောမတူပါက Interactive Feature များကို မသုံးပါနှင့်။ သက်ဆိုင်ရာဥပဒေက ပေးအပ်ထားတဲ့ သင့်အခွင့်အရေးများကို ဒီနေရာရှိ ဘယ်အကြောင်းအရာကမှ ဖယ်ရှားခြင်း မရှိပါ။</p>
            <p>Service Description, Example များနဲ့ AI Reply များက General Info သာဖြစ်ပြီး Binding Quote, Offer, Delivery Commitment ဒါမှမဟုတ် Legal / Financial / Security Advice မဟုတ်ပါ။ Website ကြည့်ရှုခြင်း၊ ကျွန်တော်တို့ကို ဆက်သွယ်ခြင်း ဒါမှမဟုတ် Loli နဲ့ Chat ပြောခြင်းတစ်ခုတည်းကြောင့် Paid Engagement မဖြစ်ပေါ်ပါ။ အချက်အလက်များကို အားမကိုးမီ လက်ရှိအသေးစိတ်များကို ကျွန်တော်တို့နဲ့ အတည်ပြုပါ။</p>
          </>,
        },
        {
          id: 'project-agreements',
          title: 'Paid Project များအတွက် Written Agreement လိုအပ်ပါသည်',
          content: <>
            <p>Paid Work မစတင်မီ နှစ်ဖက်က အောက်ပါတို့ကို စာဖြင့် သဘောတူထားသင့်ပါတယ် —</p>
            <ul>
              <li>နှစ်ဖက်၏ အချက်အလက်၊ Scope, Deliverables, Dependencies, Milestones, Acceptance Criteria နဲ့ Change-request Process။</li>
              <li>Fees, Currency, သက်ဆိုင်ရာ Tax များ၊ Invoicing, Payment Date, Deposit နဲ့ Third-party Service Cost များ။</li>
              <li>Cancellation, Termination, Refund နဲ့ လုပ်ဆောင်ပြီးသား Work ဒါမှမဟုတ် Committed Cost များအတွက် ငွေပေးချေမှု။</li>
              <li>Deliverables, Pre-existing Tool, Client Material နဲ့ Third-party Component များရဲ့ Ownership / Licensing နဲ့ Rights များ ဘယ်အချိန် Transfer ဖြစ်မလဲဆိုတာ။</li>
              <li>Confidentiality, Personal-data Responsibility, Hosting &amp; Account Access, Handover, Maintenance, Support Scope / Duration နဲ့ SLA များ။</li>
              <li>အဲ့ဒီ Engagement အတွက် သင့်လျော်တဲ့ Warranty, Liability, Applicable Law နဲ့ Dispute Resolution အစီအစဉ်များ။</li>
            </ul>
            <p>ဒီ Website Terms များက Universal Refund Rule မသတ်မှတ်၊ Project IP ကို Transfer မလုပ်၊ Ongoing Support မထည့်သွင်းသလို Project Jurisdiction ကိုလည်း မသတ်မှတ်ပါ။ မဖြစ်မနေလိုက်နာရတဲ့ ဥပဒေနဲ့အညီ Written Project Agreement ကသာ Engagement ကို သဘောတူထားတဲ့ Terms အတိုင်း အုပ်ချုပ်ပါတယ်။ အလုပ်စဖို့ Authorize မလုပ်မီ ဒါမှမဟုတ် ငွေမပေးမီ မရှင်းလင်းတာများကို မေးမြန်းပါ။</p>
          </>,
        },
        {
          id: 'acceptable-use',
          title: 'Website ကို တာဝန်ယူမှုရှိစွာ အသုံးပြုပါ',
          content: <ul>
            <li>ဥပဒေနဲ့မညီတဲ့ လုပ်ရပ်၊ Harassment, Impersonation ဒါမှမဟုတ် ထုတ်ဖော်ခွင့်မရှိတဲ့ Content များ Share ဖို့ ဒီ Site ကို မသုံးပါနှင့်။</li>
            <li>Malicious Code မထည့်ပါနှင့်၊ Service များကို Overload မလုပ်ပါနှင့်၊ Unauthorized Access မစမ်းသပ်ပါနှင့်၊ Secret များ မထုတ်ယူပါနှင့်၊ တခြား Visitor များကို မနှောင့်ယှက်ပါနှင့်။</li>
            <li>Usage Control များကို Bypass မလုပ်ပါနှင့်၊ Automated Abusive Request များ မပို့ပါနှင့်၊ Assistant ရဲ့ Question Limit ကို ရှောင်လွှဲဖို့ မကြိုးစားပါနှင့်။</li>
            <li>Inquiry အတွက် လိုအပ်တဲ့ Info ကိုသာ Share ပါ။ Confidential ဒါမှမဟုတ် Sensitive Material မပို့မီ သင့်လျော်တဲ့ Channel ကို စီစဉ်ပါ။</li>
          </ul>,
        },
        {
          id: 'ai-terms',
          title: 'Loli သည် Optional AI Assistant ဖြစ်ပါသည်',
          content: <>
            <p>Loli က APIFree.ai နဲ့ Configured Downstream Model ကို သုံးပြီး Reply ထုတ်ပေးပါတယ်။ Reply များက မှားယွင်းခြင်း၊ မပြည့်စုံခြင်း ဒါမှမဟုတ် Out of Date ဖြစ်နိုင်ပြီး Pricing, Deadline, Contract ဒါမှမဟုတ် Result အတွက် ကတိများ မဟုတ်ပါ။ Project အသေးစိတ်ကို လူကိုယ်တိုင် အတည်ပြုရပါမယ်။ Availability ကို အာမမခံပါ။ လက်ရှိ Free Allowance က Browser Usage Record တစ်ခုလျှင် အောင်မြင်စွာ ဖြေဆိုပြီးသား မေးခွန်း {LOLI_LIMIT} ခု ဖြစ်ပါတယ်။</p>
            <p>Message မပို့မီ Privacy Acknowledgment &amp; Consent Checkbox ကို ကိုယ်တိုင် အမှန်ခြစ်ပါ။ နောက်ဆုံး Chat Message အများဆုံး ၆ ခုကို AI Processing အတွက် ကျွန်တော်တို့ Server မှတစ်ဆင့် ပို့ပါတယ်။ နောက်ထပ်မပို့ဖို့ Uncheck လုပ်နိုင်သလို Direct Contact ကိုလည်း သုံးနိုင်ပါတယ်။ <Link href={localizedPath(locale, '/privacy')}>Privacy Policy</Link> နဲ့ <Link href={localizedPath(locale, '/cookies')}>Cookie Policy</Link> တို့မှာ Usage Cookie, Temporary Memory, Provider Processing နဲ့ Deletion Limit များကို ရှင်းပြထားပါတယ်။ AI Chat ကို Confidential Client Workspace အဖြစ် မယူဆပါနှင့်၊ Sensitive Info များလည်း မပို့ပါနှင့်။</p>
          </>,
        },
        {
          id: 'website-materials',
          title: 'Website Material များနှင့် Third-party Service များ',
          content: <>
            <p>Website Text, Graphics, Code နဲ့ Branding များက သက်ဆိုင်ရာ Owner များရဲ့ Intellectual Property Rights နဲ့ License များအောက်မှာ ရှိနေပါတယ်။ Legitimate Reference အတွက် Site ကို ကြည့်ရှုပြီး Link များ Share နိုင်ပါတယ်။ Ownership ဒါမှမဟုတ် General Redistribution License ပေးထားခြင်း မရှိပါ။ ဥပဒေက ခွင့်ပြုထားတဲ့ အသုံးပြုမှုများကို ဆက်လက်ခွင့်ပြုပါတယ်။ Client Name, Logo နဲ့ Third-party Brand များက သက်ဆိုင်ရာ Owner များရဲ့ ပစ္စည်းဖြစ်ပြီး ဒီ Site မှာ ဖော်ပြထားရုံနဲ့ Endorsement ဒါမှမဟုတ် Partnership ကို မသတ်မှတ်ပါ။</p>
            <p>External Website, Email နဲ့ Messaging Service များမှာ ကိုယ်ပိုင် Terms နဲ့ Privacy Practice များ ရှိပါတယ်။ ၎င်းတို့ရဲ့ Availability နဲ့ Content ကို ကျွန်တော်တို့ မထိန်းချုပ်ပါ။ Service တစ်ခုဆီ Link ပေးထားခြင်းက အဲ့ဒီ Service ကို အာမခံခြင်း မဟုတ်ပါ။</p>
          </>,
        },
        {
          id: 'availability-rights',
          title: 'Availability, Liability နှင့် Mandatory Rights',
          content: <>
            <p>Website Info များ အသုံးဝင်နေစေဖို့ ရည်ရွယ်ပေမယ့် Uninterrupted Access, Error-free Content, ခြိမ်းခြောက်မှုအားလုံးကို တားဆီးနိုင်တဲ့ Security ဒါမှမဟုတ် Business / SEO Ranking Result တစ်ခုခုကို အာမမခံပါ။ Maintenance, Security, Misuse ဒါမှမဟုတ် Provider Availability အကြောင်းရင်းများကြောင့် Feature များကို Change ဒါမှမဟုတ် Suspend လုပ်နိုင်ပါတယ်။ သင့်အတွက် အရေးကြီးတဲ့ Data များရဲ့ Copy ကို ကိုယ်တိုင်သိမ်းထားပါ။</p>
            <p>သက်ဆိုင်ရာဥပဒေက ခွင့်ပြုတဲ့ အတိုင်းအတာအတွင်း Website Info နဲ့ Optional Assistant ကို As-available ပေးထားပြီး Accuracy, Fitness ဒါမှမဟုတ် Availability အတွက် ထပ်ဆောင်း Warranty မပေးပါ။ ဆုံးရှုံးမှုတစ်ခုအတွက် Liability က သက်ဆိုင်ရာဥပဒေနဲ့ Written Agreement အပေါ် မူတည်ပါတယ်။ ဒီ Terms များက Blanket Exclusion ဒါမှမဟုတ် Fixed Liability Cap မသတ်မှတ်ပါ။</p>
            <p>ဥပဒေအရ Exclude ဒါမှမဟုတ် Limit မလုပ်နိုင်တဲ့ Liability ကို ဒီနေရာရှိ ဘယ်အကြောင်းအရာကမှ ဖယ်ရှားကန့်သတ်ခြင်း မပြုပါ။ Mandatory Consumer Protection, Remedy နဲ့ စွန့်လွှတ်၍မရတဲ့ အခွင့်အရေးများကိုလည်း မပယ်ဖျက်ပါ။ Concern ရှိပါက အောက်ပါ Contact Info မှတစ်ဆင့် ဆက်သွယ်နိုင်ပြီး အဲ့ဒီလိုဆက်သွယ်ခြင်းက သင်အသုံးပြုနိုင်တဲ့ Legal Remedy ဒါမှမဟုတ် Authority ထံ တိုင်ကြားခွင့်ကို မတားဆီးပါ။ ဒီ Website Terms များက သီးသန့် Court ဒါမှမဟုတ် Jurisdiction မရွေးချယ်ထားပါ။</p>
          </>,
        },
        {
          id: 'terms-changes',
          title: 'Changes နှင့် Questions',
          content: <p>Site ပြောင်းလဲမှုနဲ့အညီ ဒီ Website Terms များကို Update လုပ်ပြီး အပေါ်က Date ကို ပြောင်းနိုင်ပါတယ်။ Revision များက လက်ရှိ Written Project Agreement ကို အဲ့ဒီ Contract နဲ့ ဥပဒေက လိုအပ်တဲ့ Agreement Process မရှိဘဲ ပြန်ရေးခြင်း မပြုပါ။ Website ဖော်ပြချက်ကို အားမကိုးမီ ဒါမှမဟုတ် Project မစတင်မီ မရှင်းလင်းတာရှိပါက ကျွန်တော်တို့ကို ဆက်သွယ်ပါ။</p>,
        },
      ] : [
        {
          id: 'website-scope',
          title: 'Website information, not a project contract',
          content: (
            <>
              <p>
                These terms describe acceptable use of the {siteName} website. If you do not agree, do not use its interactive features. Nothing here removes rights that applicable law gives you regardless of these terms.
              </p>
              <p>
                Service descriptions, examples, and AI replies are general information, not a binding quote, offer, delivery commitment, or professional legal, financial, or security advice. Browsing, contacting us, or chatting with Loli does not by itself create a paid engagement. Confirm current details with us before relying on them.
              </p>
            </>
          ),
        },
        {
          id: 'project-agreements',
          title: 'Paid projects require written agreement',
          content: (
            <>
              <p>Before paid work starts, the parties should agree in writing on:</p>
              <ul>
                <li>The parties&apos; identities, scope, deliverables, dependencies, milestones, acceptance criteria, and change-request process.</li>
                <li>Fees, currency, applicable taxes, invoicing, payment dates, deposits, and any third-party service costs.</li>
                <li>Cancellation, termination, refunds, and payment for work already performed or committed costs.</li>
                <li>Ownership and licensing of deliverables, pre-existing tools, client materials, third-party components, and when any rights transfer.</li>
                <li>Confidentiality, personal-data responsibilities, hosting and account access, handover, maintenance, support scope and duration, and any service levels.</li>
                <li>Warranties, liability, applicable law, and dispute arrangements suitable for that engagement.</li>
              </ul>
              <p>
                These website terms do not set a universal refund rule, transfer project intellectual property, include ongoing support, or fix a project jurisdiction. A written project agreement governs the engagement on its agreed terms, subject to mandatory law. Ask for clarification before authorizing work or making payment.
              </p>
            </>
          ),
        },
        {
          id: 'acceptable-use',
          title: 'Use the site responsibly',
          content: (
            <ul>
              <li>Do not use the website for unlawful activity, harassment, impersonation, or sharing material you have no right to disclose.</li>
              <li>Do not introduce malicious code, overload services, probe for unauthorized access, extract secrets, or interfere with other visitors.</li>
              <li>Do not bypass usage controls, automate abusive requests, or attempt to evade the assistant&apos;s question limit.</li>
              <li>Share only information needed for an inquiry. Arrange an appropriate channel before sending confidential or sensitive material.</li>
            </ul>
          ),
        },
        {
          id: 'ai-terms',
          title: 'Loli is optional AI assistance',
          content: (
            <>
              <p>
                Loli generates replies using APIFree.ai and a configured downstream model. Replies may be inaccurate, incomplete, or out of date and are not promises about pricing, deadlines, contracts, or results. A human must confirm project details. Availability is not guaranteed, and the current free allowance is {LOLI_LIMIT} successful questions per browser usage record.
              </p>
              <p>
                Before sending, actively check the privacy acknowledgment and consent checkbox. Up to the last six messages are sent through our server for AI processing. You may uncheck it to stop future sending or use direct contact instead. The <Link href={localizedPath(locale, '/privacy')}>privacy policy</Link> and <Link href={localizedPath(locale, '/cookies')}>cookie policy</Link> explain the usage cookie, temporary memory, provider processing, and deletion limits. Do not treat AI chat as a confidential client workspace or submit sensitive information.
              </p>
            </>
          ),
        },
        {
          id: 'website-materials',
          title: 'Website materials and third-party services',
          content: (
            <>
              <p>
                Website text, graphics, code, and branding remain subject to their respective owners&apos; intellectual-property rights and any applicable licenses. You may view the site and share links for legitimate reference; no ownership or general redistribution license is granted. Uses permitted by law remain permitted. Client names, logos, and third-party marks belong to their respective owners; their appearance does not itself establish endorsement or a partnership.
              </p>
              <p>
                External websites, email, and messaging services have their own terms and privacy practices. We do not control their availability or content. Linking to a service is not a guarantee about it.
              </p>
            </>
          ),
        },
        {
          id: 'availability-rights',
          title: 'Availability, responsibility, and mandatory rights',
          content: (
            <>
              <p>
                We aim to keep website information useful but do not guarantee uninterrupted access, error-free content, security against every threat, or any business or search-ranking outcome. Features may be changed or suspended for maintenance, security, misuse, or provider availability. Keep your own copies of information important to you.
              </p>
              <p>
                To the extent permitted by applicable law, website information and the optional assistant are provided as available without additional warranties about accuracy, fitness, or availability. Responsibility for a particular loss depends on applicable law and any relevant written agreement; these terms do not impose a blanket exclusion or a fixed liability cap.
              </p>
              <p>
                Nothing here excludes or limits liability that cannot legally be excluded or limited, or waives mandatory consumer protections, remedies, or other non-waivable rights. Raise a concern using the contact details below; that does not prevent you from using any legal remedy or authority available to you. No exclusive court or governing jurisdiction is selected by these website terms.
              </p>
            </>
          ),
        },
        {
          id: 'terms-changes',
          title: 'Changes and questions',
          content: <p>We may revise these website terms as the site changes and update the date above. Revisions do not rewrite an existing written project agreement without the agreement process required by that contract and applicable law. Contact us if anything is unclear before relying on a website statement or starting a project.</p>,
        },
      ]}
    />
  )
}