'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import { useRouter } from 'next/navigation'
import { localizedPath, type Locale } from '@/lib/i18n'
import {
  CATEGORY_LABELS,
  DEFAULT_PHOTO_RETENTION_DAYS,
  PRIORITY_LABELS,
  RETENTION_LABELS,
  VALID_CATEGORIES,
  VALID_PRIORITIES,
  type PhotoRetentionDays,
} from '@/lib/tickets/constants'
import { compressTicketImage } from '@/lib/tickets/compress-image'
import type {
  AttachmentMeta,
  TicketCategory,
  TicketMessageRecord,
  TicketPriority,
  TicketRecord,
  TicketUser,
} from '@/lib/tickets/types'
import {
  AttachmentGallery,
  CategoryBadge,
  CloseIcon,
  formatRelativeTime,
  PaperclipIcon,
  PriorityBadge,
  SERIF_FONT_STYLE,
  StatusBadge,
} from './TicketBadges'
import ChangePasswordModal from './ChangePasswordModal'
import NotificationEmailModal from './NotificationEmailModal'

export default function CustomerPortal({
  locale,
  user,
}: {
  locale: Locale
  user: TicketUser
}) {
  const my = locale === 'my'
  const router = useRouter()

  const [tickets, setTickets] = useState<TicketRecord[]>([])
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const [selectedTicket, setSelectedTicket] = useState<TicketRecord | null>(null)
  const [messages, setMessages] = useState<TicketMessageRecord[]>([])
  const [loadingList, setLoadingList] = useState(true)
  const [loadingDetail, setLoadingDetail] = useState(false)
  const [retentionDays, setRetentionDays] = useState<PhotoRetentionDays>(
    DEFAULT_PHOTO_RETENTION_DAYS
  )

  const syncVersionRef = useRef<number>(0)
  const [liveStatus, setLiveStatus] = useState<'live' | 'syncing'>('live')

  // New Ticket, Notification & Password Modals
  const [newModalOpen, setNewModalOpen] = useState(false)
  const [passwordModalOpen, setPasswordModalOpen] = useState(false)
  const [notifyModalOpen, setNotifyModalOpen] = useState(false)
  const [notifyEnabled, setNotifyEnabled] = useState(Boolean(user.notifyEnabled))
  const [notifyEmail, setNotifyEmail] = useState(user.notifyEmail || '')
  const [subject, setSubject] = useState('')
  const [category, setCategory] = useState<TicketCategory>('technical')
  const [priority, setPriority] = useState<TicketPriority>('mid')
  const [description, setDescription] = useState('')
  const [newAttachments, setNewAttachments] = useState<AttachmentMeta[]>([])
  const [uploadingNew, setUploadingNew] = useState(false)
  const [creating, setCreating] = useState(false)
  const [formError, setFormError] = useState('')

  // Reply
  const [replyText, setReplyText] = useState('')
  const [replyAttachments, setReplyAttachments] = useState<AttachmentMeta[]>([])
  const [uploadingReply, setUploadingReply] = useState(false)
  const [sendingReply, setSendingReply] = useState(false)
  const [replyError, setReplyError] = useState('')
  const threadEndRef = useRef<HTMLDivElement | null>(null)

  const retentionLabel = RETENTION_LABELS[retentionDays]?.[locale] || `${retentionDays} days`

  const fetchTickets = useCallback(
    async (silent = false) => {
      if (!silent) setLoadingList(true)
      try {
        const res = await fetch('/api/tickets', { cache: 'no-store' })
        if (res.status === 401) {
          router.push(localizedPath(locale, '/support'))
          return
        }
        const data = await res.json()
        setTickets(data.tickets || [])
        if (typeof data.syncVersion === 'number') {
          syncVersionRef.current = data.syncVersion
        }
        if (data.photoRetentionDays) {
          setRetentionDays(data.photoRetentionDays)
        }
      } finally {
        if (!silent) setLoadingList(false)
      }
    },
    [locale, router]
  )

  const fetchTicketDetail = useCallback(async (ticketId: string, silent = false) => {
    if (!silent) setLoadingDetail(true)
    try {
      const res = await fetch(`/api/tickets/${ticketId}`, { cache: 'no-store' })
      if (!res.ok) return
      const data = await res.json()
      setSelectedTicket(data.ticket || null)
      setMessages(data.messages || [])
      if (typeof data.syncVersion === 'number') {
        syncVersionRef.current = data.syncVersion
      }
    } finally {
      if (!silent) setLoadingDetail(false)
    }
  }, [])

  useEffect(() => {
    fetchTickets()
  }, [fetchTickets])

  useEffect(() => {
    if (selectedId) {
      fetchTicketDetail(selectedId)
    } else {
      setSelectedTicket(null)
      setMessages([])
    }
  }, [selectedId, fetchTicketDetail])

  // Real-time live sync
  useEffect(() => {
    let active = true
    const checkSync = async () => {
      if (!active || document.hidden) return
      try {
        const res = await fetch(`/api/tickets/events?version=${syncVersionRef.current}`, {
          cache: 'no-store',
        })
        if (!res.ok) return
        const data = await res.json()
        if (data.photoRetentionDays) {
          setRetentionDays(data.photoRetentionDays)
        }
        if (data.changed) {
          setLiveStatus('syncing')
          syncVersionRef.current = data.version
          await fetchTickets(true)
          if (selectedId) {
            await fetchTicketDetail(selectedId, true)
          }
          setLiveStatus('live')
        }
      } catch {
        // Ignore transient network errors
      }
    }

    const interval = setInterval(checkSync, 3000)
    const onFocus = () => checkSync()
    window.addEventListener('focus', onFocus)
    return () => {
      active = false
      clearInterval(interval)
      window.removeEventListener('focus', onFocus)
    }
  }, [fetchTickets, fetchTicketDetail, selectedId])

  const uploadPhoto = async (file: File, ticketId = ''): Promise<AttachmentMeta | null> => {
    const compressed = await compressTicketImage(file)
    const form = new FormData()
    form.append('file', compressed)
    if (ticketId) form.append('ticketId', ticketId)

    const res = await fetch('/api/tickets/attachments', {
      method: 'POST',
      body: form,
    })
    const data = await res.json()
    if (!res.ok) {
      throw new Error(data.error || 'Failed to upload photo.')
    }
    return data.attachment
  }

  const handleNewFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []).slice(0, 5 - newAttachments.length)
    if (files.length === 0) return
    setUploadingNew(true)
    setFormError('')
    try {
      for (const file of files) {
        const att = await uploadPhoto(file)
        if (att) setNewAttachments((prev) => [...prev, att])
      }
    } catch (err: unknown) {
      setFormError((err as Error).message)
    } finally {
      setUploadingNew(false)
      e.target.value = ''
    }
  }

  const handleReplyFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []).slice(0, 5 - replyAttachments.length)
    if (files.length === 0 || !selectedId) return
    setUploadingReply(true)
    setReplyError('')
    try {
      for (const file of files) {
        const att = await uploadPhoto(file, selectedId)
        if (att) setReplyAttachments((prev) => [...prev, att])
      }
    } catch (err: unknown) {
      setReplyError((err as Error).message)
    } finally {
      setUploadingReply(false)
      e.target.value = ''
    }
  }

  const handleCreateTicket = async (e: React.FormEvent) => {
    e.preventDefault()
    if (creating) return
    setFormError('')
    setCreating(true)
    try {
      const res = await fetch('/api/tickets', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          subject,
          category,
          priority,
          description,
          attachments: newAttachments,
        }),
      })
      const data = await res.json()
      if (!res.ok) {
        setFormError(data.error || 'Could not create ticket.')
        setCreating(false)
        return
      }
      setNewModalOpen(false)
      setSubject('')
      setDescription('')
      setPriority('mid')
      setCategory('technical')
      setNewAttachments([])
      await fetchTickets(true)
      if (data.ticket?.id) {
        setSelectedId(data.ticket.id)
      }
    } catch {
      setFormError('Network error while creating ticket.')
    } finally {
      setCreating(false)
    }
  }

  const handleSendReply = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!selectedId || sendingReply) return
    if (!replyText.trim() && replyAttachments.length === 0) return
    setSendingReply(true)
    setReplyError('')
    try {
      const res = await fetch(`/api/tickets/${selectedId}/messages`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          body: replyText,
          attachments: replyAttachments,
        }),
      })
      const data = await res.json()
      if (!res.ok) {
        setReplyError(data.error || 'Could not send reply.')
        setSendingReply(false)
        return
      }
      setReplyText('')
      setReplyAttachments([])
      await Promise.all([fetchTicketDetail(selectedId, true), fetchTickets(true)])
      threadEndRef.current?.scrollIntoView({ behavior: 'smooth' })
    } catch {
      setReplyError('Network error while sending reply.')
    } finally {
      setSendingReply(false)
    }
  }

  const handleLogout = async () => {
    await fetch('/api/tickets/auth/logout', { method: 'POST' })
    router.push(localizedPath(locale, '/support'))
    router.refresh()
  }

  const activeCount = tickets.filter((t) =>
    ['open', 'in_progress', 'pending'].includes(t.status)
  ).length
  const doneCount = tickets.filter((t) => ['done', 'closed'].includes(t.status)).length

  return (
    <main
      id="main-content"
      style={SERIF_FONT_STYLE}
      className="fixed inset-0 flex flex-col overflow-hidden bg-[#FFFFFF] pt-16 text-[#0B1220]"
    >
      {/* Compact Top Utility Bar (Midnight Navy Brand Chrome) */}
      <div className="flex shrink-0 flex-wrap items-center justify-between gap-3 border-b border-[#1E293B] bg-[#0B1220] px-4 py-2.5 text-white sm:px-6">
        <div className="flex min-w-0 items-center gap-3">
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#67E8F9]">
                Support &amp; Tickets
              </span>
              <span className="text-[#334155]">|</span>
              <span className="text-xs text-[#CBD5E1]">Customers &amp; Partners</span>
            </div>
            <h1 className="truncate text-lg font-bold leading-tight text-white">
              {user.name}
              {user.org ? (
                <span className="ml-1.5 text-sm font-normal text-[#94A3B8]">
                  — {user.org}
                </span>
              ) : null}
            </h1>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="hidden items-center gap-3 border-r border-[#1E293B] pr-3 font-mono text-xs text-[#CBD5E1] md:flex">
            <span>Total {tickets.length}</span>
            <span className="text-[#38BDF8]">Active {activeCount}</span>
            <span className="text-[#67E8F9]">Resolved {doneCount}</span>
          </div>

          <span className="inline-flex items-center gap-1.5 text-xs text-[#CBD5E1]">
            <span className="h-2 w-2 rounded-full bg-[#67E8F9]" />
            {liveStatus === 'syncing' ? (my ? 'အပ်ဒိတ်...' : 'Syncing') : my ? 'တိုက်ရိုက်' : 'Live'}
          </span>

          <button
            type="button"
            onClick={() => setNewModalOpen(true)}
            className="bg-[#38BDF8] px-3.5 py-1.5 text-xs font-bold text-[#0B1220] transition hover:bg-[#67E8F9]"
          >
            {my ? '+ Ticket အသစ်ဖွင့်ရန်' : '+ New Ticket'}
          </button>
          <button
            type="button"
            onClick={() => setNotifyModalOpen(true)}
            className={`border px-3 py-1.5 text-xs font-semibold transition ${
              notifyEnabled
                ? 'border-[#38BDF8] bg-[#132238] text-[#67E8F9]'
                : 'border-[#334155] bg-transparent text-[#E2E8F0] hover:bg-[#132238]'
            }`}
          >
            {notifyEnabled
              ? my
                ? 'အီးမေးလ်အသိပေးချက်: ဖွင့်ထား'
                : 'Email Alerts: On'
              : my
                ? 'အီးမေးလ်အသိပေးချက် ထည့်ရန်'
                : 'Add Email Alerts'}
          </button>
          <button
            type="button"
            onClick={() => setPasswordModalOpen(true)}
            className="border border-[#334155] bg-transparent px-3 py-1.5 text-xs font-semibold text-[#E2E8F0] hover:bg-[#132238]"
          >
            {my ? 'စကားဝှက်ပြောင်း' : 'Password'}
          </button>
          <button
            type="button"
            onClick={handleLogout}
            className="border border-[#334155] bg-transparent px-3 py-1.5 text-xs font-semibold text-[#E2E8F0] hover:bg-[#132238]"
          >
            {my ? 'ထွက်ရန်' : 'Sign out'}
          </button>
        </div>
      </div>

      {/* Viewport-Locked Split Ledger */}
      <div className="grid min-h-0 flex-1 grid-cols-1 lg:grid-cols-12">
        {/* Left Column: Ticket List (internal scroll only) */}
        <section
          className={`flex min-h-0 flex-col border-r border-[#D8DFE6] bg-[#FFFFFF] lg:col-span-4 ${
            selectedId ? 'hidden lg:flex' : 'flex'
          }`}
        >
          <div className="flex shrink-0 items-center justify-between border-b border-[#D8DFE6] bg-[#F8FAFC] px-4 py-2">
            <h2 className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#52606D]">
              {my ? 'သင့် Tickets များ' : 'Your Tickets'} ({tickets.length})
            </h2>
            <span className="text-[11px] text-[#52606D]">
              {my ? `ဓာတ်ပုံသိမ်းချိန်: ${retentionLabel}` : `Photo retention: ${retentionLabel}`}
            </span>
          </div>

          <div className="min-h-0 flex-1 overflow-y-auto">
            {loadingList ? (
              <div className="p-6 text-center text-sm text-[#52606D]">
                {my ? 'ဖွင့်နေသည်...' : 'Loading tickets...'}
              </div>
            ) : tickets.length === 0 ? (
              <div className="p-8 text-center">
                <p className="text-sm text-[#52606D]">
                  {my
                    ? 'Ticket မရှိသေးပါ။ အသစ်တစ်ခု ဖွင့်လိုက်ပါ။'
                    : 'No tickets yet. Open a ticket to reach our engineers.'}
                </p>
                <button
                  type="button"
                  onClick={() => setNewModalOpen(true)}
                  className="mt-4 bg-[#1D4ED8] px-4 py-2 text-xs font-semibold text-white hover:bg-[#1E40AF]"
                >
                  {my ? 'Ticket အသစ်ဖွင့်ရန်' : 'Open First Ticket'}
                </button>
              </div>
            ) : (
              <ul className="divide-y divide-[#E2E8F0]">
                {tickets.map((t) => {
                  const isSelected = t.id === selectedId
                  return (
                    <li key={t.id}>
                      <button
                        type="button"
                        onClick={() => setSelectedId(t.id)}
                        className={`w-full px-4 py-3 text-left transition ${
                          isSelected
                            ? 'border-l-[3px] border-l-[#38BDF8] bg-[#F0F9FF]'
                            : 'border-l-[3px] border-l-transparent hover:bg-[#F8FAFC]'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-mono text-xs font-semibold text-[#52606D]">
                            {t.ticketCode}
                          </span>
                          <span className="font-mono text-[11px] text-[#64748B]">
                            {formatRelativeTime(t.lastMessageAt, locale)}
                          </span>
                        </div>
                        <p className="mt-1 line-clamp-1 text-sm font-bold text-[#111827]">
                          {t.subject}
                        </p>
                        <div className="mt-1.5 flex flex-wrap items-center gap-1.5">
                          <StatusBadge status={t.status} locale={locale} />
                          <PriorityBadge priority={t.priority} locale={locale} />
                          {t.lastMessageBy === 'engineer' && t.status !== 'closed' && (
                            <span className="text-[11px] font-semibold text-[#1D4ED8]">
                              {my ? '· Engineer ပြန်ကြားပြီး' : '· Replied'}
                            </span>
                          )}
                        </div>
                      </button>
                    </li>
                  )
                })}
              </ul>
            )}
          </div>
        </section>

        {/* Right Column: Ticket Conversation (internal scroll + docked reply bar) */}
        <section
          className={`flex min-h-0 flex-col bg-[#FFFFFF] lg:col-span-8 ${
            selectedId ? 'flex' : 'hidden lg:flex'
          }`}
        >
          {!selectedId ? (
            <div className="flex flex-1 flex-col items-center justify-center p-8 text-center">
              <p className="text-base font-bold text-[#111827]">
                {my ? 'Ticket တစ်ခု ရွေးချယ်ပါ' : 'Select a ticket to read correspondence'}
              </p>
              <p className="mt-1 text-xs text-[#52606D]">
                {my
                  ? 'Engineer များ၏ ပြန်ကြားချက်များသည် အလိုအလျောက် တိုက်ရိုက်ပေါ်လာပါမည်။'
                  : 'Updates from Support Engineers appear automatically without refreshing.'}
              </p>
            </div>
          ) : loadingDetail || !selectedTicket ? (
            <div className="flex flex-1 items-center justify-center text-sm text-[#52606D]">
              {my ? 'ဖွင့်နေသည်...' : 'Loading conversation...'}
            </div>
          ) : (
            <>
              {/* Compact Ticket Header */}
              <div className="shrink-0 border-b border-[#D8DFE6] bg-[#F8FAFC] px-5 py-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setSelectedId(null)}
                      className="border border-[#CBD5E1] bg-white px-2 py-0.5 text-xs text-[#111827] lg:hidden"
                    >
                      Back
                    </button>
                    <span className="font-mono text-xs font-bold text-[#0284C7]">
                      {selectedTicket.ticketCode}
                    </span>
                    <span className="text-xs text-[#52606D]">
                      {selectedTicket.assigneeName
                        ? `· ${my ? 'တာဝန်ခံ' : 'Owner'}: ${selectedTicket.assigneeName}`
                        : `· ${my ? 'တာဝန်ချထားရန် စောင့်နေသည်' : 'Awaiting assignment'}`}
                    </span>
                  </div>
                  <div className="flex flex-wrap items-center gap-1.5">
                    <CategoryBadge category={selectedTicket.category} locale={locale} />
                    <PriorityBadge priority={selectedTicket.priority} locale={locale} />
                    <StatusBadge status={selectedTicket.status} locale={locale} />
                  </div>
                </div>
                <h2 className="mt-1 text-lg font-bold text-[#111827]">
                  {selectedTicket.subject}
                </h2>
              </div>

              {/* Scrollable Thread */}
              <div className="min-h-0 flex-1 space-y-3 overflow-y-auto bg-[#FFFFFF] px-5 py-4">
                <div className="border border-[#D5E3EE] border-l-[3px] border-l-[#38BDF8] bg-[#F4F9FC] p-3.5">
                  <div className="flex items-center justify-between text-xs text-[#52606D]">
                    <span className="font-bold text-[#111827]">
                      {selectedTicket.customerName}
                    </span>
                    <span className="font-mono text-[11px]">
                      {formatRelativeTime(selectedTicket.createdAt, locale)}
                    </span>
                  </div>
                  <p className="mt-1.5 whitespace-pre-wrap text-sm leading-relaxed text-[#111827]">
                    {selectedTicket.description}
                  </p>
                  <AttachmentGallery attachments={selectedTicket.attachments} locale={locale} />
                </div>

                {messages.map((msg) => {
                  if (msg.authorRole === 'system') {
                    return (
                      <div key={msg.id} className="flex items-center gap-3 py-1">
                        <span className="h-px flex-1 bg-[#E2E8F0]" />
                        <span className="text-[11px] italic text-[#52606D]">
                          {msg.body} · {formatRelativeTime(msg.createdAt, locale)}
                        </span>
                        <span className="h-px flex-1 bg-[#E2E8F0]" />
                      </div>
                    )
                  }
                  const isEng = msg.authorRole === 'engineer'
                  return (
                    <div
                      key={msg.id}
                      className={`border p-3.5 ${
                        isEng
                          ? 'border-[#CBD5E1] border-l-[3px] border-l-[#0B1220] bg-[#F4F9FC]'
                          : 'border-[#E2E8F0] bg-white'
                      }`}
                    >
                      <div className="flex items-center justify-between text-xs">
                        <div className="flex items-center gap-2">
                          <span className="font-bold text-[#111827]">{msg.authorName}</span>
                          {isEng && (
                            <span className="border border-[#0B1220] bg-[#0B1220] px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.06em] text-[#67E8F9]">
                              Support Engineer
                            </span>
                          )}
                        </div>
                        <span className="font-mono text-[11px] text-[#64748B]">
                          {formatRelativeTime(msg.createdAt, locale)}
                        </span>
                      </div>
                      <p className="mt-1.5 whitespace-pre-wrap text-sm leading-relaxed text-[#111827]">
                        {msg.body}
                      </p>
                      <AttachmentGallery attachments={msg.attachments} locale={locale} />
                    </div>
                  )
                })}
                <div ref={threadEndRef} />
              </div>

              {/* Docked Compact Reply Bar */}
              {selectedTicket.status === 'closed' ? (
                <div className="shrink-0 border-t border-[#D8DFE6] bg-[#F4F6F8] px-5 py-3 text-center text-xs text-[#52606D]">
                  {my
                    ? 'ဤ Ticket ကို ပိတ်ပြီးဖြစ်ပါသည်။ ထပ်မံအကူအညီလိုအပ်ပါက Ticket အသစ်ဖွင့်ပါ။'
                    : 'This ticket is closed. Open a new ticket for further assistance.'}
                </div>
              ) : (
                <form
                  onSubmit={handleSendReply}
                  className="shrink-0 border-t border-[#D8DFE6] bg-[#F8FAFC] px-5 py-3"
                >
                  {replyError && (
                    <p className="mb-1.5 text-xs font-semibold text-[#991B1B]">{replyError}</p>
                  )}
                  {replyAttachments.length > 0 && (
                    <div className="mb-2 flex flex-wrap gap-1.5">
                      {replyAttachments.map((att) => (
                        <span
                          key={att.fileId}
                          className="inline-flex items-center gap-1.5 border border-[#CBD5E1] bg-white px-2 py-0.5 text-xs text-[#111827]"
                        >
                          {att.name}
                          <button
                            type="button"
                            onClick={() =>
                              setReplyAttachments((prev) =>
                                prev.filter((a) => a.fileId !== att.fileId)
                              )
                            }
                            aria-label="Remove attachment"
                            className="text-[#52606D] hover:text-[#991B1B]"
                          >
                            <CloseIcon className="h-3 w-3" />
                          </button>
                        </span>
                      ))}
                    </div>
                  )}
                  <div className="flex items-end gap-2">
                    <textarea
                      rows={2}
                      placeholder={
                        my ? 'ပြန်ကြားချက် ရေးပါ...' : 'Write a reply to Support Engineers...'
                      }
                      value={replyText}
                      onChange={(e) => setReplyText(e.target.value)}
                      className="min-h-[56px] flex-1 resize-none border border-[#CBD5E1] bg-white px-3 py-2 text-sm text-[#111827] placeholder:text-[#94A3B8] focus:border-[#1D4ED8] focus:outline-none"
                    />
                    <div className="flex flex-col gap-1.5">
                      <label className="inline-flex cursor-pointer items-center justify-center gap-1 border border-[#CBD5E1] bg-white px-3 py-1.5 text-xs font-semibold text-[#111827] hover:bg-[#F4F6F8]">
                        <PaperclipIcon className="h-3.5 w-3.5" />
                        <span>
                          {uploadingReply
                            ? my
                              ? 'တင်နေသည်'
                              : 'Uploading'
                            : my
                              ? 'ဓာတ်ပုံ'
                              : 'Photo'}
                        </span>
                        <input
                          type="file"
                          accept="image/jpeg,image/png,image/webp,image/gif"
                          multiple
                          disabled={uploadingReply || replyAttachments.length >= 5}
                          onChange={handleReplyFileChange}
                          className="hidden"
                        />
                      </label>
                      <button
                        type="submit"
                        disabled={
                          sendingReply ||
                          uploadingReply ||
                          (!replyText.trim() && replyAttachments.length === 0)
                        }
                        className="bg-[#0B1220] px-4 py-1.5 text-xs font-semibold text-white hover:bg-[#132238] disabled:opacity-50"
                      >
                        {sendingReply
                          ? my
                            ? 'ပို့နေသည်'
                            : 'Sending'
                          : my
                            ? 'ပို့ရန်'
                            : 'Send'}
                      </button>
                    </div>
                  </div>
                </form>
              )}
            </>
          )}
        </section>
      </div>

      {/* New Ticket Modal */}
      {newModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-[90] flex items-center justify-center bg-[#111827]/60 p-4"
        >
          <div className="w-full max-w-lg border border-[#D8DFE6] bg-white p-6 shadow-xl">
            <div className="flex items-center justify-between border-b border-[#D8DFE6] pb-3">
              <h2 className="text-xl font-bold text-[#111827]">
                {my ? 'Ticket အသစ်ဖွင့်ရန်' : 'New Support Ticket'}
              </h2>
              <button
                type="button"
                onClick={() => setNewModalOpen(false)}
                aria-label="Close modal"
                className="p-1 text-[#52606D] hover:text-[#111827]"
              >
                <CloseIcon />
              </button>
            </div>

            {formError && (
              <div className="mt-3 border border-[#DC2626]/40 bg-[#FEF2F2] px-3 py-2 text-xs text-[#991B1B]">
                {formError}
              </div>
            )}

            <form onSubmit={handleCreateTicket} className="mt-4 space-y-3.5">
              <div>
                <label className="mb-1 block text-xs font-semibold uppercase tracking-[0.06em] text-[#52606D]">
                  {my ? 'ခေါင်းစဉ်' : 'Subject'} *
                </label>
                <input
                  type="text"
                  required
                  minLength={3}
                  maxLength={200}
                  placeholder={my ? 'အကြောင်းအရာအကျဉ်း' : 'Concise summary of the issue'}
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  className="w-full border border-[#CBD5E1] px-3 py-2 text-sm text-[#111827] focus:border-[#1D4ED8] focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-semibold uppercase tracking-[0.06em] text-[#52606D]">
                    {my ? 'အမျိုးအစား' : 'Category'}
                  </label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value as TicketCategory)}
                    className="w-full border border-[#CBD5E1] bg-white px-2.5 py-2 text-sm text-[#111827]"
                  >
                    {VALID_CATEGORIES.map((cat) => (
                      <option key={cat} value={cat}>
                        {CATEGORY_LABELS[cat][locale]}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="mb-1 block text-xs font-semibold uppercase tracking-[0.06em] text-[#52606D]">
                    {my ? 'ဦးစားပေးအဆင့်' : 'Priority'}
                  </label>
                  <div className="grid grid-cols-3 gap-1">
                    {VALID_PRIORITIES.map((p) => (
                      <button
                        key={p}
                        type="button"
                        onClick={() => setPriority(p)}
                        className={`border py-2 text-xs font-semibold uppercase tracking-wide ${
                          priority === p
                            ? p === 'high'
                              ? 'border-[#DC2626] bg-[#FEF2F2] text-[#991B1B]'
                              : p === 'mid'
                                ? 'border-[#D97706] bg-[#FFFBEB] text-[#92400E]'
                                : 'border-[#111827] bg-[#F4F6F8] text-[#111827]'
                            : 'border-[#CBD5E1] bg-white text-[#52606D] hover:bg-[#F8FAFC]'
                        }`}
                      >
                        {PRIORITY_LABELS[p][locale]}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold uppercase tracking-[0.06em] text-[#52606D]">
                  {my ? 'အသေးစိတ်အကြောင်းအရာ' : 'Description'} *
                </label>
                <textarea
                  rows={3}
                  required
                  minLength={5}
                  maxLength={5000}
                  placeholder={
                    my
                      ? 'ဖြစ်ပွားပုံအသေးစိတ်ကို ရေးသားပါ...'
                      : 'Describe the issue and relevant context...'
                  }
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="w-full border border-[#CBD5E1] px-3 py-2 text-sm text-[#111827] focus:border-[#1D4ED8] focus:outline-none"
                />
              </div>

              <div>
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold uppercase tracking-[0.06em] text-[#52606D]">
                    {my ? 'ဓာတ်ပုံများ' : 'Photos (Optional)'}
                  </span>
                  <span className="italic text-[#52606D]">
                    {my
                      ? `${retentionLabel} အကြာတွင် အလိုအလျောက်ဖျက်မည်`
                      : `Auto-deleted after ${retentionLabel}`}
                  </span>
                </div>
                <label className="mt-1.5 flex cursor-pointer items-center justify-center gap-2 border border-dashed border-[#94A3B8] bg-[#F8FAFC] px-3 py-2.5 text-xs font-semibold text-[#111827] hover:border-[#1D4ED8]">
                  <PaperclipIcon className="h-3.5 w-3.5" />
                  <span>
                    {uploadingNew
                      ? my
                        ? 'ဓာတ်ပုံတင်နေသည်...'
                        : 'Compressing & uploading...'
                      : my
                        ? 'ဓာတ်ပုံရွေးချယ်ရန် (အများဆုံး ၅ ပုံ)'
                        : 'Select photos (up to 5, auto-compressed)'}
                  </span>
                  <input
                    type="file"
                    accept="image/jpeg,image/png,image/webp,image/gif"
                    multiple
                    disabled={uploadingNew || newAttachments.length >= 5}
                    onChange={handleNewFileChange}
                    className="hidden"
                  />
                </label>
                {newAttachments.length > 0 && (
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {newAttachments.map((att) => (
                      <span
                        key={att.fileId}
                        className="inline-flex items-center gap-1.5 border border-[#CBD5E1] bg-white px-2 py-0.5 text-xs"
                      >
                        {att.name}
                        <button
                          type="button"
                          onClick={() =>
                            setNewAttachments((prev) =>
                              prev.filter((a) => a.fileId !== att.fileId)
                            )
                          }
                          aria-label="Remove photo"
                          className="text-[#52606D] hover:text-[#991B1B]"
                        >
                          <CloseIcon className="h-3 w-3" />
                        </button>
                      </span>
                    ))}
                  </div>
                )}
              </div>

              <div className="flex items-center justify-end gap-2 border-t border-[#D8DFE6] pt-3">
                <button
                  type="button"
                  onClick={() => setNewModalOpen(false)}
                  className="border border-[#CBD5E1] px-4 py-2 text-xs font-semibold text-[#111827] hover:bg-[#F4F6F8]"
                >
                  {my ? 'ပယ်ဖျက်ရန်' : 'Cancel'}
                </button>
                <button
                  type="submit"
                  disabled={creating || uploadingNew}
                  className="bg-[#0B1220] px-5 py-2 text-xs font-semibold text-white hover:bg-[#132238] disabled:opacity-50"
                >
                  {creating
                    ? my
                      ? 'ဖွင့်နေသည်...'
                      : 'Creating...'
                    : my
                      ? 'Ticket ဖွင့်ရန်'
                      : 'Create Ticket'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
      <ChangePasswordModal
        open={passwordModalOpen}
        onClose={() => setPasswordModalOpen(false)}
        locale={locale}
      />
      <NotificationEmailModal
        open={notifyModalOpen}
        onClose={() => setNotifyModalOpen(false)}
        locale={locale}
        initialEmail={notifyEmail}
        initialEnabled={notifyEnabled}
        onUpdated={(em, en) => {
          setNotifyEmail(em)
          setNotifyEnabled(en)
        }}
      />
    </main>
  )
}
