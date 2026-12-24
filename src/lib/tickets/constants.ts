import type { TicketCategory, TicketPriority, TicketStatus } from './types'

export const TICKET_DB_ID = 'ticketing_db'

export const TABLES = {
  tickets: 'tickets',
  messages: 'ticket_messages',
  attachments: 'ticket_attachments',
  rateLimits: 'login_rate_limits',
  syncState: 'sync_state',
  notificationOtps: 'notification_otps',
  siteMedia: 'site_media',
  eventBanners: 'event_banners',
} as const

export const PHOTO_BUCKET_ID = 'ticket_photos'

export const SESSION_COOKIE_NAME = 'wa_ticket_session'
export const SESSION_COOKIE_MAX_AGE = 60 * 60 * 24 * 2 // 2 days (re-login required after 2 days)

// Dynamic photo retention options: 3 days, 7 days, 14 days, 1 month (30 days)
export const VALID_RETENTION_DAYS = [3, 7, 14, 30] as const
export type PhotoRetentionDays = (typeof VALID_RETENTION_DAYS)[number]
export const DEFAULT_PHOTO_RETENTION_DAYS: PhotoRetentionDays = 3
export const DAY_MS = 24 * 60 * 60 * 1000
export const MAX_PHOTO_SIZE_BYTES = 5 * 1024 * 1024 // 5 MB

export const RETENTION_LABELS: Record<PhotoRetentionDays, { en: string; my: string }> = {
  3: { en: '3 days', my: '၃ ရက်' },
  7: { en: '7 days', my: '၇ ရက်' },
  14: { en: '14 days', my: '၁၄ ရက်' },
  30: { en: '1 month', my: '၁ လ' },
}
export const ALLOWED_PHOTO_TYPES = new Set([
  'image/jpeg',
  'image/png',
  'image/webp',
  'image/gif',
])

// Login security & brute-force rate limits
export const RATE_LIMIT_MAX_ATTEMPTS = 5
export const RATE_LIMIT_WINDOW_MS = 15 * 60 * 1000 // 15 minutes
export const RATE_LIMIT_LOCKOUT_MS = 15 * 60 * 1000 // 15 minutes lockout

export const VALID_PRIORITIES: TicketPriority[] = ['low', 'mid', 'high']
export const VALID_STATUSES: TicketStatus[] = [
  'open',
  'in_progress',
  'pending',
  'done',
  'closed',
]
export const VALID_CATEGORIES: TicketCategory[] = [
  'technical',
  'bug',
  'feature',
  'account',
  'billing',
  'other',
]

export const PRIORITY_LABELS: Record<TicketPriority, { en: string; my: string }> = {
  low: { en: 'Low', my: 'နိမ့် (Low)' },
  mid: { en: 'Mid', my: 'အလယ်အလတ် (Mid)' },
  high: { en: 'High', my: 'အရေးကြီး (High)' },
}

export const STATUS_LABELS: Record<TicketStatus, { en: string; my: string }> = {
  open: { en: 'Open', my: 'ဖွင့်ထားသည်' },
  in_progress: { en: 'In Progress', my: 'လုပ်ဆောင်နေသည်' },
  pending: { en: 'Pending', my: 'စောင့်ဆိုင်းနေသည်' },
  done: { en: 'Done', my: 'ပြီးစီးပြီ' },
  closed: { en: 'Closed', my: 'ပိတ်ပြီး' },
}

export const CATEGORY_LABELS: Record<TicketCategory, { en: string; my: string }> = {
  technical: { en: 'Technical Support', my: 'နည်းပညာအကူအညီ' },
  bug: { en: 'Bug Report', my: 'Bug အစီရင်ခံစာ' },
  feature: { en: 'Feature Request', my: 'Feature တောင်းဆိုမှု' },
  account: { en: 'Account & Access', my: 'အကောင့်နှင့် ဝင်ရောက်ခွင့်' },
  billing: { en: 'Billing & Contract', my: 'ငွေပေးချေမှုနှင့် စာချုပ်' },
  other: { en: 'General / Other', my: 'အခြား' },
}
