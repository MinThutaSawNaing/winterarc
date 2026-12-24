export type PixelFontKey = 'press_start' | 'silkscreen' | 'vt323'

export interface EventBannerItem {
  id: string
  name: string
  text: string
  textMy: string
  bgColor: string
  textColor: string
  pixelFont: PixelFontKey
  speedSeconds: number
  iconFileId: string
  iconUrl: string
  linkUrl: string
  active: boolean
  createdAt: string
}

export const PIXEL_FONT_OPTIONS: Record<
  PixelFontKey,
  { label: string; fontFamily: string; fontSize: string; letterSpacing: string }
> = {
  press_start: {
    label: 'Press Start 2P (8-Bit Arcade)',
    fontFamily: "var(--font-pixel-arcade), 'Press Start 2P', monospace",
    fontSize: '11px',
    letterSpacing: '0.06em',
  },
  silkscreen: {
    label: 'Silkscreen (Crisp Pixel)',
    fontFamily: "var(--font-pixel-crisp), 'Silkscreen', monospace",
    fontSize: '13px',
    letterSpacing: '0.04em',
  },
  vt323: {
    label: 'VT323 (Retro Terminal)',
    fontFamily: "var(--font-pixel-retro), 'VT323', monospace",
    fontSize: '18px',
    letterSpacing: '0.05em',
  },
}

export const EVENT_BANNER_PRESETS = [
  {
    label: 'Merry Christmas',
    name: 'Merry Christmas',
    text: '🎄 MERRY CHRISTMAS FROM WINTER ARC MYANMAR! 🎅 WISHING YOU JOY, PEACE & HAPPY HOLIDAYS! ❄️🎁',
    bgColor: '#7F1D1D,#B91C1C,#14532D',
    textColor: '#FDE047',
    pixelFont: 'press_start' as PixelFontKey,
    speedSeconds: 22,
  },
  {
    label: 'Happy New Year',
    name: 'Happy New Year',
    text: '🎆 HAPPY NEW YEAR! 🎉 BUILD SOMETHING EXTRAORDINARY WITH WINTER ARC MYANMAR THIS YEAR! ✨🚀',
    bgColor: '#0B1220,#1D4ED8,#0E7490',
    textColor: '#67E8F9',
    pixelFont: 'press_start' as PixelFontKey,
    speedSeconds: 20,
  },
  {
    label: 'Thingyan Festival',
    name: 'Thingyan Festival',
    text: '💧 HAPPY THINGYAN WATER FESTIVAL! 🌼 WISHING ALL OUR PARTNERS & CLIENTS A BLESSED NEW YEAR! ✨',
    bgColor: '#1E3A8A,#0284C7,#0F766E',
    textColor: '#FDE047',
    pixelFont: 'silkscreen' as PixelFontKey,
    speedSeconds: 22,
  },
  {
    label: 'Thadingyut',
    name: 'Thadingyut Festival',
    text: '🏮 HAPPY THADINGYUT FESTIVAL OF LIGHTS! ✨ WARM WISHES FROM WINTER ARC MYANMAR 🎇',
    bgColor: '#3B0764,#9A3412,#B45309',
    textColor: '#FEF08A',
    pixelFont: 'silkscreen' as PixelFontKey,
    speedSeconds: 22,
  },
] as const

export const QUICK_BANNER_EMOJIS = [
  '🎄',
  '🎅',
  '❄️',
  '🎁',
  '🎆',
  '🎉',
  '✨',
  '🎊',
  '💧',
  '🌼',
  '🏮',
  '🚀',
  '⭐',
  '🔥',
] as const

export function sanitizeHexColor(value: unknown, fallback: string): string {
  if (typeof value !== 'string') return fallback
  const trimmed = value.trim()
  return /^#[0-9a-fA-F]{6}$/.test(trimmed) ? trimmed.toUpperCase() : fallback
}

/**
 * Accepts 1 solid hex color ("#0B1220") or 2-3 comma-separated hex colors
 * for linear gradients ("#7F1D1D,#B91C1C,#14532D", max 23 chars).
 */
export function sanitizeBgSpec(value: unknown, fallback = '#0B1220'): string {
  if (typeof value !== 'string') return fallback
  const parts = value
    .split(',')
    .map((p) => p.trim())
    .filter((p) => /^#[0-9a-fA-F]{6}$/.test(p))
    .slice(0, 3)
    .map((p) => p.toUpperCase())
  if (parts.length === 0) return fallback
  return parts.join(',')
}

export function parseBgColors(bgSpec: string): string[] {
  const clean = sanitizeBgSpec(bgSpec, '#0B1220')
  return clean.split(',')
}

export function buildBannerBackground(bgSpec: string): string {
  const colors = parseBgColors(bgSpec)
  if (colors.length === 1) return colors[0]
  if (colors.length === 2) {
    return `linear-gradient(90deg, ${colors[0]} 0%, ${colors[1]} 100%)`
  }
  return `linear-gradient(90deg, ${colors[0]} 0%, ${colors[1]} 50%, ${colors[2]} 100%)`
}

export function sanitizePixelFont(value: unknown): PixelFontKey {
  if (value === 'silkscreen' || value === 'vt323' || value === 'press_start') {
    return value
  }
  return 'press_start'
}

export function sanitizeLinkUrl(value: unknown): string {
  if (typeof value !== 'string') return ''
  const trimmed = value.trim().slice(0, 300)
  if (!trimmed) return ''
  if (
    trimmed.startsWith('/') ||
    trimmed.startsWith('#') ||
    trimmed.startsWith('https://') ||
    trimmed.startsWith('http://')
  ) {
    return trimmed
  }
  return ''
}

export function mapEventBannerRow(row: Record<string, unknown>): EventBannerItem {
  return {
    id: String(row.$id || ''),
    name: String(row.name || ''),
    text: String(row.text || ''),
    textMy: String(row.textMy || ''),
    bgColor: sanitizeBgSpec(row.bgColor, '#0B1220'),
    textColor: sanitizeHexColor(row.textColor, '#67E8F9'),
    pixelFont: sanitizePixelFont(row.pixelFont),
    speedSeconds: Math.max(5, Math.min(60, Number(row.speedSeconds || 22))),
    iconFileId: String(row.iconFileId || ''),
    iconUrl: String(row.iconUrl || ''),
    linkUrl: sanitizeLinkUrl(row.linkUrl),
    active: Boolean(row.active),
    createdAt: String(row.createdAt || row.$createdAt || ''),
  }
}
