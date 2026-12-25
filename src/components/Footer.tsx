import Image from 'next/image'
import Link from 'next/link'
import { PoweredByWinterArc } from '@/components/poweredByWinterArcAnimation'
import { contactDetails } from '@/lib/site'
import { localizedPath, type Locale } from '@/lib/i18n'
import LanguageSwitcher from '@/components/LanguageSwitcher'

const footerLinks = [
  { name: 'Home', href: '/' },
  { name: 'Services', href: '/services' },
  { name: 'About', href: '/#about' },
  { name: 'Our Approach', href: '/#delivery' },
  { name: 'Loli AI', href: '/loli' },
  { name: 'Contact', href: '/#contact' },
]

export default function Footer({ locale = 'en' }: { locale?: Locale }) {
  const my = locale === 'my'
  const links = footerLinks.map((item, index) => ({ name: my ? ['ပင်မစာမျက်နှာ', 'ဝန်ဆောင်မှုများ', 'ကျွန်တော်တို့အကြောင်း', 'လုပ်ဆောင်ပုံ', 'Loli AI', 'ဆက်သွယ်ရန်'][index] : item.name, href: localizedPath(locale, item.href) }))
  return (
    <footer data-snow-surface="dark" className="border-t border-[#1E293B] bg-[#0B1220] text-white">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-14">
        <div className="grid gap-10 md:grid-cols-2">
          <div className="max-w-md">
            <div className="flex items-center gap-2.5">
              <Image
                src="/winterarc_logo_mark.png"
                alt=""
                width={290}
                height={265}
                className="h-9 w-10 shrink-0 object-contain"
              />
              <h3 className="text-base font-semibold tracking-tight text-white">
                Winter Arc Myanmar
              </h3>
            </div>
            <p className="mt-4 text-sm leading-7 text-[#CBD5E1]">
              {my ? 'အသုံးပြုရ ရှင်းလင်းလွယ်ကူပြီး သင့်လုပ်ငန်း ရေရှည်တိုးတက်ဖို့ အထောက်အကူဖြစ်မယ့် Website၊ Platform နဲ့ Software စနစ်တွေကို ဒီဇိုင်းဆွဲ တည်ဆောက်ပေးနေပါတယ်။' : 'Websites, platforms, and software systems designed to feel clear, credible, and ready to support long-term growth.'}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#67E8F9]">
                {my ? 'မီနူး' : 'Navigation'}
              </p>
              <nav aria-label={my ? 'အောက်ခြေ မီနူး' : 'Footer'} className="mt-4 flex flex-col gap-2.5">
                {links.slice(0, 3).map((item) => (
                  <Link
                    key={item.name}
                    href={item.href}
                    className="text-sm text-[#CBD5E1] transition-colors hover:text-white"
                  >
                    {item.name}
                  </Link>
                ))}
              </nav>
            </div>
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#67E8F9]">
                {my ? 'အခြား' : 'More'}
              </p>
              <nav aria-label={my ? 'အောက်ခြေ အခြားမီနူး' : 'Footer secondary'} className="mt-4 flex flex-col gap-2.5">
                {links.slice(3).map((item) => (
                  <Link
                    key={item.name}
                    href={item.href}
                    className="text-sm text-[#CBD5E1] transition-colors hover:text-white"
                  >
                    {item.name}
                  </Link>
                ))}
              </nav>
            </div>
            <div className="col-span-2 sm:col-span-1">
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#67E8F9]">
                {my ? 'ဆက်သွယ်ရန်' : 'Contact'}
              </p>
              <div className="mt-4 flex flex-col gap-2.5 text-sm text-[#CBD5E1]">
                <p>{my ? 'အင်းစိန်၊ ရန်ကုန်၊ မြန်မာ ၁၁၀၁၁' : contactDetails.location}</p>
                <a href={`mailto:${contactDetails.email}`} className="break-all transition-colors hover:text-white">
                  {contactDetails.email}
                </a>
                <a href={`tel:${contactDetails.phone.replace(/\s/g, '')}`} className="transition-colors hover:text-white">
                  {contactDetails.phone}
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-6 border-t border-[#1E293B] pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-[#94A3B8]">
            &copy; {new Date().getFullYear()} Winter Arc Myanmar. {my ? 'မူပိုင်ခွင့်အားလုံး ရယူထားပါသည်။' : 'All rights reserved.'}
          </p>
          <nav aria-label={my ? 'မူဝါဒများ' : 'Policies'} className="flex flex-wrap gap-x-5 gap-y-2 text-xs text-[#CBD5E1]">
            <Link href={localizedPath(locale, '/privacy')} className="inline-flex min-h-11 items-center hover:text-white">{my ? 'ကိုယ်ရေးအချက်အလက် မူဝါဒ' : 'Privacy Policy'}</Link>
            <Link href={localizedPath(locale, '/terms')} className="inline-flex min-h-11 items-center hover:text-white">{my ? 'အသုံးပြုမှု စည်းကမ်းချက်များ' : 'Terms of Use'}</Link>
            <Link href={localizedPath(locale, '/cookies')} className="inline-flex min-h-11 items-center hover:text-white">{my ? 'Cookie မူဝါဒ' : 'Cookie Information'}</Link>
          </nav>
          <LanguageSwitcher locale={locale} />
        </div>

        <div className="mt-8 flex justify-center overflow-x-clip border-t border-[#1E293B] px-2 pt-8 sm:px-4">
          <div className="dark w-full max-w-full sm:w-auto">
            <PoweredByWinterArc variant="footer" />
          </div>
        </div>
      </div>
    </footer>
  )
}
