'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import { useRouter } from 'next/navigation'
import { localizedPath, type Locale } from '@/lib/i18n'
import {
  CATEGORY_LABELS,
  PRIORITY_LABELS,
  VALID_CATEGORIES,
  VALID_PRIORITIES,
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
  formatRelativeTime,
  PriorityBadge,
  StatusBadge,
} from './TicketBadges'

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

  // Live sync version (auto-refreshes via webhook/sync_state without manual reload)
  const syncVersionRef = useRef<number>(0)
  const [liveStatus, setLiveStatus] = useState<'live' | 'syncing'>('live')

  // New Ticket Modal
  const [newModalOpen, setNewModalOpen] = useState(false)
  const [subject, setSubject] = useState('')
  const [category, setCategory] = useState<TicketCategory>('technical')
  const [priority, setPriority] = useState<TicketPriority>('mid')
  const [description, setDescription] = useState('')
  const [newAttachments, setNewAttachments] = useState<AttachmentMeta[]>([])
  const [uploadingNew, setUploadingNew] = useState(false)
  const [creating, setCreating] = useState(false)
  const [formError, setFormError] = useState('')

  // Reply state
  const [replyText, setReplyText] = useState('')
  const [replyAttachments, setReplyAttachments] = useState<AttachmentMeta[]>([])
  const [uploadingReply, setUploadingReply] = useState(false)
  const [sendingReply, setSendingReply] = useState(false)
  const [replyError, setReplyError] = useState('')
  const threadEndRef = useRef<HTMLDivElement | null>(null)

  const fetchTickets = useCallback(async (silent = false) => {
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
    } finally {
      if (!silent) setLoadingList(false)
    }
  }, [locale, router])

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

  // Real-time live sync loop (checks lightweight /api/tickets/events every 3s, pauses when tab hidden)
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
        // Ignore transient network hiccups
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
    <main id="main-content" className="min-h-screen bg-slate-50 pt-20 pb-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Top bar */}
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-blue-50 px-2.5 py-0.5 text-xs font-semibold text-blue-700">
                Customers &amp; Partners
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-semibold text-emerald-700">
                <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-500" />
                {liveStatus === 'syncing'
                  ? my
                    ? 'အပ်ဒိတ်လုပ်နေသည်...'
                    : 'Syncing...'
                  : my
                    ? 'တိုက်ရိုက်ချိတ်ဆက်ထားသည်'
                    : 'Live Sync'}
              </span>
            </div>
            <h1 className="mt-1.5 font-[var(--font-display)] text-2xl font-bold text-slate-900">
              {user.name}
              {user.org ? (
                <span className="ml-2 text-base font-normal text-slate-500">
                  · {user.org}
                </span>
              ) : null}
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => setNewModalOpen(true)}
              className="rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700"
            >
              + {my ? 'Ticket အသစ်ဖွင့်ရန်' : 'New Ticket'}
            </button>
            <button
              type="button"
              onClick={handleLogout}
              className="rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
            >
              {my ? 'ထွက်ရန်' : 'Sign Out'}
            </button>
          </div>
        </div>

        {/* Summary stats */}
        <div className="mb-6 grid grid-cols-3 gap-3 sm:gap-4">
          <div className="rounded-xl border border-slate-200 bg-white p-4">
            <p className="text-xs font-medium text-slate-500">
              {my ? 'စုစုပေါင်း Tickets' : 'Total Tickets'}
            </p>
            <p className="mt-1 text-2xl font-bold text-slate-900">{tickets.length}</p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-4">
            <p className="text-xs font-medium text-blue-600">
              {my ? 'လုပ်ဆောင်နေဆဲ' : 'Active'}
            </p>
            <p className="mt-1 text-2xl font-bold text-blue-700">{activeCount}</p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-4">
            <p className="text-xs font-medium text-emerald-600">
              {my ? 'ပြီးစီး / ပိတ်ပြီး' : 'Done & Closed'}
            </p>
            <p className="mt-1 text-2xl font-bold text-emerald-700">{doneCount}</p>
          </div>
        </div>

        {/* Split-pane Workspace */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Ticket List */}
          <section className="lg:col-span-5">
            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
              <div className="border-b border-slate-100 px-4 py-3">
                <h2 className="text-sm font-bold text-slate-900">
                  {my ? 'သင့် Tickets များ' : 'Your Support Tickets'}
                </h2>
              </div>

              {loadingList ? (
                <div className="p-8 text-center text-sm text-slate-500">
                  {my ? 'ဖွင့်နေသည်...' : 'Loading tickets...'}
                </div>
              ) : tickets.length === 0 ? (
                <div className="p-8 text-center">
                  <p className="text-sm text-slate-600">
                    {my
                      ? 'Ticket မရှိသေးပါ။ အသစ်တစ်ခု ဖွင့်လိုက်ပါ။'
                      : 'No tickets yet. Create your first support ticket.'}
                  </p>
                  <button
                    type="button"
                    onClick={() => setNewModalOpen(true)}
                    className="mt-4 rounded-xl bg-blue-600 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-700"
                  >
                    + {my ? 'Ticket အသစ်ဖွင့်ရန်' : 'Create Ticket'}
                  </button>
                </div>
              ) : (
                <ul className="divide-y divide-slate-100 max-h-[68vh] overflow-y-auto">
                  {tickets.map((t) => {
                    const isSelected = t.id === selectedId
                    return (
                      <li key={t.id}>
                        <button
                          type="button"
                          onClick={() => setSelectedId(t.id)}
                          className={`w-full px-4 py-3.5 text-left transition ${
                            isSelected ? 'bg-blue-50/70' : 'hover:bg-slate-50'
                          }`}
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="font-mono text-xs font-bold text-slate-500">
                              {t.ticketCode}
                            </span>
                            <span className="text-[11px] text-slate-400">
                              {formatRelativeTime(t.lastMessageAt, locale)}
                            </span>
                          </div>
                          <p className="mt-1 line-clamp-1 text-sm font-semibold text-slate-900">
                            {t.subject}
                          </p>
                          <div className="mt-2 flex flex-wrap items-center gap-1.5">
                            <StatusBadge status={t.status} locale={locale} />
                            <PriorityBadge priority={t.priority} locale={locale} />
                            {t.lastMessageBy === 'engineer' && t.status !== 'closed' && (
                              <span className="rounded-full bg-cyan-50 px-2 py-0.5 text-[10px] font-semibold text-cyan-700">
                                {my ? 'Engineer ပြန်ကြားပြီး' : 'Engineer replied'}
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

          {/* Ticket Detail & Conversation */}
          <section className="lg:col-span-7">
            <div className="flex min-h-[68vh] flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
              {!selectedId ? (
                <div className="flex flex-1 flex-col items-center justify-center p-10 text-center text-slate-500">
                  <span className="text-3xl">🎫</span>
                  <p className="mt-3 text-sm font-medium text-slate-700">
                    {my
                      ? 'အသေးစိတ်ကြည့်ရန် Ticket တစ်ခုကို ရွေးချယ်ပါ'
                      : 'Select a ticket to view conversation & live updates'}
                  </p>
                </div>
              ) : loadingDetail || !selectedTicket ? (
                <div className="flex flex-1 items-center justify-center p-10 text-sm text-slate-500">
                  {my ? 'ဖွင့်နေသည်...' : 'Loading conversation...'}
                </div>
              ) : (
                <>
                  {/* Ticket header */}
                  <div className="border-b border-slate-100 p-5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-mono text-xs font-bold text-blue-700">
                        {selectedTicket.ticketCode}
                      </span>
                      <div className="flex flex-wrap items-center gap-1.5">
                        <CategoryBadge category={selectedTicket.category} locale={locale} />
                        <PriorityBadge priority={selectedTicket.priority} locale={locale} />
                        <StatusBadge status={selectedTicket.status} locale={locale} />
                      </div>
                    </div>
                    <h2 className="mt-2 text-lg font-bold text-slate-900">
                      {selectedTicket.subject}
                    </h2>
                    <p className="mt-1 text-xs text-slate-500">
                      {selectedTicket.assigneeName
                        ? `${my ? 'တာဝန်ခံ Engineer' : 'Assigned to'}: ${selectedTicket.assigneeName}`
                        : my
                          ? 'Engineer တာဝန်ချထားရန် စောင့်ဆိုင်းနေသည်'
                          : 'Waiting for engineer assignment'}
                    </p>
                  </div>

                  {/* Conversation thread */}
                  <div className="flex-1 space-y-4 overflow-y-auto bg-slate-50/50 p-5 max-h-[50vh]">
                    {/* Original ticket description */}
                    <div className="rounded-2xl border border-blue-100 bg-white p-4 shadow-xs">
                      <div className="flex items-center justify-between text-xs text-slate-500">
                        <span className="font-semibold text-slate-900">
                          {selectedTicket.customerName}
                        </span>
                        <span>{formatRelativeTime(selectedTicket.createdAt, locale)}</span>
                      </div>
                      <p className="mt-2 whitespace-pre-wrap text-sm text-slate-700">
                        {selectedTicket.description}
                      </p>
                      <AttachmentGallery
                        attachments={selectedTicket.attachments}
                        locale={locale}
                      />
                    </div>

                    {messages.map((msg) => {
                      if (msg.authorRole === 'system') {
                        return (
                          <div key={msg.id} className="flex justify-center">
                            <span className="rounded-full border border-slate-200 bg-white px-3 py-1 text-[11px] font-medium text-slate-500">
                              {msg.body} · {formatRelativeTime(msg.createdAt, locale)}
                            </span>
                          </div>
                        )
                      }
                      const isEng = msg.authorRole === 'engineer'
                      return (
                        <div
                          key={msg.id}
                          className={`rounded-2xl border p-4 shadow-xs ${
                            isEng
                              ? 'border-cyan-200 bg-cyan-50/40'
                              : 'border-slate-200 bg-white'
                          }`}
                        >
                          <div className="flex items-center justify-between text-xs">
                            <div className="flex items-center gap-2">
                              <span className="font-semibold text-slate-900">
                                {msg.authorName}
                              </span>
                              {isEng && (
                                <span className="rounded-full bg-slate-900 px-2 py-0.5 text-[10px] font-semibold text-white">
                                  Support Engineer
                                </span>
                              )}
                            </div>
                            <span className="text-slate-400">
                              {formatRelativeTime(msg.createdAt, locale)}
                            </span>
                          </div>
                          <p className="mt-2 whitespace-pre-wrap text-sm text-slate-700">
                            {msg.body}
                          </p>
                          <AttachmentGallery attachments={msg.attachments} locale={locale} />
                        </div>
                      )
                    })}
                    <div ref={threadEndRef} />
                  </div>

                  {/* Reply box */}
                  {selectedTicket.status === 'closed' ? (
                    <div className="border-t border-slate-100 bg-slate-50 p-4 text-center text-xs font-medium text-slate-500">
                      {my
                        ? 'ဤ Ticket ကို ပိတ်ပြီးဖြစ်ပါသည်။ ထပ်မံအကူအညီလိုအပ်ပါက Ticket အသစ်ဖွင့်ပါ။'
                        : 'This ticket is closed. Open a new ticket if you need further assistance.'}
                    </div>
                  ) : (
                    <form
                      onSubmit={handleSendReply}
                      className="border-t border-slate-100 bg-white p-4"
                    >
                      {replyError && (
                        <p className="mb-2 text-xs font-medium text-rose-600">{replyError}</p>
                      )}
                      {replyAttachments.length > 0 && (
                        <div className="mb-2 flex flex-wrap gap-2">
                          {replyAttachments.map((att) => (
                            <span
                              key={att.fileId}
                              className="inline-flex items-center gap-1.5 rounded-lg border border-blue-200 bg-blue-50 px-2.5 py-1 text-xs font-medium text-blue-800"
                            >
                              📷 {att.name}
                              <button
                                type="button"
                                onClick={() =>
                                  setReplyAttachments((prev) =>
                                    prev.filter((a) => a.fileId !== att.fileId)
                                  )
                                }
                                className="ml-1 text-blue-600 hover:text-rose-600"
                              >
                                ✕
                              </button>
                            </span>
                          ))}
                        </div>
                      )}
                      <textarea
                        rows={3}
                        placeholder={
                          my
                            ? 'ပြန်ကြားချက် ရေးပါ...'
                            : 'Write a reply to our support engineers...'
                        }
                        value={replyText}
                        onChange={(e) => setReplyText(e.target.value)}
                        className="w-full resize-none rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                      />
                      <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2">
                        <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100">
                          <span>📷</span>
                          <span>
                            {uploadingReply
                              ? my
                                ? 'တင်နေသည်...'
                                : 'Uploading...'
                              : my
                                ? 'ဓာတ်ပုံတွဲရန် (၃ ရက်သာသိမ်း)'
                                : 'Attach Photo (3-day auto-delete)'}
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
                          className="rounded-xl bg-blue-600 px-4 py-2 text-xs font-semibold text-white shadow-sm hover:bg-blue-700 disabled:opacity-50"
                        >
                          {sendingReply
                            ? my
                              ? 'ပို့နေသည်...'
                              : 'Sending...'
                            : my
                              ? 'ပို့ရန်'
                              : 'Send Reply'}
                        </button>
                      </div>
                    </form>
                  )}
                </>
              )}
            </div>
          </section>
        </div>
      </div>

      {/* New Ticket Modal */}
      {newModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-[90] flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-xs"
        >
          <div className="w-full max-w-lg rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h2 className="text-lg font-bold text-slate-900">
                {my ? 'Support Ticket အသစ်ဖွင့်ရန်' : 'Create Support Ticket'}
              </h2>
              <button
                type="button"
                onClick={() => setNewModalOpen(false)}
                className="rounded-lg p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
              >
                ✕
              </button>
            </div>

            {formError && (
              <div className="mt-3 rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs font-medium text-rose-700">
                {formError}
              </div>
            )}

            <form onSubmit={handleCreateTicket} className="mt-4 space-y-4">
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700">
                  {my ? 'ခေါင်းစဉ်' : 'Subject'} *
                </label>
                <input
                  type="text"
                  required
                  minLength={3}
                  maxLength={200}
                  placeholder={
                    my ? 'ဥပမာ - Login ဝင်မရဖြစ်နေပါသည်' : 'Brief summary of your issue'
                  }
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm text-slate-900 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                />
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-700">
                    {my ? 'အမျိုးအစား' : 'Category'}
                  </label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value as TicketCategory)}
                    className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-blue-500 focus:outline-none"
                  >
                    {VALID_CATEGORIES.map((cat) => (
                      <option key={cat} value={cat}>
                        {CATEGORY_LABELS[cat][locale]}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-700">
                    {my ? 'ဦးစားပေးအဆင့်' : 'Priority'}
                  </label>
                  <div className="grid grid-cols-3 gap-1.5">
                    {VALID_PRIORITIES.map((p) => (
                      <button
                        key={p}
                        type="button"
                        onClick={() => setPriority(p)}
                        className={`rounded-xl border px-2 py-2 text-xs font-semibold transition ${
                          priority === p
                            ? p === 'high'
                              ? 'border-rose-500 bg-rose-50 text-rose-700'
                              : p === 'mid'
                                ? 'border-amber-500 bg-amber-50 text-amber-800'
                                : 'border-slate-500 bg-slate-100 text-slate-800'
                            : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
                        }`}
                      >
                        {PRIORITY_LABELS[p][locale]}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700">
                  {my ? 'အသေးစိတ်အကြောင်းအရာ' : 'Description'} *
                </label>
                <textarea
                  rows={4}
                  required
                  minLength={5}
                  maxLength={5000}
                  placeholder={
                    my
                      ? 'ဖြစ်ပွားပုံအသေးစိတ်ကို ရေးသားပေးပါ...'
                      : 'Describe the issue, steps to reproduce, or what you need help with...'
                  }
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                />
              </div>

              <div>
                <div className="flex items-center justify-between">
                  <label className="text-xs font-semibold text-slate-700">
                    {my ? 'ဓာတ်ပုံများ (Optional)' : 'Screenshots / Photos (Optional)'}
                  </label>
                  <span className="text-[11px] text-amber-700">
                    ⏳ {my ? 'ဓာတ်ပုံများသည် ၃ ရက်အကြာတွင် အလိုအလျောက်ဖျက်မည်' : 'Auto-deleted after 3 days'}
                  </span>
                </div>
                <label className="mt-1.5 flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-dashed border-slate-300 bg-slate-50 px-4 py-3 text-xs font-semibold text-slate-600 hover:border-blue-400 hover:bg-blue-50/40">
                  <span>📷</span>
                  <span>
                    {uploadingNew
                      ? my
                        ? 'ဓာတ်ပုံတင်နေသည်...'
                        : 'Compressing & uploading...'
                      : my
                        ? 'ဓာတ်ပုံရွေးချယ်ရန် (အများဆုံး ၅ ပုံ)'
                        : 'Click to upload photos (max 5, auto-compressed)'}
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
                  <div className="mt-2 flex flex-wrap gap-2">
                    {newAttachments.map((att) => (
                      <span
                        key={att.fileId}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-xs text-slate-700"
                      >
                        ✓ {att.name}
                        <button
                          type="button"
                          onClick={() =>
                            setNewAttachments((prev) =>
                              prev.filter((a) => a.fileId !== att.fileId)
                            )
                          }
                          className="text-slate-400 hover:text-rose-600"
                        >
                          ✕
                        </button>
                      </span>
                    ))}
                  </div>
                )}
              </div>

              <div className="flex items-center justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setNewModalOpen(false)}
                  className="rounded-xl border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50"
                >
                  {my ? 'ပယ်ဖျက်ရန်' : 'Cancel'}
                </button>
                <button
                  type="submit"
                  disabled={creating || uploadingNew}
                  className="rounded-xl bg-blue-600 px-5 py-2 text-sm font-semibold text-white shadow-sm hover:bg-blue-700 disabled:opacity-50"
                >
                  {creating
                    ? my
                      ? 'ဖွင့်နေသည်...'
                      : 'Submitting...'
                    : my
                      ? 'Ticket တင်ရန်'
                      : 'Submit Ticket'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </main>
  )
}
