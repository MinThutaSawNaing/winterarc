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
    locale === 'my' ? 'ကိုယ်ရေးအချက်အလက် မူဝါဒ' : 'Privacy Policy',
    locale === 'my'
      ? 'Website တောင်းဆိုမှုများ၊ တိုက်ရိုက်ဆက်သွယ်မှု၊ ရွေးချယ်အသုံးပြုနိုင်သော AI Chat၊ Cookie များနှင့် ကိုယ်ရေးအချက်အလက်ဆိုင်ရာ ရွေးချယ်ခွင့်များကို Winter Arc Myanmar က ကိုင်တွယ်ပုံ။'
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
      title={locale === 'my' ? 'ကိုယ်ရေးအချက်အလက် မူဝါဒ' : 'Privacy policy'}
      summary={locale === 'my' ? 'ဤ Website ကို ဝင်ရောက်ကြည့်ရှုချိန်၊ တိုက်ရိုက်ဆက်သွယ်ချိန်နှင့် ရွေးချယ်အသုံးပြုနိုင်သော AI Assistant Loli ကို အသုံးပြုချိန်တို့တွင် သင့်အချက်အလက်များကို မည်သို့ ကိုင်တွယ်အသုံးပြုသည်ကို ရှင်းလင်းဖော်ပြထားပါသည်။' : 'What information is handled when you browse this website, contact us, or choose to use Loli, our optional AI assistant.'}
      path="/privacy"
      sections={locale === 'my' ? [
        {
          id: 'scope',
          title: 'ဤအသိပေးချက်၏ အကျုံးဝင်မှု',
          content: <p>ဤအသိပေးချက်သည် {siteName} Website နှင့် သက်ဆိုင်ပါသည်။ ကိုယ်ရေးအချက်အလက်ဆိုင်ရာ ကိစ္စရပ်များအတွက် အောက်ပါဆက်သွယ်ရန် အချက်အလက်များမှတစ်ဆင့် Website စီမံခန့်ခွဲသူထံ ဆက်သွယ်နိုင်ပါသည်။ Client သို့မဟုတ် အသုံးပြုသူများ၏ ဒေတာများကို မမျှဝေမီ ပရောဂျက်အလိုက် ဒေတာကိုင်တွယ်ပုံကို စာဖြင့် သီးခြားသဘောတူညီထားသင့်ပါသည်။</p>,
        },
        {
          id: 'browsing-contact',
          title: 'Website ကြည့်ရှုခြင်းနှင့် တိုက်ရိုက်ဆက်သွယ်ခြင်း',
          content: <>
            <p>Website ကို ဖွင့်ကြည့်ပြသနိုင်ရန် IP လိပ်စာ၊ Browser အချက်အလက်၊ တောင်းဆိုသည့် URL နှင့် ဝင်ရောက်ချိန်တို့ကဲ့သို့ နည်းပညာဆိုင်ရာ အချက်အလက်များ လိုအပ်ပါသည်။ Website Hosting ဝန်ဆောင်မှုသည် ဝင်ရောက်မှု၊ လုံခြုံရေးနှင့် Error Log မှတ်တမ်းများကို သိမ်းဆည်းထားနိုင်ပါသည်။ လက်ရှိ Website Source Code တွင် Analytics၊ ကြော်ငြာ သို့မဟုတ် Tracking စနစ်များ ထည့်သွင်းထားခြင်း မရှိပါ။ သို့သော် Hosting ဝန်ဆောင်မှုဘက်၌ Log မှတ်တမ်းများ မရှိဟု ဆိုလိုခြင်း မဟုတ်ပါ။</p>
            <p>သင်က Email ပို့ခြင်း၊ ဖုန်းခေါ်ခြင်း သို့မဟုတ် ချိတ်ဆက်ထားသည့် Messaging ဝန်ဆောင်မှုကို အသုံးပြုပါက သင်မျှဝေသော ဆက်သွယ်ရန် အချက်အလက်နှင့် အကြောင်းအရာများကို လက်ခံရရှိပြီး သင့်စုံစမ်းမေးမြန်းချက်၊ ပရောဂျက် သို့မဟုတ် အကူအညီတောင်းဆိုချက်ကို ဆွေးနွေးရန် အသုံးပြုပါသည်။ Email နှင့် Messaging ဝန်ဆောင်မှုပေးသူများသည် ၎င်းတို့၏ ကိုယ်ပိုင်စည်းကမ်းချက်များအရ စာများနှင့် ဝန်ဆောင်မှု Log များကို သိမ်းဆည်းထားနိုင်ပါသည်။ ပြင်ပလင့်ခ်များကို ဖွင့်သည့်အခါ သက်ဆိုင်ရာ ဝန်ဆောင်မှု၏ ကိုယ်ရေးအချက်အလက် မူဝါဒများနှင့် အကျုံးဝင်မည်ဖြစ်ပါသည်။</p>
          </>,
        },
        {
          id: 'language-location',
          title: 'ဘာသာစကား ရွေးချယ်မှုနှင့် နိုင်ငံအဆင့် တည်နေရာ',
          content: <>
            <p>သင်က ဘာသာစကားကို ကိုယ်တိုင်ရွေးချယ်မှသာ သင့်ရွေးချယ်မှုကို မှတ်မိစေရန် <code>site_language</code> Cookie ကို တစ်နှစ်ကြာ သိမ်းဆည်းပါသည်။ ၎င်းတွင် အင်္ဂလိပ်အတွက် <code>en</code> သို့မဟုတ် မြန်မာအတွက် <code>my</code> ကိုသာ သိမ်းထားပါသည်။ စာမျက်နှာကို ဝင်ကြည့်ရုံ သို့မဟုတ် အလိုအလျောက် ဘာသာစကားရွေးချယ်ပေးခြင်းတစ်ခုတည်းကြောင့် ဤ Cookie ကို မသိမ်းဆည်းပါ။</p>
            <p>သိမ်းထားသော ဘာသာစကားရွေးချယ်မှု မရှိသေးပါက ကနဦးဘာသာစကား ရွေးချယ်ပေးရန် Hosting ဝန်ဆောင်မှုမှ ပေးသော နိုင်ငံအဆင့် တည်နေရာအချက်အလက်ကို အသုံးပြုနိုင်ပါသည်။ ယင်းသည် တိကျသော GPS တည်နေရာ မဟုတ်သကဲ့သို့ သင့် IP လိပ်စာကို ရှာဖွေရန် ပြင်ပ IP ရှာဖွေရေးဝန်ဆောင်မှုသို့ ထပ်မံတောင်းဆိုမှုလည်း မပြုလုပ်ပါ။ အလိုအလျောက် ဘာသာစကားရွေးချယ်ခြင်းတစ်ခုတည်းဖြင့် <code>site_language</code> ကို မသိမ်းဆည်းပါ။ ဘာသာစကားကို အချိန်မရွေး ကိုယ်တိုင်ပြောင်းလဲနိုင်ပြီး Cookie ကို Browser ဆက်တင်များမှ ဖျက်နိုင်ပါသည်။</p>
          </>,
        },
        {
          id: 'optional-ai',
          title: 'မိမိဆန္ဒဖြင့် အသုံးပြုနိုင်သော AI Chat နှင့် သင့်ရွေးချယ်ခွင့်',
          content: <>
            <p>Loli ကို အသုံးပြုရန် မဖြစ်မနေ မလိုအပ်ဘဲ မိမိဆန္ဒဖြင့် ရွေးချယ်အသုံးပြုနိုင်ပါသည်။ စာမပို့မီ ကိုယ်ရေးအချက်အလက် အသိပေးချက်ကို ဖတ်ရှုပြီး သဘောတူညီကြောင်း Checkbox တွင် ကိုယ်တိုင် အမှန်ခြစ်ပေးရန် လိုအပ်ပါသည်။ မူလအခြေအနေတွင် အမှန်ခြစ်မထားပါ။ Server ဘက်မှလည်း ထိုသဘောတူညီမှု အတည်ပြုချက်ပါမှသာ Chat တောင်းဆိုချက်ကို လက်ခံပါသည်။ သင့်ရွေးချယ်မှုကို React Component ၏ ယာယီမှတ်ဉာဏ်တွင်သာ ထားရှိပြီး Cookie သို့မဟုတ် Browser Storage တွင် မသိမ်းဆည်းပါ။ စာမျက်နှာ Reload လုပ်ပါက ထပ်မံရွေးချယ်ပေးရန် လိုအပ်ပါသည်။</p>
            <p>သင်စာပို့သည့်အခါ လက်ရှိစာနှင့် လတ်တလော Assistant အဖြေများအပါအဝင် နောက်ဆုံး Chat မှတ်တမ်း အများဆုံး ၆ ခုကို Server မှတစ်ဆင့် APIFree.ai နှင့် Assistant အတွက် သတ်မှတ်ထားသော AI Model ဝန်ဆောင်မှုပေးသူထံ ပေးပို့ပါသည်။ ထိုစာများနှင့် Website ၏ ညွှန်ကြားချက်များကို အသုံးပြု၍ အဖြေထုတ်ပေးပါသည်။ သတ်မှတ်ထားသော AI ဝန်ဆောင်မှုပေးသူသည် ပြောင်းလဲနိုင်ပါသည်။ ၎င်း၏အမည် သို့မဟုတ် ဒေတာစီမံဆောင်ရွက်မှု စည်းကမ်းချက်များကို အတည်ပြုလိုပါက AI Chat မသုံးမီ ဆက်သွယ်မေးမြန်းနိုင်ပါသည်။</p>
            <p>Password၊ ငွေပေးချေမှုအချက်အလက်၊ သက်သေခံစာရွက်စာတမ်း၊ အထူးကာကွယ်ရန်လိုသော ကိုယ်ရေးအချက်အလက်၊ လျှို့ဝှက်ပရောဂျက်အကြောင်းအရာ သို့မဟုတ် အခြားသူတစ်ဦး၏ ကိုယ်ရေးအချက်အလက်များကို မပို့ပါနှင့်။ ယင်းအစား <Link href={localizedPath(locale, '/#contact')}>တိုက်ရိုက်ဆက်သွယ်၍</Link> အထူးကာကွယ်ရန်လိုသော အချက်အလက်များအတွက် သင့်လျော်သည့် ဆက်သွယ်ရေးနည်းလမ်းကို ဦးစွာဆွေးနွေးနိုင်ပါသည်။</p>
          </>,
        },
        {
          id: 'storage-retention',
          title: 'သိမ်းဆည်းမှု၊ Log မှတ်တမ်းများနှင့် သိမ်းဆည်းကာလဆိုင်ရာ ကန့်သတ်ချက်များ',
          content: <>
            <p>ပြသထားသော Chat မှတ်တမ်းကို React ယာယီမှတ်ဉာဏ်တွင်သာ ထားရှိပါသည်။ ဤ Website ၏ တည်ဆောက်ပုံအရ localStorage၊ sessionStorage သို့မဟုတ် Chat Database တွင် အမြဲတမ်း သိမ်းဆည်းခြင်း မပြုပါ။ စာမျက်နှာ Reload လုပ်ခြင်း သို့မဟုတ် Component အသစ်ပြန်တင်ခြင်းဖြင့် ထိုစက်တွင်း Chat မှတ်တမ်းကို ရှင်းလင်းသွားစေပါသည်။ Chat ဘောင်ကို ပိတ်လိုက်ရုံဖြင့် ထိုမှတ်ဉာဏ် ရှင်းသွားမည်ဟု မဆိုနိုင်ပါ။</p>
            <p>ယင်းသည် မည်သည့်နေရာတွင်မျှ အချက်အလက် မသိမ်းဆည်းဟူသော အာမခံချက် မဟုတ်ပါ။ Hosting၊ APIFree.ai၊ ချိတ်ဆက်အသုံးပြုထားသော AI Model ဝန်ဆောင်မှုပေးသူ၊ Email သို့မဟုတ် Messaging ဝန်ဆောင်မှုများသည် ၎င်းတို့၏ ဆက်တင်နှင့် စည်းကမ်းချက်များအရ တောင်းဆိုမှု Metadata၊ စာများ သို့မဟုတ် လည်ပတ်မှု Log မှတ်တမ်းများကို သိမ်းဆည်းထားနိုင်ပါသည်။ Website စီမံခန့်ခွဲသူသည် ထိုဝန်ဆောင်မှုပေးသူများ၏ သိမ်းဆည်းကာလ၊ ဖျက်သိမ်းမှု၊ AI Model လေ့ကျင့်ရေးတွင် အသုံးပြုခြင်းရှိမရှိနှင့် ဒေတာစီမံမှုစည်းကမ်းများကို အတည်ပြုရန် လိုအပ်ပါသည်။ ဤနေရာတွင် ပုံသေသိမ်းဆည်းကာလ သို့မဟုတ် Model လေ့ကျင့်ရေးအတွက် အသုံးမပြုမည်ဟူသော ကတိ မပေးထားပါ။ တိုက်ရိုက်ဆက်သွယ်ထားသော စာများသည်လည်း Email နှင့် ပရောဂျက်မှတ်တမ်းများတွင် ကျန်ရှိနိုင်ပါသည်။</p>
            <p>AI အဖြေ အောင်မြင်စွာ ရရှိပြီးနောက် Signature ပါသော <code>loli_usage</code> Cookie သည် Random ID၊ အသုံးပြုပြီး မေးခွန်းအရေအတွက်နှင့် သက်တမ်းကုန်ချိန်တို့ကို မှတ်သားပြီး ထို Browser အတွက် မေးခွန်း {LOLI_LIMIT} ခု ကန့်သတ်ချက်ကို ထိန်းသိမ်းပါသည်။ ၎င်းတွင် Chat စာသား မပါဝင်ပါ။ စောစီးစွာ မဖျက်ပါက နောက်ဆုံးအဖြေကို အောင်မြင်စွာ ရရှိချိန်မှ ၃၆၅ ရက်အထိ သက်တမ်းရှိပါသည်။ <Link href={localizedPath(locale, '/cookies')}>Cookie စာရင်းနှင့် ထိန်းချုပ်နည်းများ</Link>တွင် အသေးစိတ်ကြည့်ရှုနိုင်ပါသည်။</p>
          </>,
        },
        {
          id: 'purposes-providers',
          title: 'အသုံးပြုသည့် ရည်ရွယ်ချက်၊ ဝန်ဆောင်မှုပေးသူများနှင့် နိုင်ငံတကာ ဒေတာစီမံဆောင်ရွက်မှု',
          content: <>
            <p>Website ကို ဖွင့်ကြည့်ပြသရန်နှင့် လုံခြုံစေရန်၊ ဘာသာစကား ရွေးချယ်ပေးရန်နှင့် သင်ကိုယ်တိုင်ရွေးထားသည့် ဘာသာစကားကို မှတ်မိရန်၊ စုံစမ်းမေးမြန်းချက်များကို ဖြေကြားရန်၊ သင်တောင်းဆိုသော Chat အဖြေများ ထုတ်ပေးရန်နှင့် Chat ကန့်သတ်ချက်ကို ထိန်းသိမ်းရန် အချက်အလက်များကို အသုံးပြုပါသည်။ Checkbox သည် မိမိဆန္ဒဖြင့် AI ထံ စာပို့လိုခြင်း ရှိမရှိ ရွေးချယ်ခွင့်ပေးခြင်းသာ ဖြစ်ပါသည်။ မသက်ဆိုင်သော အသုံးပြုမှုအားလုံးကို ခွင့်ပြုသည့် ခြုံငုံသဘောတူညီမှု မဟုတ်သကဲ့သို့ ဒေတာစီမံဆောင်ရွက်မှုတစ်ခုချင်းစီအတွက် ဥပဒေအခြေခံ သတ်မှတ်ရမည့် လိုအပ်ချက်ကိုလည်း အစားမထိုးပါ။</p>
            <p>Hosting၊ AI၊ Email နှင့် Messaging ဝန်ဆောင်မှုများသည် မြန်မာနိုင်ငံပြင်ပအပါအဝင် သင့်နိုင်ငံပြင်ပတွင် အချက်အလက်များကို စီမံဆောင်ရွက်နိုင်ပါသည်။ Website စီမံခန့်ခွဲသူသည် အမှန်တကယ် အသုံးပြုသော ဝန်ဆောင်မှုများနှင့် ရည်ရွယ်ထားသော အသုံးပြုသူများအတွက် သက်ဆိုင်ရာ ဥပဒေအခြေခံများ၊ ဒေတာစီမံရာနေရာများ၊ စာချုပ်အကာအကွယ်များနှင့် နယ်စပ်ဖြတ်ကျော် ဒေတာလွှဲပြောင်းမှု လိုအပ်ချက်များကို အတည်ပြုရပါမည်။ ဤအသိပေးချက်သည် သီးခြားအသိအမှတ်ပြုလက်မှတ်၊ ဒေတာလွှဲပြောင်းမှု အကာအကွယ် သို့မဟုတ် နိုင်ငံတိုင်း၏ ဥပဒေအားလုံးကို လိုက်နာမှုရှိကြောင်း အာမခံခြင်း မဟုတ်ပါ။</p>
          </>,
        },
        {
          id: 'choices-rights',
          title: 'သဘောတူညီမှု ရုပ်သိမ်းခြင်း၊ တောင်းဆိုချက်များနှင့် သင့်အခွင့်အရေးများ',
          content: <>
            <p>နောက်ထပ်စာများ ပေးပို့ခြင်းကို ရပ်တန့်လိုပါက သဘောတူညီမှု Checkbox မှ အမှန်ခြစ်ကို ဖြုတ်နိုင်ပါသည်။ သို့သော် ပေးပို့ပြီးသား တောင်းဆိုချက်ကို ပြန်ရုပ်သိမ်းခြင်း၊ ဝန်ဆောင်မှုပေးသူဘက်ရှိ မှတ်တမ်းများကို ဖျက်ခြင်း သို့မဟုတ် ရှိပြီးသား Usage Cookie ကို ဖယ်ရှားခြင်းတို့ အလိုအလျောက် ဖြစ်မသွားပါ။ Cookie ကို ဖယ်ရှားရန် Browser ဆက်တင်များတွင် ဤ Site ၏ Cookie များကို ဖျက်ပါ။ စက်တွင်း ယာယီ Chat မှတ်တမ်းကို ရှင်းရန် စာမျက်နှာကို Reload လုပ်ပါ သို့မဟုတ် စာမျက်နှာမှ ထွက်ပါ။ သဘောတူညီမှုကို အမြဲတမ်း မသိမ်းထားသဖြင့် နောက်တစ်ကြိမ် ဝင်ရောက်ချိန်တွင် ပြန်လည်ရွေးချယ်ရပါမည်။</p>
            <p>သက်ဆိုင်ရာ ဥပဒေအပေါ်မူတည်၍ သင့်အချက်အလက်ကို ကြည့်ရှုခွင့်၊ ပြင်ဆင်ခွင့်၊ ဖျက်ခွင့်၊ စီမံဆောင်ရွက်မှုကို ကန့်သတ်ခွင့် သို့မဟုတ် ကန့်ကွက်ခွင့်၊ သဘောတူညီမှု ရုပ်သိမ်းခွင့်၊ ဒေတာမိတ္တူ ရယူခွင့် သို့မဟုတ် သက်ဆိုင်ရာ အာဏာပိုင်ထံ တိုင်ကြားခွင့်တို့ ရှိနိုင်ပါသည်။ သင့်အချက်အလက်အကြောင်း မေးမြန်းရန် သို့မဟုတ် သက်ဆိုင်ရာ အခွင့်အရေးများ ကျင့်သုံးရန် ဆက်သွယ်နိုင်ပါသည်။ တောင်းဆိုချက်ကို အတည်ပြုရန် သင့်လျော်သော အချက်အလက် လိုအပ်နိုင်ပြီး ပြင်ပဝန်ဆောင်မှုပေးသူများက သိမ်းထားသော မှတ်တမ်းများ သို့မဟုတ် ဥပဒေအရ ထိန်းသိမ်းရသော မှတ်တမ်းများအပါအဝင် သက်ဆိုင်ရာ ကန့်သတ်ချက်များကို ရှင်းပြပေးပါမည်။ သဘောတူညီမှု ရုပ်သိမ်းခြင်းသည် ယခင်က တရားဝင် ဆောင်ရွက်ပြီးသား လုပ်ငန်းစဉ်များကို နောက်ကြောင်းပြန် ပယ်ဖျက်ခြင်း မဟုတ်ပါ။</p>
          </>,
        },
        {
          id: 'privacy-changes',
          title: 'ဤအသိပေးချက်ကို ပြောင်းလဲခြင်း',
          content: <p>Website သို့မဟုတ် ဝန်ဆောင်မှုပေးသူများ ပြောင်းလဲသည့်အခါ ဤအသိပေးချက်ကို ပြင်ဆင်နိုင်ပါသည်။ အထက်ပါရက်စွဲသည် နောက်ဆုံးပြင်ဆင်သည့်ရက်ကို ဖော်ပြပါသည်။ အသစ်ထည့်ထားသော သို့မဟုတ် ပြောင်းလဲထားသော Feature မှတစ်ဆင့် အချက်အလက် မမျှဝေမီ ပြန်လည်ဖတ်ရှုစစ်ဆေးပါ။</p>,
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