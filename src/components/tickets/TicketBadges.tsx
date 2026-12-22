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

export const SERIF_FONT_STYLE = {
  fontFamily: '"Times New Roman", Times, Georgia, var(--font-myanmar), serif',
} as const

const PRIORITY_STYLES: Record<TicketPriority, string> = {
  low: 'border-[#CBD5E1] bg-[#F8FAFC] text-[#475569]',
  mid: 'border-[#D97706]/40 bg-[#FFFBEB] text-[#92400E]',
  high: 'border-[#DC2626]/40 bg-[#FEF2F2] text-[#991B1B]',
}

const STATUS_STYLES: Record<TicketStatus, string> = {
  open: 'border-[#1D4ED8]/35 bg-[#EFF6FF] text-[#1E40AF]',
  in_progress: 'border-[#4338CA]/35 bg-[#EEF2FF] text-[#3730A3]',
  pending: 'border-[#B45309]/35 bg-[#FFFBEB] text-[#92400E]',
  done: 'border-[#047857]/35 bg-[#ECFDF5] text-[#065F46]',
  closed: 'border-[#94A3B8]/50 bg-[#F1F5F9] text-[#475569]',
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
      className={`inline-flex items-center border px-2 py-0.5 text-[11px] font-semibold uppercase tracking-[0.06em] ${PRIORITY_STYLES[priority]}`}
    >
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
      className={`inline-flex items-center border px-2 py-0.5 text-[11px] font-semibold uppercase tracking-[0.06em] ${STATUS_STYLES[status]}`}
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
    <span className="inline-flex items-center border border-[#D8DFE6] bg-[#F4F6F8] px-2 py-0.5 text-[11px] text-[#52606D]">
      {CATEGORY_LABELS[category]?.[locale] || category}
    </span>
  )
}

export function PaperclipIcon({ className = 'h-3.5 w-3.5' }: { className?: string }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden>
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={1.6}
        d="M21.44 11.05l-9.19 9.19a6 6 0 01-8.49-8.49l9.19-9.19a4 4 0 015.66 5.66l-9.2 9.19a2 2 0 01-2.83-2.83l8.49-8.48"
      />
    </svg>
  )
}

export function LockIcon({ className = 'h-3.5 w-3.5' }: { className?: string }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden>
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={1.6}
        d="M16 11V7a4 4 0 00-8 0v4M5 11h14v10H5V11z"
      />
    </svg>
  )
}

export function CloseIcon({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden>
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.6} d="M6 18L18 6M6 6l12 12" />
    </svg>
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
              className="flex items-center border border-dashed border-[#CBD5E1] bg-[#F4F6F8] px-2.5 py-1.5 text-xs italic text-[#52606D]"
            >
              {locale === 'my'
                ? 'ဓာတ်ပုံသက်တမ်းကုန်ဆုံးပြီး ဖျက်ပြီးပါပြီ'
                : 'Photo removed per retention policy'}
            </div>
          )
        }

        const src = `/api/tickets/attachments/${encodeURIComponent(att.fileId)}`
        return (
          <button
            key={att.fileId}
            type="button"
            onClick={() => setPreviewUrl(src)}
            className="group relative overflow-hidden border border-[#D8DFE6] bg-[#F4F6F8] transition hover:border-[#1D4ED8]"
            title={att.name}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={src}
              alt={att.name}
              loading="lazy"
              className="h-20 w-24 object-cover"
            />
            <span className="absolute bottom-0 inset-x-0 truncate bg-[#111827]/75 px-1.5 py-0.5 text-[10px] text-white">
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
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[#111827]/85 p-4"
        >
          <div className="relative max-h-[90vh] max-w-4xl" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              onClick={() => setPreviewUrl(null)}
              className="absolute -right-3 -top-3 flex h-8 w-8 items-center justify-center border border-[#D8DFE6] bg-white text-[#111827] hover:bg-[#F4F6F8]"
              aria-label="Close preview"
            >
              <CloseIcon className="h-4 w-4" />
            </button>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={previewUrl}
              alt="Attachment preview"
              className="max-h-[85vh] max-w-full border border-white/20 object-contain"
            />
          </div>
        </div>
      )}
    </div>
  )
}
