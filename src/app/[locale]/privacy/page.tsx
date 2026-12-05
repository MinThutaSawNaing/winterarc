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
    locale === 'my' ? 'Privacy Policy' : 'Privacy Policy',
    locale === 'my'
      ? 'Website Request များ၊ Direct Contact, Optional AI Chat, Usage Cookie များနဲ့ Privacy Choice များကို Winter Arc Myanmar က ကိုင်တွယ်ပုံ။'
      : 'How Winter Arc Myanmar handles website requests, direct contact, optional AI chat, usage cookies, and privacy choices.',
    '/privacy',
    locale
  )
}

export default async function PrivacyPage({ params }: PageProps) {
  const { locale } = await params
  if (!isLocale(locale)) notFound()
  return (
    <PolicyPage
      locale={locale}
      title={locale === 'my' ? 'Privacy Policy' : 'Privacy policy'}
      summary={locale === 'my' ? 'Website ကို ကြည့်ရှုတဲ့အခါ၊ ကျွန်တော်တို့ထံ ဆက်သွယ်တဲ့အခါနဲ့ Optional AI Assistant Loli ကို အသုံးပြုတဲ့အခါ သင့် Data များကို ဘယ်လို ကိုင်တွယ်အသုံးပြုသလဲ ရှင်းပြထားပါတယ်။' : 'What information is handled when you browse this website, contact us, or choose to use Loli, our optional AI assistant.'}
      path="/privacy"
      sections={locale === 'my' ? [
        {
          id: 'scope',
          title: 'ဒီ Notice ရဲ့ အကျုံးဝင်မှု',
          content: <p>ဒီ Notice က {siteName} Website အကြောင်းကို ဖော်ပြပါတယ်။ Privacy ဆိုင်ရာ ကိစ္စများအတွက် အောက်ပါ Contact Info မှတစ်ဆင့် Website Operator ကို ဆက်သွယ်နိုင်ပါတယ်။ Client ဒါမှမဟုတ် End-user Data များကို မမျှဝေမီ Project-specific Data Handling ကို စာဖြင့် သီးခြားသဘောတူထားသင့်ပါတယ်။</p>,
        },
        {
          id: 'browsing-contact',
          title: 'Website ကြည့်ရှုခြင်းနှင့် Direct Contact',
          content: <>
            <p>Website ကို ပြသဖို့ IP Address, Browser Info, Requested URL နဲ့ Request Time တို့လို Technical Info များ ပါဝင်ပါတယ်။ Hosting Service က Access, Security နဲ့ Error Log များကို သိမ်းထားနိုင်ပါတယ်။ လက်ရှိ Website Source Code မှာ Analytics, Advertising ဒါမှမဟုတ် Tracking Integration များ မပါဝင်ပါ။ ဒါပေမယ့် Hosting Service မှာ Log မရှိဘူးလို့ ဆိုလိုခြင်း မဟုတ်ပါ။</p>
            <p>Email ပို့ခြင်း၊ ဖုန်းခေါ်ခြင်း ဒါမှမဟုတ် ချိတ်ဆက်ထားတဲ့ Messaging Service ကို အသုံးပြုပါက သင်မျှဝေတဲ့ Contact Detail နဲ့ အချက်အလက်များကို ကျွန်တော်တို့ လက်ခံရရှိပြီး သင့် Inquiry, Project ဒါမှမဟုတ် Support Request ကို ဆွေးနွေးဖို့ အသုံးပြုပါတယ်။ Email နဲ့ Messaging Provider များက ၎င်းတို့ရဲ့ Terms အရ Message နဲ့ Service Log များကို သိမ်းထားနိုင်ပါတယ်။ External Link များကို ဖွင့်တဲ့အခါ သက်ဆိုင်ရာ Service ရဲ့ Privacy Practice များလည်း ပါဝင်လာပါတယ်။</p>
          </>,
        },
        {
          id: 'language-location',
          title: 'Language Preference နှင့် Country-level Location',
          content: <>
            <p>သင်က Language ကို ကိုယ်တိုင်ရွေးချယ်မှသာ <code>site_language</code> Cookie က သင့်ရွေးချယ်မှုကို မှတ်ထားဖို့ ၁ နှစ်ကြာ သိမ်းထားပါတယ်။ Value က English အတွက် <code>en</code> ဒါမှမဟုတ် Burmese အတွက် <code>my</code> ဖြစ်ပါတယ်။ ပုံမှန်ကြည့်ရှုရုံ ဒါမှမဟုတ် Automatic Language Routing ကြောင့် ဒီ Cookie ကို မသိမ်းပါ။</p>
            <p>သိမ်းထားတဲ့ Language Preference မရှိပါက Initial Language Routing အတွက် Hosting Service က ပေးတဲ့ Country-level Geolocation ကို အသုံးပြုနိုင်ပါတယ်။ ဒါက တိကျတဲ့ GPS Location မဟုတ်သလို သင့် IP ကို ရှာဖို့ Third-party IP Lookup Service ဆီ Request ထပ်မပို့ပါ။ Automatic Routing တစ်ခုတည်းနဲ့ <code>site_language</code> ကို မသိမ်းပါ။ Language ကို အချိန်မရွေး ပြောင်းနိုင်ပြီး Cookie ကို Browser Settings ကနေ ဖျက်နိုင်ပါတယ်။</p>
          </>,
        },
        {
          id: 'optional-ai',
          title: 'Optional AI Chat နှင့် သင့်ရွေးချယ်ခွင့်',
          content: <>
            <p>Loli ကို သုံးမသုံး သင်ကိုယ်တိုင် ရွေးချယ်နိုင်ပါတယ်။ Message မပို့မီ Default အနေနဲ့ Unchecked ဖြစ်နေတဲ့ Privacy Acknowledgment &amp; Consent Checkbox ကို ကိုယ်တိုင် အမှန်ခြစ်ပေးရပါမယ်။ Server ကလည်း Chat Request တိုင်းမှာ အဲ့ဒီ Acknowledgment ကို လိုအပ်ပါတယ်။ သင့်ရွေးချယ်မှုကို React Component Memory ထဲမှာသာ ထားရှိပြီး Consent Cookie ဒါမှမဟုတ် Browser Storage မှာ မသိမ်းပါ။ Page Reload ဒါမှမဟုတ် Remount လုပ်ပါက ထပ်မံရွေးချယ်ရပါမယ်။</p>
            <p>Message ပို့တဲ့အခါ လက်ရှိ Message နဲ့ လတ်တလော Assistant Reply များအပါအဝင် နောက်ဆုံး Chat Message အများဆုံး ၆ ခုကို ကျွန်တော်တို့ Server မှတစ်ဆင့် APIFree.ai နဲ့ Assistant အတွက် Configure လုပ်ထားတဲ့ Downstream AI Model Provider ထံ ပို့ပါတယ်။ Reply ထုတ်ပေးဖို့ အဲ့ဒီ Message များနဲ့ Website Instruction များကို သုံးပါတယ်။ Configured Provider က ပြောင်းလဲနိုင်တာကြောင့် ၎င်းရဲ့ Identity ဒါမှမဟုတ် Processing Terms ကို အတည်ပြုလိုပါက Chat မသုံးမီ ကျွန်တော်တို့ထံ ဆက်သွယ်ပါ။</p>
            <p>Password, Payment Detail, ID Document, Sensitive Personal Data, Confidential Project Material ဒါမှမဟုတ် တခြားသူရဲ့ Personal Data များ မပို့ပါနှင့်။ အဲ့ဒီအစား <Link href={localizedPath(locale, '/#contact')}>Direct Contact</Link> ကို သုံးပြီး Sensitive Info အတွက် သင့်လျော်တဲ့ Channel ကို ဦးစွာဆွေးနွေးနိုင်ပါတယ်။</p>
          </>,
        },
        {
          id: 'storage-retention',
          title: 'Storage, Logs နှင့် Retention Limits',
          content: <>
            <p>ပြသထားတဲ့ Chat History ကို React Memory ထဲမှာသာ ထားရှိပြီး ဒီ Website Implementation အရ localStorage, sessionStorage ဒါမှမဟုတ် Chat-history Database မှာ မသိမ်းပါ။ Page Reload ဒါမှမဟုတ် Component Remount လုပ်ပါက Local Conversation က Reset ဖြစ်သွားပါတယ်။ Chat Panel ကို ပိတ်လိုက်ရုံနဲ့ ရှင်းသွားမယ်လို့ မဆိုလိုပါ။</p>
            <p>ဘယ်နေရာမှာမှ Data မသိမ်းထားဘူးဆိုတဲ့ ကတိမဟုတ်ပါ။ Hosting, APIFree.ai, Downstream Model Provider နဲ့ Email / Messaging Service များက ၎င်းတို့ရဲ့ Configuration နဲ့ Terms အရ Request Metadata, Message ဒါမှမဟုတ် Operational Log များကို သိမ်းထားနိုင်ပါတယ်။ Operator က အဲ့ဒီ Provider များရဲ့ Retention, Deletion, Model-training Practice နဲ့ Processing Terms များကို အတည်ပြုရပါမယ်။ ဒီနေရာမှာ Fixed Retention Period ဒါမှမဟုတ် No-training Promise မသတ်မှတ်ထားပါ။ Direct Contact Message များကလည်း Operator ရဲ့ Mailbox နဲ့ Project Record များမှာ ကျန်ရှိနိုင်ပါတယ်။</p>
            <p>AI အဖြေ အောင်မြင်စွာ ရရှိပြီးနောက် Signed <code>loli_usage</code> Cookie က Random ID, သုံးပြီးသား Question Count နဲ့ Expiry Time ကို မှတ်သားပြီး အဲ့ဒီ Browser အတွက် မေးခွန်း {LOLI_LIMIT} ခု Allowance ကို ထိန်းသိမ်းပါတယ်။ Chat Text မပါဝင်ပါ။ စောစီးစွာ မဖျက်ပါက နောက်ဆုံးအောင်မြင်တဲ့ အဖြေကနေ 365 ရက်အထိ တည်ရှိပါတယ်။ <Link href={localizedPath(locale, '/cookies')}>Cookie Inventory &amp; Controls</Link> ကို ကြည့်ပါ။</p>
          </>,
        },
        {
          id: 'purposes-providers',
          title: 'Purposes, Providers နှင့် International Processing',
          content: <>
            <p>Website ကို Deliver လုပ်ပြီး Secure ဖြစ်စေဖို့၊ Language Route လုပ်ပြီး သင်ရွေးထားတဲ့ Language ကို မှတ်မိဖို့၊ Inquiry များကို ဖြေကြားဖို့၊ သင်တောင်းဆိုတဲ့ Chat Reply များ ထုတ်ပေးဖို့နဲ့ Chat Allowance ထိန်းသိမ်းဖို့ Data များကို Handle လုပ်ပါတယ်။ Checkbox က Optional AI Chat ပို့မပို့ ရွေးချယ်ခွင့်ပေးခြင်းဖြစ်ပြီး မသက်ဆိုင်တဲ့ အသုံးပြုမှုအားလုံးအတွက် Blanket Consent မဟုတ်သလို Processing Activity တစ်ခုချင်းစီအတွက် Lawful Basis သတ်မှတ်ရမယ့် လိုအပ်ချက်ကိုလည်း အစားမထိုးပါ။</p>
            <p>Hosting, AI, Email နဲ့ Messaging Service များက မြန်မာနိုင်ငံပြင်ပအပါအဝင် သင့်နိုင်ငံပြင်ပမှာ Data ကို Process လုပ်နိုင်ပါတယ်။ Operator က လက်တွေ့သုံးတဲ့ Service များနဲ့ Audience အတွက် သက်ဆိုင်ရာ Lawful Basis, Processing Location, Contractual Safeguard နဲ့ Cross-border Requirement များကို အတည်ပြုရပါမယ်။ ဒီ Notice က သီးခြား Certification, Transfer Safeguard ဒါမှမဟုတ် Universal Legal Compliance ရှိတယ်လို့ Claim မလုပ်ပါ။</p>
          </>,
        },
        {
          id: 'choices-rights',
          title: 'Consent ရုပ်သိမ်းခြင်း၊ Requests နှင့် သင့်အခွင့်အရေးများ',
          content: <>
            <p>နောက်ထပ် Message ပို့ခြင်းကို ရပ်တန့်ဖို့ Chat Consent Checkbox ကို Uncheck လုပ်ပါ။ ဒါက ပို့ပြီးသား Request ကို ပြန်ရုပ်သိမ်းခြင်း၊ Provider Log များဖျက်ခြင်း ဒါမှမဟုတ် ရှိပြီးသား Usage Cookie ဖယ်ရှားခြင်း မဖြစ်ပါ။ Cookie ဖယ်ရှားဖို့ Browser Settings ကနေ ဒီ Site ရဲ့ Cookie များကို ဖျက်ပါ။ Local Chat Memory ရှင်းဖို့ Page ကို Reload လုပ်ပါ ဒါမှမဟုတ် ထွက်ပါ။ Consent ကို Persist မလုပ်ထားတာကြောင့် နောက်တစ်ကြိမ် ဝင်ရောက်ချိန်မှာ ပြန်ရွေးချယ်ရပါမယ်။</p>
            <p>သက်ဆိုင်ရာ ဥပဒေအပေါ်မူတည်ပြီး သင့် Data ကို Access, Correct, Delete, Restrict, Object လုပ်ခွင့်၊ Consent ရုပ်သိမ်းခွင့်၊ Copy ရယူခွင့် ဒါမှမဟုတ် သက်ဆိုင်ရာ Authority ထံ တိုင်ကြားခွင့်တို့ ရှိနိုင်ပါတယ်။ သင့် Data အကြောင်း မေးမြန်းဖို့ ဒါမှမဟုတ် အခွင့်အရေးများ ကျင့်သုံးဖို့ ကျွန်တော်တို့ကို ဆက်သွယ်နိုင်ပါတယ်။ Request ကို Verify လုပ်ဖို့ သင့်လျော်တဲ့ Info လိုအပ်နိုင်ပြီး Independent Provider များထံရှိ Record များ ဒါမှမဟုတ် ဥပဒေအရ သိမ်းရတဲ့ Record များအပါအဝင် ကန့်သတ်ချက်များကို ရှင်းပြပေးပါမယ်။ Consent ရုပ်သိမ်းခြင်းက တရားဝင် ဆောင်ရွက်ပြီးသား Processing ကို နောက်ကြောင်းပြန် မပယ်ဖျက်ပါ။</p>
          </>,
        },
        {
          id: 'privacy-changes',
          title: 'ဒီ Notice ကို Update လုပ်ခြင်း',
          content: <p>Website ဒါမှမဟုတ် Provider များ ပြောင်းလဲတဲ့အခါ ဒီ Notice ကို Update လုပ်နိုင်ပါတယ်။ အပေါ်က ရက်စွဲက နောက်ဆုံး Revision ကို ဖော်ပြပါတယ်။ Feature အသစ် ဒါမှမဟုတ် ပြောင်းလဲထားတဲ့ Feature မှတစ်ဆင့် Data မမျှဝေမီ ပြန်လည်ဖတ်ရှုပါ။</p>,
        },
      ] : [
        {
          id: 'scope',
          title: 'Who this notice covers',
          content: (
            <p>
              This notice describes the {siteName} website. Use the contact details below to reach the website operator about privacy. Project-specific data handling should be agreed separately in writing before sharing client or end-user data.
            </p>
          ),
        },
        {
          id: 'browsing-contact',
          title: 'Browsing and direct contact',
          content: (
            <>
              <p>
                Website delivery involves technical information such as IP address, browser information, requested URLs, and request times. The hosting service may keep access, security, and error logs. There are no analytics, advertising, or tracking integrations in the current website source; this does not mean the hosting service has no logs.
              </p>
              <p>
                If you email, call, or use a linked messaging service, we receive the contact details and information you choose to share and use them to discuss your inquiry, project, or support request. Email and messaging providers may keep messages and service logs under their own terms. Following external links also involves the destination service and its privacy practices.
              </p>
            </>
          ),
        },
        {
          id: 'language-location',
          title: 'Language preference and country-level location',
          content: <>
            <p>Only after you manually select a language, a <code>site_language</code> cookie remembers your choice for one year. Its value is <code>en</code> for English or <code>my</code> for Burmese. Simply browsing or automatic language routing does not set this preference cookie.</p>
            <p>When there is no saved language preference, country-level geolocation supplied by the hosting service may be used for initial language routing. This is not precise GPS location, and we do not make an additional request to a third-party IP lookup service to locate your IP address. Automatic routing alone does not store <code>site_language</code>. You can change the language manually at any time and remove the cookie in your browser settings.</p>
          </>,
        },
        {
          id: 'optional-ai',
          title: 'Optional AI chat and your choice',
          content: (
            <>
              <p>
                Loli is optional. Before sending a message, you must actively check the initially unchecked privacy acknowledgment and consent checkbox. The server requires that acknowledgment for chat requests. Your choice is held only in the current React component memory, not saved in a consent cookie or browser storage, and must be made again after a reload or remount.
              </p>
              <p>
                When you send, up to the last six conversation messages, including your current message and recent assistant replies, go through our server to APIFree.ai and the downstream model provider configured for the assistant. These messages and website instructions are used to generate a reply. The configured provider may change; contact us before using chat if you need its identity or processing terms confirmed.
              </p>
              <p>
                Do not send passwords, payment details, identity documents, sensitive personal information, confidential project material, or someone else&apos;s personal data. You can use <Link href={localizedPath(locale, '/#contact')}>direct contact</Link> instead and discuss a suitable channel for sensitive information first.
              </p>
            </>
          ),
        },
        {
          id: 'storage-retention',
          title: 'Storage, logs, and retention limits',
          content: (
            <>
              <p>
                The displayed conversation is held in React memory, not persisted to localStorage, sessionStorage, or a chat-history database by this website implementation. A reload or component remount resets that local conversation. Closing the chat panel alone does not necessarily clear it.
              </p>
              <p>
                This is not a promise that no information is stored anywhere. Hosting, APIFree.ai, the downstream model provider, and email or messaging services may retain request metadata, messages, or operational logs according to their actual configuration and terms. The operator must confirm those providers&apos; retention, deletion, model-training practices, and processing terms; no fixed retention period or no-training promise is established here. Direct correspondence may also remain in the operator&apos;s mailbox and project records.
              </p>
              <p>
                After a successful AI answer, a signed <code>loli_usage</code> cookie records a random identifier, the number of questions used, and an expiry time to enforce the {LOLI_LIMIT}-question allowance for that browser. It contains no chat text. It lasts up to 365 days from the latest successful answer, unless removed sooner. See the <Link href={localizedPath(locale, '/cookies')}>cookie inventory and controls</Link>.
              </p>
            </>
          ),
        },
        {
          id: 'purposes-providers',
          title: 'Purposes, providers, and international processing',
          content: (
            <>
              <p>
                Information is handled to deliver and secure the website, route language and remember your manually selected language preference, answer inquiries, generate chat replies you request, and enforce the chat allowance. The checkbox gives you a choice about optional AI sending; it is not blanket consent to unrelated uses or a substitute for identifying the lawful basis for each processing activity.
              </p>
              <p>
                Hosting, AI, email, and messaging services may process information outside your country, including outside Myanmar. The operator must confirm applicable lawful bases, processing locations, contractual safeguards, and cross-border requirements for the actual services and audience. This notice does not claim a particular certification, transfer safeguard, or universal legal compliance.
              </p>
            </>
          ),
        },
        {
          id: 'choices-rights',
          title: 'Withdrawal, requests, and your rights',
          content: (
            <>
              <p>
                Uncheck the chat consent checkbox to stop future message submissions. This does not recall a request already sent, erase provider logs, or delete an existing usage cookie. Delete the site&apos;s cookies through your browser settings to remove that cookie; reload or leave the page to clear the local chat memory. Consent is not persisted, so it is not remembered for a later visit.
              </p>
              <p>
                Depending on applicable law, you may have rights to access, correct, delete, restrict, object to processing, withdraw consent, obtain a copy of your information, or complain to a relevant authority. Contact us to ask about your information or exercise applicable rights. We may need proportionate information to verify a request and will explain any applicable limits, including records held by independent providers or required by law. Withdrawal does not undo processing already carried out lawfully.
              </p>
            </>
          ),
        },
        {
          id: 'privacy-changes',
          title: 'Changes to this notice',
          content: <p>We may update this notice when the website or its providers change. The date above identifies the latest revision; review it before sharing information through a new or changed feature.</p>,
        },
      ]}
    />
  )
}