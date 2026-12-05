import Link from 'next/link'
import { notFound } from 'next/navigation'
import PolicyPage, { policyMetadata } from '@/components/PolicyPage'
import { isLocale, localizedPath } from '@/lib/i18n'
import { LOLI_LIMIT } from '@/lib/loli-config'

type PageProps = { params: Promise<{ locale: string }> }

export async function generateMetadata({ params }: PageProps) {
  const { locale } = await params
  if (!isLocale(locale)) notFound()
  return policyMetadata(
    locale === 'my' ? 'Cookie Policy' : 'Cookie Policy',
    locale === 'my'
      ? 'Winter Arc Myanmar ရဲ့ Cookie Inventory, Language Preference, Optional AI Usage Cookie, Browser Memory နဲ့ Consent ရုပ်သိမ်းခြင်း၊ Cookie ဖျက်ခြင်းဆိုင်ရာ ထိန်းချုပ်နည်းများ။'
      : 'The Winter Arc Myanmar cookie inventory, language preference, optional AI usage cookie, browser-memory behavior, and controls for withdrawal and deletion.',
    '/cookies',
    locale
  )
}

export default async function CookiesPage({ params }: PageProps) {
  const { locale } = await params
  if (!isLocale(locale)) notFound()
  return (
    <PolicyPage
      locale={locale}
      title={locale === 'my' ? 'Cookie Policy' : 'Cookie policy'}
      summary={locale === 'my' ? 'Website ရဲ့ Language-preference Cookie, Usage Cookie နဲ့ Temporary Browser Memory များအကြောင်းနဲ့ သင်အသုံးပြုနိုင်တဲ့ Control များ။' : 'A practical inventory of the website’s language-preference cookie, usage cookie, and temporary browser memory, with controls you can use.'}
      path="/cookies"
      sections={locale === 'my' ? [
        {
          id: 'cookie-overview',
          title: 'ဘယ် Cookie များကို အသုံးပြုထားသလဲ',
          content: <>
            <p>Cookie ဆိုတာ Website က သင့် Browser မှာ သိမ်းထားတဲ့ Data အသေးလေးများ ဖြစ်ပြီး နောက်တစ်ကြိမ် Request ပို့တဲ့အခါ Browser က Website ထံ ပြန်ပို့ပေးပါတယ်။ လက်ရှိ Website Code မှာ Analytics, Advertising ဒါမှမဟုတ် Tracking Integration များ မပါဝင်ပါ။ Cookie များကို သင်ကိုယ်တိုင် ရွေးထားတဲ့ Language ကို မှတ်ထားဖို့နဲ့ Optional Loli AI Assistant အတွက်သာ အသုံးပြုပြီး ကြော်ငြာ ဒါမှမဟုတ် Cross-site Profiling အတွက် မသုံးပါ။</p>
            <p>Website ကြည့်ရှုရုံ၊ Assistant ဖွင့်ရုံ ဒါမှမဟုတ် ကျန်မေးခွန်းအရေအတွက် စစ်ရုံနဲ့ Usage Cookie မသိမ်းပါ။ သင်ကိုယ်တိုင် AI Chat သုံးဖို့ ရွေးချယ်ပြီး AI အဖြေ အောင်မြင်စွာ ရရှိပြီးမှသာ သိမ်းပါတယ်။ Language-preference Cookie ကိုလည်း Language ကိုယ်တိုင်ရွေးချယ်မှသာ သိမ်းပါတယ်။ Hosting Infrastructure မှာ ကိုယ်ပိုင် Behavior ရှိနိုင်တာကြောင့် Operator က Live Site မှာ အတည်ပြုရပါမယ်။ ဒီစာရင်းက Hosting Service မှာ Log မရှိဘူးလို့ ဆိုလိုခြင်း မဟုတ်ပါ။</p>
          </>,
        },
        {
          id: 'language-cookie',
          title: 'Cookie Inventory — site_language နှင့် Automatic Language Routing',
          content: <>
            <dl className="grid gap-4 rounded-xl border border-slate-200 p-5 sm:grid-cols-[10rem_1fr]">
              <dt className="font-semibold text-slate-900">Name / Provider</dt>
              <dd><code>site_language</code> — ဒီ Website ရဲ့ First-party Cookie။</dd>
              <dt className="font-semibold text-slate-900">Purpose &amp; Contents</dt>
              <dd>သင်ကိုယ်တိုင် ရွေးချယ်ထားတဲ့ Language ကို မှတ်ထားဖို့ဖြစ်ပြီး English အတွက် <code>en</code> ဒါမှမဟုတ် Burmese အတွက် <code>my</code> ကိုသာ သိမ်းပါတယ်။ Chat Consent Record မဟုတ်ပါ။</dd>
              <dt className="font-semibold text-slate-900">When Set</dt>
              <dd>Language Switcher ကို သုံးပြီး သင်ကိုယ်တိုင် ရွေးချယ်မှသာ သိမ်းပါတယ်။ ပုံမှန် Page Visit ဒါမှမဟုတ် Automatic Language Routing ကြောင့် မသိမ်းပါ။</dd>
              <dt className="font-semibold text-slate-900">Duration &amp; Controls</dt>
              <dd>ကိုယ်တိုင်ရွေးချယ်ချိန်ကနေ ၁ နှစ်ကြာ တည်ရှိပါတယ်။ Language ကို ထပ်မံရွေးချယ်ပြီး ပြောင်းနိုင်သလို Browser ရဲ့ Site Data Settings ကနေ စောစီးစွာ ဖျက်နိုင်ပါတယ်။</dd>
            </dl>
            <p>သိမ်းထားတဲ့ Language Preference မရှိပါက Initial Language Routing အတွက် Hosting Service က ပေးတဲ့ Country-level Geolocation ကို အသုံးပြုနိုင်ပါတယ်။ ဒါက တိကျတဲ့ GPS Location မဟုတ်ပါ။ သင့် IP Address ကို ရှာဖို့ Third-party IP Lookup Service ဆီ ထပ်မံ Request မပို့ပါ။ Automatic Routing တစ်ခုတည်းနဲ့ Language-preference Cookie ကို မသိမ်းပါ။</p>
          </>,
        },
        {
          id: 'cookie-inventory',
          title: 'Cookie Inventory — loli_usage',
          content: <dl className="grid gap-4 rounded-xl border border-slate-200 p-5 sm:grid-cols-[10rem_1fr]">
            <dt className="font-semibold text-slate-900">Name / Provider</dt>
            <dd><code>loli_usage</code> — ဒီ Website Server က ထုတ်ပေးတဲ့ First-party Cookie။</dd>
            <dt className="font-semibold text-slate-900">Purpose</dt>
            <dd>အဲ့ဒီ Browser အတွက် မေးခွန်း {LOLI_LIMIT} ခု Allowance ထဲက အောင်မြင်စွာ သုံးပြီးသား မေးခွန်းအရေအတွက်ကို မှတ်ထားဖို့ ဖြစ်ပါတယ်။ Optional Chat အတွက် Functional Usage Control ဖြစ်ပြီး Consent Record မဟုတ်ပါ။</dd>
            <dt className="font-semibold text-slate-900">Contents</dt>
            <dd>Random ID, Question Count, Expiry Timestamp နဲ့ Tampering စစ်ဆေးဖို့ Signature တို့ ပါဝင်ပါတယ်။ Chat Text, Email ဒါမှမဟုတ် Name မပါဝင်ပါ။ Signing က Contents ကို Encrypt လုပ်ခြင်း မဟုတ်ပါ။</dd>
            <dt className="font-semibold text-slate-900">When Set</dt>
            <dd>AI အဖြေ အောင်မြင်စွာ ရရှိပြီးမှသာ သိမ်းပါတယ်။ Page Visit, Allowance Check ဒါမှမဟုတ် မအောင်မြင်တဲ့ Chat Request ကြောင့် မသိမ်းပါ။</dd>
            <dt className="font-semibold text-slate-900">Duration</dt>
            <dd>နောက်ဆုံးအဖြေ အောင်မြင်စွာ ရရှိချိန်ကနေ 365 ရက်အထိ တည်ရှိပါတယ်။ နောက်ထပ် အောင်မြင်တဲ့ အဖြေတစ်ခုက Expiry ကို အသစ်ပြန်သတ်မှတ်ပါတယ်။ Browser ကနေ စောစီးစွာ ဖျက်နိုင်ပါတယ်။</dd>
            <dt className="font-semibold text-slate-900">Attributes</dt>
            <dd><code>HttpOnly</code> (Page JavaScript မှ ဖတ်မရ)၊ Production မှာ <code>Secure</code> (HTTPS only)၊ <code>SameSite=Lax</code> နဲ့ Path <code>/</code> တို့ဖြစ်ပါတယ်။ Matching Request များမှာ ဒီ Site ထံသာ ပို့ပြီး AI Provider ထံ တိုက်ရိုက်မပို့ပါ။</dd>
          </dl>,
        },
        {
          id: 'temporary-memory',
          title: 'Temporary Memory သည် Saved Consent Record မဟုတ်ပါ',
          content: <>
            <p>လက်ရှိ Chat Conversation နဲ့ Default အနေနဲ့ Unchecked ဖြစ်နေတဲ့ Chat Consent Checkbox က React Component Memory ထဲမှာသာ ရှိပါတယ်။ Website က ၎င်းတို့ကို localStorage, sessionStorage ဒါမှမဟုတ် Consent Cookie မှာ မသိမ်းပါ။ Page Reload ဒါမှမဟုတ် Component Remount လုပ်ပါက Reset ဖြစ်သွားပါတယ်။ Chat Panel ကို ပိတ်လိုက်ရုံနဲ့ Page ဖွင့်ထားဆဲအချိန်မှာ အဲ့ဒီ Memory ကျန်ရှိနေနိုင်ပါတယ်။</p>
            <p>လက်ရှိမှာ Intro နဲ့ သက်ဆိုင်တဲ့ localStorage အသုံးပြုမှု မရှိပါ။ Usage Cookie နဲ့ Language-preference Cookie တို့က Temporary Chat / Consent State နဲ့ သီးခြားဖြစ်ပြီး Expire ဖြစ်သည်အထိ ဒါမှမဟုတ် သင်ဖျက်သည်အထိ Page Reload ပြီးနောက်မှာလည်း ဆက်ရှိနေပါတယ်။</p>
          </>,
        },
        {
          id: 'cookie-controls',
          title: 'သင့် Control များနှင့် Consent ရုပ်သိမ်းခြင်း',
          content: <ul>
            <li>Optional AI Chat ပို့ခြင်းနဲ့ Usage Cookie ဖန်တီးခြင်းကို ရှောင်ရှားဖို့ Chat Checkbox ကို Unchecked ထားပြီး Message မပို့ပါနှင့်။ Site ကို ဆက်လက်ကြည့်ရှုနိုင်ပြီး <Link href={localizedPath(locale, '/#contact')}>Direct Contact</Link> ကို အသုံးပြုနိုင်ပါတယ်။</li>
            <li>နောက်ထပ် Chat Message ပို့ခြင်းအတွက် Consent ရုပ်သိမ်းဖို့ Checkbox ကို Uncheck လုပ်ပါ။ Server ကလည်း Chat Request တိုင်းမှာ Privacy Acknowledgment ကို လိုအပ်ပါတယ်။ Uncheck လုပ်ခြင်းက ပို့ပြီးသား Request ကို Cancel မလုပ်၊ Provider Record များကို မဖျက်သလို ရှိပြီးသား Cookie ကိုလည်း မဖယ်ရှားပါ။</li>
            <li>ရှိပြီးသား Cookie ကို ဖျက်ဖို့ Browser ရဲ့ Privacy / Site Data Settings ကို ဖွင့်ပြီး ဒီ Site ရဲ့ Cookie / Site Data ကို ဖျက်ပါ။ Usage Cookie က HttpOnly ဖြစ်တာကြောင့် Client-side JavaScript ဖြင့် ဖျက်၍မရပါ။ ပြသထားတဲ့ Allowance ကို Refresh လုပ်ဖို့နဲ့ Temporary Chat Memory ရှင်းဖို့ Page ကို Reload လုပ်ပါ။</li>
            <li>Language ကို ထပ်မံရွေးချယ်ပြီး <code>site_language</code> ကို ပြောင်းနိုင်သလို Browser Settings ကနေ ဖျက်နိုင်ပါတယ်။ ဖျက်ပြီးနောက် Automatic Language Routing ထပ်မံသက်ရောက်နိုင်ပါတယ်။ Language ပြောင်းခြင်းက Chat Consent ပေးခြင်း ဒါမှမဟုတ် ရုပ်သိမ်းခြင်း မဟုတ်ပါ။</li>
            <li>Browser မှာ Cookie များကို Block လုပ်နိုင်ပါတယ်။ Assistant ရဲ့ Allowance မှတ်ထားမှုနဲ့ Language Preference တို့ ပုံမှန်အလုပ်မလုပ်တော့နိုင်ပေမယ့် Website Info နဲ့ Direct Contact ကို ဆက်သုံးနိုင်ပါတယ်။ Chat Limit ကို ရှောင်လွှဲဖို့ Delete / Block လုပ်ခြင်းကို မသုံးပါနှင့်။</li>
          </ul>,
        },
        {
          id: 'cookie-provider-records',
          title: 'Cookie ဖျက်ခြင်းသည် Provider Data ဖျက်ခြင်း မဟုတ်ပါ',
          content: <p>Browser Cookie ကို ဖယ်ရှားခြင်းက ကျွန်တော်တို့ Server မှတစ်ဆင့် APIFree.ai နဲ့ သတ်မှတ်ထားတဲ့ Downstream AI Model Provider ထံ ပို့ပြီးသား Message များ၊ Hosting, Provider, Email ဒါမှမဟုတ် Messaging Log များကို မဖျက်ပါ။ အဲ့ဒီ Service များက Operator အတည်ပြုရမယ့် ၎င်းတို့ရဲ့ Settings နဲ့ Terms အရ Record များကို သိမ်းထားနိုင်ပါတယ်။ Processing အသေးစိတ်နဲ့ Request Option များအတွက် <Link href={localizedPath(locale, '/privacy')}>Privacy Policy</Link> ကို ကြည့်ပါ။ Website ရဲ့ Storage Behavior ပြောင်းလဲပါက ဒီ Inventory ကို Update လုပ်ပါမယ်။</p>,
        },
      ] : [
        {
          id: 'cookie-overview',
          title: 'What is used',
          content: (
            <>
              <p>
                Cookies are small values a website stores in your browser and receives on later matching requests. The current website source has no analytics, advertising, or tracking integrations. Its application cookies remember your manually selected language and support the optional Loli AI assistant, not advertising or cross-site profiling.
              </p>
              <p>
                Browsing the site, opening the assistant, or checking its remaining allowance does not set this usage cookie. It is set only after a successful AI answer, following your active choice to use chat. The language-preference cookie is set only after manual language selection. Hosting infrastructure can have its own behavior, which the operator must verify on the deployed site; this inventory is not a claim that hosting services keep no logs.
              </p>
            </>
          ),
        },
        {
          id: 'language-cookie',
          title: 'Cookie inventory: site_language and automatic language routing',
          content: <>
            <dl className="grid gap-4 rounded-xl border border-slate-200 p-5 sm:grid-cols-[10rem_1fr]">
              <dt className="font-semibold text-slate-900">Name / provider</dt>
              <dd><code>site_language</code> — a first-party cookie of this website.</dd>
              <dt className="font-semibold text-slate-900">Purpose / contents</dt>
              <dd>Remembers your manually selected language, storing only <code>en</code> for English or <code>my</code> for Burmese. It is not a chat consent record.</dd>
              <dt className="font-semibold text-slate-900">When set</dt>
              <dd>Only after you manually select a language using the language switcher, not from a normal page visit or automatic language routing.</dd>
              <dt className="font-semibold text-slate-900">Duration / controls</dt>
              <dd>One year from manual selection. You can change it by selecting a language again or delete it sooner through your browser’s site-data settings.</dd>
            </dl>
            <p>When there is no saved language preference, country-level geolocation supplied by the hosting service may be used for initial language routing. This is not precise GPS location. We do not make an additional request to a third-party IP lookup service to locate your IP address. Automatic routing alone does not store a language-preference cookie.</p>
          </>,
        },
        {
          id: 'cookie-inventory',
          title: 'Cookie inventory: loli_usage',
          content: (
            <dl className="grid gap-4 rounded-xl border border-slate-200 p-5 sm:grid-cols-[10rem_1fr]">
              <dt className="font-semibold text-slate-900">Name / provider</dt>
              <dd><code>loli_usage</code> — first-party cookie issued by this website&apos;s server.</dd>
              <dt className="font-semibold text-slate-900">Purpose</dt>
              <dd>Remembers successful questions used toward the {LOLI_LIMIT}-question allowance for the browser. It is functional usage control for optional chat, not a consent record.</dd>
              <dt className="font-semibold text-slate-900">Contents</dt>
              <dd>A random identifier, question count, expiry timestamp, and a signature to detect tampering. No conversation text, email address, or name is included. Signing does not encrypt the contents.</dd>
              <dt className="font-semibold text-slate-900">When set</dt>
              <dd>After a successful AI answer only; not on a page visit, allowance check, or unsuccessful chat request.</dd>
              <dt className="font-semibold text-slate-900">Duration</dt>
              <dd>Up to 365 days after the latest successful answer. Another successful answer renews the expiry. You can delete it sooner in your browser.</dd>
              <dt className="font-semibold text-slate-900">Attributes</dt>
              <dd><code>HttpOnly</code> (not readable by page JavaScript), <code>Secure</code> in production (HTTPS only), <code>SameSite=Lax</code>, and path <code>/</code>. It is sent to this site on matching requests, not directly to the AI provider.</dd>
            </dl>
          ),
        },
        {
          id: 'temporary-memory',
          title: 'Temporary memory is not a saved consent record',
          content: (
            <>
              <p>
                The current conversation and the initially unchecked chat consent choice live only in React component memory. The website does not save them in localStorage, sessionStorage, or a consent cookie. A page reload or component remount resets them; simply closing the chat panel may leave that memory intact while the page remains open.
              </p>
              <p>
                There is no active intro-related localStorage use. The usage and language-preference cookies survive a reload until they expire or you remove them, independently of the temporary chat and consent state.
              </p>
            </>
          ),
        },
        {
          id: 'cookie-controls',
          title: 'Your controls and withdrawal',
          content: (
            <ul>
              <li>Leave the chat checkbox unchecked and do not send a message to avoid optional AI sending and creation of its usage cookie. You can still browse and use <Link href={localizedPath(locale, '/#contact')}>direct contact</Link>.</li>
              <li>Uncheck the checkbox to withdraw your choice for future chat sending. The server also requires the privacy acknowledgment on chat submissions. Unchecking does not cancel an already-sent request, erase provider records, or remove an existing cookie.</li>
              <li>To remove the existing cookie, open your browser&apos;s privacy or site-data settings, find this site, and delete its cookies or site data. Because the usage cookie is HttpOnly, the page cannot remove it through client-side JavaScript. Reload the page afterward to refresh the displayed allowance and clear temporary chat memory.</li>
              <li>Change <code>site_language</code> by manually selecting a language again, or delete it in your browser settings. After deletion, initial automatic language routing may apply again. Changing language does not give or withdraw chat consent.</li>
              <li>You may block cookies in your browser. The assistant&apos;s remembered allowance and language preference may no longer work as intended; other website information and direct contact remain available. Do not use deletion or blocking to evade the chat limit.</li>
            </ul>
          ),
        },
        {
          id: 'cookie-provider-records',
          title: 'Cookie deletion is not provider-data deletion',
          content: (
            <p>
              Removing a browser cookie does not delete messages already sent through our server to APIFree.ai and the configured downstream model provider, or any host, provider, email, or messaging logs. Those services may retain records under their actual settings and terms, which the operator must confirm. See the <Link href={localizedPath(locale, '/privacy')}>privacy policy</Link> for processing details and request options. We will update this inventory if the website&apos;s storage behavior changes.
            </p>
          ),
        },
      ]}
    />
  )
}