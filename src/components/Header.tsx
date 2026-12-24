'use client'

import { useEffect, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import '@/components/poweredByWinterArcAnimation/poweredByWinterArcAnimation.css'
import { LOLI_OPEN_EVENT } from '@/lib/loli-config'
import ContactModal from '@/components/ContactModal'
import EventBanner from '@/components/EventBanner'
import MobileNav, { AnimatedMenuIcon } from '@/components/MobileNav'
import LanguageSwitcher from '@/components/LanguageSwitcher'
import { localizedPath, type Locale } from '@/lib/i18n'

const navItems = [
  { name: 'Home', href: '#home' },
  { name: 'Services', href: '#services' },
  { name: 'About', href: '#about' },
  // { name: 'Team', href: '#team' },
  { name: 'Our Approach', href: '#delivery' },
  { name: 'Loli', href: '/loli' },
  { name: 'Support & Tickets', href: '/support' },
  { name: 'Contact', href: '#contact' },
] as const

const sectionIds = navItems
  .filter((item) => item.href.startsWith('#'))
  .map((item) => item.href.replace('#', ''))

function CalendarIcon() {
  return (
    <svg className="h-3.5 w-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden>
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
      />
    </svg>
  )
}

export default function Header({ locale = 'en' }: { locale?: Locale }) {
  const my = locale === 'my'
  const pathname = usePathname()
  const homePath = localizedPath(locale, '/')
  const isHomePage = pathname === homePath || pathname === `${homePath}/`
  const isSupportPage = pathname.includes('/support')
  const isLoliPage = pathname.includes('/loli')
  const isAppWorkspace = isSupportPage || isLoliPage
  const items = navItems.map((item, index) => ({ ...item, name: my ? ['ပင်မစာမျက်နှာ', 'ဝန်ဆောင်မှုများ', 'ကျွန်တော်တို့အကြောင်း', 'လုပ်ဆောင်ပုံ', 'Loli', 'အကူအညီနှင့် Ticket', 'ဆက်သွယ်ရန်'][index] : item.name }))
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [activeSection, setActiveSection] = useState(
    isSupportPage ? '/support' : isLoliPage ? '/loli' : isHomePage ? 'home' : ''
  )
  const [contactModalOpen, setContactModalOpen] = useState(false)
  const mobileNavId = 'primary-navigation'

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24)
    }

    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })

    return () => {
      window.removeEventListener('scroll', handleScroll)
    }
  }, [])

  useEffect(() => {
    const visibleSections = new Map<string, number>()

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const id = entry.target.id
          if (!id) return

          if (entry.isIntersecting) {
            visibleSections.set(id, entry.intersectionRatio)
          } else {
            visibleSections.delete(id)
          }
        })

        if (visibleSections.size === 0) return

        const nextActive = [...visibleSections.entries()].sort((a, b) => b[1] - a[1])[0]?.[0]
        if (nextActive) {
          setActiveSection(nextActive)
        }
      },
      {
        rootMargin: '-32% 0px -52% 0px',
        threshold: [0, 0.15, 0.35, 0.55, 0.75],
      }
    )

    sectionIds.forEach((id) => {
      const element = document.getElementById(id)
      if (element) observer.observe(element)
    })

    return () => observer.disconnect()
  }, [])

  const scrollToSection = (href: string) => {
    if (href.startsWith('/')) {
      setMobileMenuOpen(false)
      window.location.assign(localizedPath(locale, href))
      return
    }

    if (!isHomePage) {
      window.location.assign(localizedPath(locale, href))
      return
    }

    if (href === '#loli') {
      window.dispatchEvent(new CustomEvent(LOLI_OPEN_EVENT))
      window.history.replaceState(null, '', href)
      setMobileMenuOpen(false)
      return
    }

    const targetId = href.replace('#', '')
    const element = document.getElementById(targetId)

    if (element) {
      element.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' })
      window.history.replaceState(null, '', href)
      setActiveSection(targetId)
    }

    setMobileMenuOpen(false)
  }

  const isActive = (href: string) => activeSection === href.replace('#', '')

  return (
    <header
      className={`site-header ${scrolled ? 'site-header--scrolled' : ''}`}
    >
      <div className="site-header__inner mx-auto flex h-16 max-w-7xl items-center justify-between gap-2 px-3 pt-[env(safe-area-inset-top,0px)] sm:gap-3 sm:px-6 lg:gap-4 lg:px-8">
        <Link
          href={homePath}
          className="header-brand-lockup group flex min-w-0 flex-1 items-center gap-2.5 sm:gap-3 lg:flex-none"
          onClick={(e) => {
            if (isHomePage) {
              e.preventDefault()
              scrollToSection('#home')
            }
          }}
        >
          <Image
            src="/winterarc_logo_mark.png"
            alt=""
            width={290}
            height={265}
            priority
            className="header-brand-logo h-9 w-10 shrink-0 object-contain sm:h-10 sm:w-11"
          />
          <span className="header-brand-name truncate text-[0.95rem] font-bold leading-tight tracking-[-0.02em] sm:text-[1.05rem]">
            Winter Arc Myanmar
          </span>
        </Link>

        <div className="hidden min-w-0 flex-1 items-center justify-end gap-2 xl:flex xl:gap-3">
          <nav aria-label={my ? 'အဓိက မီနူး' : 'Primary'} className="header-nav-rail min-w-0 shrink">
            {items.map((item) => (
              <Link
                key={item.name}
                href={localizedPath(locale, item.href)}
                onClick={(e) => {
                  e.preventDefault()
                  scrollToSection(item.href)
                }}
                className={`header-nav-link whitespace-nowrap ${
                  isActive(item.href) ? 'header-nav-link--active' : ''
                }`}
                aria-current={isActive(item.href) ? 'page' : undefined}
              >
                {item.name}
              </Link>
            ))}
          </nav>

          <button type="button" onClick={() => setContactModalOpen(true)} className="header-cta shrink-0">
            <CalendarIcon />
            <span>{my ? 'ဆွေးနွေးရန်' : "Let's Talk"}</span>
          </button>
        </div>

        <LanguageSwitcher locale={locale} />

        <button
          type="button"
          aria-controls={mobileNavId}
          aria-haspopup="dialog"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          className={`header-menu-toggle shrink-0 p-2.5 text-[var(--color-ink)] focus-visible:outline-none xl:hidden ${
            mobileMenuOpen ? 'header-menu-toggle--open' : ''
          }`}
          aria-label={my ? (mobileMenuOpen ? 'မီနူးပိတ်ရန်' : 'မီနူးဖွင့်ရန်') : (mobileMenuOpen ? 'Close menu' : 'Open menu')}
          aria-expanded={mobileMenuOpen}
        >
          <AnimatedMenuIcon open={mobileMenuOpen} />
        </button>
      </div>

      {!isAppWorkspace && <EventBanner locale={locale} />}

      <MobileNav
        locale={locale}
        open={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
        navId={mobileNavId}
        navItems={items}
        activeSection={activeSection}
        onNavigate={scrollToSection}
        onBookCall={() => {
          setContactModalOpen(true)
          setMobileMenuOpen(false)
        }}
      />

      <ContactModal locale={locale} open={contactModalOpen} onClose={() => setContactModalOpen(false)} />
    </header>
  )
}
