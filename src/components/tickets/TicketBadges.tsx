'use client'

import { useState } from 'react'
import {
  CATEGORY_LABELS,
  PRIORITY_LABELS,
  STATUS_LABELS,
} from '@/lib/tickets/constants'
import type {
  AttachmentMeta,
  TicketCategory,
  TicketPriority,
  TicketStatus,
} from '@/lib/tickets/types'
import type { Locale } from '@/lib/i18n'

const PRIORITY_STYLES: Record<TicketPriority, string> = {
  low: 'bg-slate-100 text-slate-700 border-slate-200',
  mid: 'bg-amber-50 text-amber-800 border-amber-200',
  high: 'bg-rose-50 text-rose-700 border-rose-200',
}

const PRIORITY_DOTS: Record<TicketPriority, string> = {
  low: 'bg-slate-400',
  mid: 'bg-amber-500',
  high: 'bg-rose-500',
}

const STATUS_STYLES: Record<TicketStatus, string> = {
  open: 'bg-blue-50 text-blue-700 border-blue-200',
  in_progress: 'bg-indigo-50 text-indigo-700 border-indigo-200',
  pending: 'bg-amber-50 text-amber-800 border-amber-200',
  done: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  closed: 'bg-slate-100 text-slate-600 border-slate-200',
}

export function PriorityBadge({
  priority,
  locale = 'en',
}: {
  priority: TicketPriority
  locale?: Locale
}) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-semibold ${PRIORITY_STYLES[priority]}`}
    >
      <span className={`h-1.5 w-1.5 rounded-full ${PRIORITY_DOTS[priority]}`} />
      {PRIORITY_LABELS[priority]?.[locale] || priority}
    </span>
  )
}

export function StatusBadge({
  status,
  locale = 'en',
}: {
  status: TicketStatus
  locale?: Locale
}) {
  return (
    <span
      className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold ${STATUS_STYLES[status]}`}
    >
      {STATUS_LABELS[status]?.[locale] || status}
    </span>
  )
}

export function CategoryBadge({
  category,
  locale = 'en',
}: {
  category: TicketCategory
  locale?: Locale
}) {
  return (
    <span className="inline-flex items-center rounded-md border border-slate-200 bg-slate-50 px-2 py-0.5 text-xs font-medium text-slate-600">
      {CATEGORY_LABELS[category]?.[locale] || category}
    </span>
  )
}

export function formatRelativeTime(iso: string, locale: Locale = 'en'): string {
  if (!iso) return ''
  const date = new Date(iso)
  const diffSec = Math.max(0, Math.floor((Date.now() - date.getTime()) / 1000))
  if (diffSec < 60) return locale === 'my' ? 'ယခုလေးတင်' : 'Just now'
  const diffMin = Math.floor(diffSec / 60)
  if (diffMin < 60) return locale === 'my' ? `${diffMin} မိနစ်အကြာ` : `${diffMin}m ago`
  const diffHr = Math.floor(diffMin / 60)
  if (diffHr < 24) return locale === 'my' ? `${diffHr} နာရီအကြာ` : `${diffHr}h ago`
  const diffDay = Math.floor(diffHr / 24)
  if (diffDay < 7) return locale === 'my' ? `${diffDay} ရက်အကြာ` : `${diffDay}d ago`
  return date.toLocaleDateString(locale === 'my' ? 'my-MM' : 'en-US', {
    month: 'short',
    day: 'numeric',
  })
}

export function AttachmentGallery({
  attachments,
  locale = 'en',
}: {
  attachments: AttachmentMeta[]
  locale?: Locale
}) {
  const [previewUrl, setPreviewUrl] = useState<string | null>(null)
  if (!attachments || attachments.length === 0) return null

  return (
    <div className="mt-2.5 flex flex-wrap gap-2">
      {attachments.map((att) => {
        const isExpired =
          att.expired || (att.expiresAt ? Date.parse(att.expiresAt) <= Date.now() : false)
        if (isExpired) {
          return (
            <div
              key={att.fileId}
              className="flex items-center gap-1.5 rounded-lg border border-dashed border-slate-300 bg-slate-50 px-3 py-2 text-xs text-slate-500"
            >
              <span>🗑️</span>
              <span>
                {locale === 'my'
                  ? 'ဓာတ်ပုံသက်တမ်းကုန်ဆုံးပြီး (၃ ရက်)'
                  : 'Photo deleted (3-day retention)'}
              </span>
            </div>
          )
        }

        const src = `/api/tickets/attachments/${encodeURIComponent(att.fileId)}`
        return (
          <button
            key={att.fileId}
            type="button"
            onClick={() => setPreviewUrl(src)}
            className="group relative overflow-hidden rounded-lg border border-slate-200 bg-slate-100 transition hover:border-blue-400"
            title={att.name}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={src}
              alt={att.name}
              loading="lazy"
              className="h-24 w-28 object-cover transition group-hover:scale-105"
            />
            <span className="absolute bottom-0 inset-x-0 truncate bg-slate-900/65 px-1.5 py-0.5 text-[10px] text-white">
              {att.name}
            </span>
          </button>
        )
      })}

      {previewUrl && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={() => setPreviewUrl(null)}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/80 p-4 backdrop-blur-sm"
        >
          <div className="relative max-h-[90vh] max-w-4xl" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              onClick={() => setPreviewUrl(null)}
              className="absolute -right-3 -top-3 flex h-8 w-8 items-center justify-center rounded-full bg-white text-sm font-bold text-slate-900 shadow-lg hover:bg-slate-100"
              aria-label="Close preview"
            >
              ✕
            </button>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={previewUrl}
              alt="Attachment preview"
              className="max-h-[85vh] max-w-full rounded-xl border border-white/20 object-contain shadow-2xl"
            />
          </div>
        </div>
      )}
    </div>
  )
}
