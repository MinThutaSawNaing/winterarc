'use client'

import { useEffect, useState } from 'react'
import { localizedPath, type Locale } from '@/lib/i18n'
import {
  buildBannerBackground,
  PIXEL_FONT_OPTIONS,
  type EventBannerItem,
  type PixelFontKey,
} from '@/lib/event-banners'

export function RollingBannerStrip({
  text,
  bgColor,
  textColor,
  pixelFont,
  speedSeconds,
  iconUrl,
  linkUrl,
  locale = 'en',
  compact = false,
}: {
  text: string
  bgColor: string
  textColor: string
  pixelFont: PixelFontKey
  speedSeconds: number
  iconUrl?: string
  linkUrl?: string
  locale?: Locale
  compact?: boolean
}) {
  const fontMeta = PIXEL_FONT_OPTIONS[pixelFont] || PIXEL_FONT_OPTIONS.press_start
  const displayText = text.trim() || 'WINTER ARC MYANMAR'

  // Repeat 4 items per half (8 total across the 2 halves) so the marquee is always full-width and seamless
  const chunk = Array.from({ length: 4 }, (_, i) => i)

  const content = (
    <div
      className={`wa-event-banner ${compact ? 'py-1.5' : 'py-2'}`}
      style={{
        background: buildBannerBackground(bgColor),
        color: textColor,
        ['--wa-banner-speed' as string]: `${Math.max(5, Math.min(60, speedSeconds))}s`,
      }}
    >
      <div className="wa-event-marquee-track">
        {[0, 1].map((half) => (
          <div
            key={half}
            aria-hidden={half === 1}
            className="flex shrink-0 items-center"
          >
            {chunk.map((idx) => (
              <span
                key={`${half}-${idx}`}
                className="inline-flex shrink-0 items-center gap-2.5 whitespace-nowrap px-8"
                style={{
                  fontFamily: fontMeta.fontFamily,
                  fontSize: fontMeta.fontSize,
                  letterSpacing: fontMeta.letterSpacing,
                  lineHeight: 1.4,
                }}
              >
                {iconUrl && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={iconUrl}
                    alt=""
                    className="h-5 w-5 shrink-0 object-contain"
                  />
                )}
                <span>{displayText}</span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  )

  if (linkUrl) {
    const resolvedHref =
      linkUrl.startsWith('/') && !linkUrl.startsWith('//')
        ? localizedPath(locale, linkUrl)
        : linkUrl
    const isExternal = resolvedHref.startsWith('http://') || resolvedHref.startsWith('https://')
    return (
      <a
        href={resolvedHref}
        target={isExternal ? '_blank' : undefined}
        rel={isExternal ? 'noopener noreferrer' : undefined}
        className="block no-underline"
      >
        {content}
      </a>
    )
  }

  return content
}

let cachedBannersPromise: Promise<EventBannerItem[]> | null = null

function fetchActiveBanners(): Promise<EventBannerItem[]> {
  if (!cachedBannersPromise) {
    cachedBannersPromise = fetch('/api/event-banners', { cache: 'no-store' })
      .then((res) => (res.ok ? res.json() : { banners: [] }))
      .then((data) => (Array.isArray(data.banners) ? data.banners : []))
      .catch(() => [])
  }
  return cachedBannersPromise
}

export default function EventBanner({ locale = 'en' }: { locale?: Locale }) {
  const [banners, setBanners] = useState<EventBannerItem[]>([])

  useEffect(() => {
    let mounted = true
    fetchActiveBanners().then((list) => {
      if (mounted && list.length > 0) {
        setBanners(list)
      }
    })
    return () => {
      mounted = false
    }
  }, [])

  if (banners.length === 0) return null

  return (
    <div role="region" aria-label={locale === 'my' ? 'ပွဲတော်ကြေညာချက်' : 'Event announcement'}>
      {banners.map((banner) => (
        <RollingBannerStrip
          key={banner.id}
          text={locale === 'my' ? banner.textMy || banner.text : banner.text}
          bgColor={banner.bgColor}
          textColor={banner.textColor}
          pixelFont={banner.pixelFont}
          speedSeconds={banner.speedSeconds}
          iconUrl={banner.iconUrl || undefined}
          linkUrl={banner.linkUrl || undefined}
          locale={locale}
        />
      ))}
    </div>
  )
}
