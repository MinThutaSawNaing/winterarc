'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import { useRouter } from 'next/navigation'
import { localizedPath, type Locale } from '@/lib/i18n'
import {
  PRIORITY_LABELS,
  STATUS_LABELS,
  VALID_PRIORITIES,
  VALID_STATUSES,
} from '@/lib/tickets/constants'
import { compressTicketImage } from '@/lib/tickets/compress-image'
import { generateStrongPassword } from '@/lib/tickets/password'
import type {
  AttachmentMeta,
  TicketMessageRecord,
  TicketPriority,
  TicketRecord,
  TicketStats,
  TicketStatus,
  TicketUser,
  UserRole,
} from '@/lib/tickets/types'
import {
  AttachmentGallery,
  CategoryBadge,
  formatRelativeTime,
  PriorityBadge,
  StatusBadge,
} from './TicketBadges'

interface AccountItem {
  id: string
  name: string
  email: string
  role: UserRole
  isAdmin?: boolean
  org: string
  createdAt: string
}

const EMPTY_STATS: TicketStats = {
  total: 0,
  open: 0,
  in_progress: 0,
  pending: 0,
  done: 0,
  closed: 0,
  highPriority: 0,
  unassigned: 0,
}

export default function EngineerPortal({
  locale,
  user,
}: {
  locale: Locale
  user: TicketUser
}) {
  const my = locale === 'my'
  const router = useRouter()

  const [tickets, setTickets] = useState<TicketRecord[]>([])
  const [stats, setStats] = useState<TicketStats>(EMPTY_STATS)
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const [selectedTicket, setSelectedTicket] = useState<TicketRecord | null>(null)
  const [messages, setMessages] = useState<TicketMessageRecord[]>([])
  const [loadingList, setLoadingList] = useState(true)
  const [loadingDetail, setLoadingDetail] = useState(false)

  // Filters
  const [statusFilter, setStatusFilter] = useState<string>('all')
  const [priorityFilter, setPriorityFilter] = useState<string>('all')
  const [assigneeFilter, setAssigneeFilter] = useState<string>('all')
  const [searchQuery, setSearchQuery] = useState('')

  // Live sync
  const syncVersionRef = useRef<number>(0)
  const [liveStatus, setLiveStatus] = useState<'live' | 'syncing'>('live')

  // Reply / Internal Note
  const [replyText, setReplyText] = useState('')
  const [isInternal, setIsInternal] = useState(false)
  const [replyAttachments, setReplyAttachments] = useState<AttachmentMeta[]>([])
  const [uploadingReply, setUploadingReply] = useState(false)
  const [sendingReply, setSendingReply] = useState(false)
  const [updatingTicket, setUpdatingTicket] = useState(false)
  const [actionMsg, setActionMsg] = useState('')
  const threadEndRef = useRef<HTMLDivElement | null>(null)

  // Accounts Provisioning Modal
  const [accountsModalOpen, setAccountsModalOpen] = useState(false)
  const [accounts, setAccounts] = useState<AccountItem[]>([])
  const [loadingAccounts, setLoadingAccounts] = useState(false)
  const [newAccName, setNewAccName] = useState('')
  const [newAccEmail, setNewAccEmail] = useState('')
  const [newAccPassword, setNewAccPassword] = useState('')
  const [newAccOrg, setNewAccOrg] = useState('')
  const [newAccRole, setNewAccRole] = useState<UserRole>('customer')
  const [newAccIsAdmin, setNewAccIsAdmin] = useState(false)
  const [showNewAccPassword, setShowNewAccPassword] = useState(false)
  const [creatingAcc, setCreatingAcc] = useState(false)
  const [accError, setAccError] = useState('')
  const [accSuccess, setAccSuccess] = useState('')

  const engineers = accounts.filter((a) => a.role === 'engineer')

  const fetchAccounts = useCallback(async () => {
    setLoadingAccounts(true)
    try {
      const res = await fetch('/api/tickets/admin/users', { cache: 'no-store' })
      if (!res.ok) return
      const data = await res.json()
      setAccounts(data.accounts || [])
    } finally {
      setLoadingAccounts(false)
    }
  }, [])

  const fetchTickets = useCallback(
    async (silent = false) => {
      if (!silent) setLoadingList(true)
      try {
        const params = new URLSearchParams()
        if (statusFilter !== 'all') params.set('status', statusFilter)
        if (priorityFilter !== 'all') params.set('priority', priorityFilter)
        if (assigneeFilter !== 'all') params.set('assignee', assigneeFilter)
        if (searchQuery.trim()) params.set('q', searchQuery.trim())

        const res = await fetch(`/api/tickets?${params.toString()}`, {
          cache: 'no-store',
        })
        if (res.status === 401) {
          router.push(localizedPath(locale, '/support'))
          return
        }
        const data = await res.json()
        setTickets(data.tickets || [])
        if (data.stats) setStats(data.stats)
        if (typeof data.syncVersion === 'number') {
          syncVersionRef.current = data.syncVersion
        }
      } finally {
        if (!silent) setLoadingList(false)
      }
    },
    [statusFilter, priorityFilter, assigneeFilter, searchQuery, locale, router]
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
    fetchAccounts()
  }, [fetchAccounts])

  useEffect(() => {
    if (selectedId) {
      fetchTicketDetail(selectedId)
    } else {
      setSelectedTicket(null)
      setMessages([])
    }
  }, [selectedId, fetchTicketDetail])

  // Real-time live sync loop (checks /api/tickets/events every 3s, pauses when hidden)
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

  const patchTicket = async (payload: Record<string, unknown>) => {
    if (!selectedId || updatingTicket) return
    setUpdatingTicket(true)
    try {
      const res = await fetch(`/api/tickets/${selectedId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })
      if (res.ok) {
        await Promise.all([fetchTicketDetail(selectedId, true), fetchTickets(true)])
      }
    } finally {
      setUpdatingTicket(false)
    }
  }

  const handleReplyFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []).slice(0, 5 - replyAttachments.length)
    if (files.length === 0 || !selectedId) return
    setUploadingReply(true)
    try {
      for (const file of files) {
        const compressed = await compressTicketImage(file)
        const form = new FormData()
        form.append('file', compressed)
        form.append('ticketId', selectedId)
        const res = await fetch('/api/tickets/attachments', {
          method: 'POST',
          body: form,
        })
        const data = await res.json()
        if (res.ok && data.attachment) {
          setReplyAttachments((prev) => [...prev, data.attachment])
        }
      }
    } finally {
      setUploadingReply(false)
      e.target.value = ''
    }
  }

  const handleSendReply = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!selectedId || sendingReply) return
    if (!replyText.trim() && replyAttachments.length === 0) return
    setSendingReply(true)
    try {
      const res = await fetch(`/api/tickets/${selectedId}/messages`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          body: replyText,
          isInternal,
          attachments: replyAttachments,
        }),
      })
      if (res.ok) {
        setReplyText('')
        setReplyAttachments([])
        await Promise.all([fetchTicketDetail(selectedId, true), fetchTickets(true)])
        threadEndRef.current?.scrollIntoView({ behavior: 'smooth' })
      }
    } finally {
      setSendingReply(false)
    }
  }

  const handleRunCleanup = async () => {
    setActionMsg('Cleaning expired photos...')
    try {
      const res = await fetch('/api/tickets/cleanup', { method: 'POST' })
      const data = await res.json()
      if (res.ok) {
        setActionMsg(`Cleanup done: ${data.deleted || 0} expired photo(s) deleted.`)
        setTimeout(() => setActionMsg(''), 4000)
      }
    } catch {
      setActionMsg('Cleanup failed.')
    }
  }

  const handleCreateAccount = async (e: React.FormEvent) => {
    e.preventDefault()
    if (creatingAcc) return
    setAccError('')
    setAccSuccess('')
    setCreatingAcc(true)
    try {
      const res = await fetch('/api/tickets/admin/users', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: newAccName,
          email: newAccEmail,
          password: newAccPassword,
          org: newAccOrg,
          role: newAccRole,
          isAdmin: newAccRole === 'engineer' && newAccIsAdmin,
        }),
      })
      const data = await res.json()
      if (!res.ok) {
        setAccError(data.error || 'Could not create account.')
        setCreatingAcc(false)
        return
      }
      setAccSuccess(`Account created for ${data.account.email} (${data.account.role}).`)
      setNewAccName('')
      setNewAccEmail('')
      setNewAccPassword('')
      setNewAccOrg('')
      setNewAccIsAdmin(false)
      setShowNewAccPassword(false)
      await fetchAccounts()
    } catch {
      setAccError('Network error.')
    } finally {
      setCreatingAcc(false)
    }
  }

  const handleLogout = async () => {
    await fetch('/api/tickets/auth/logout', { method: 'POST' })
    router.push(localizedPath(locale, '/support'))
    router.refresh()
  }

  return (
    <main id="main-content" className="min-h-screen bg-slate-50 pt-20 pb-12">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
        {/* Top bar */}
        <div className="mb-5 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-800 bg-slate-900 p-4 text-white shadow-sm sm:p-5">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-cyan-500/20 px-2.5 py-0.5 text-xs font-semibold text-cyan-300">
                Support Engineers Console
              </span>
              {user.isAdmin && (
                <span className="rounded-full bg-amber-400/20 px-2.5 py-0.5 text-xs font-semibold text-amber-300">
                  Admin
                </span>
              )}
              <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/20 px-2.5 py-0.5 text-xs font-semibold text-emerald-300">
                <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
                {liveStatus === 'syncing' ? 'Syncing...' : 'Live Sync'}
              </span>
            </div>
            <h1 className="mt-1.5 font-[var(--font-display)] text-2xl font-bold">
              {user.name}
              <span className="ml-2 text-sm font-normal text-slate-400">
                ({user.email})
              </span>
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {actionMsg && (
              <span className="rounded-lg bg-slate-800 px-3 py-1.5 text-xs text-cyan-300">
                {actionMsg}
              </span>
            )}
            {user.isAdmin && (
              <button
                type="button"
                onClick={() => setAccountsModalOpen(true)}
                className="rounded-xl bg-cyan-500 px-3.5 py-2 text-xs font-bold text-slate-950 transition hover:bg-cyan-400"
              >
                + {my ? 'အကောင့်များ စီမံရန်' : 'Manage Accounts'}
              </button>
            )}
            <button
              type="button"
              onClick={handleRunCleanup}
              className="rounded-xl border border-slate-700 bg-slate-800 px-3 py-2 text-xs font-semibold text-slate-200 transition hover:bg-slate-700"
              title="Delete photos older than 3 days"
            >
              🗑️ {my ? '၃ ရက်ကျော်ပုံဖျက်' : 'Cleanup Photos'}
            </button>
            <button
              type="button"
              onClick={handleLogout}
              className="rounded-xl border border-slate-700 bg-transparent px-3 py-2 text-xs font-semibold text-slate-300 transition hover:bg-slate-800"
            >
              {my ? 'ထွက်ရန်' : 'Sign Out'}
            </button>
          </div>
        </div>

        {/* KPI Cards */}
        <div className="mb-5 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {[
            { label: 'Open', value: stats.open, color: 'text-blue-700', filter: 'open' },
            { label: 'In Progress', value: stats.in_progress, color: 'text-indigo-700', filter: 'in_progress' },
            { label: 'Pending', value: stats.pending, color: 'text-amber-700', filter: 'pending' },
            { label: 'Done', value: stats.done, color: 'text-emerald-700', filter: 'done' },
            { label: 'Closed', value: stats.closed, color: 'text-slate-600', filter: 'closed' },
            { label: 'High Priority', value: stats.highPriority, color: 'text-rose-600', filter: 'high' },
          ].map((card) => (
            <button
              key={card.label}
              type="button"
              onClick={() => {
                if (card.filter === 'high') {
                  setPriorityFilter((prev) => (prev === 'high' ? 'all' : 'high'))
                } else {
                  setStatusFilter((prev) => (prev === card.filter ? 'all' : card.filter))
                }
              }}
              className="rounded-xl border border-slate-200 bg-white p-3.5 text-left shadow-xs transition hover:border-blue-300"
            >
              <p className="text-xs font-medium text-slate-500">{card.label}</p>
              <p className={`mt-1 text-2xl font-bold ${card.color}`}>{card.value}</p>
            </button>
          ))}
        </div>

        {/* Filter Bar */}
        <div className="mb-5 flex flex-wrap items-center gap-2.5 rounded-2xl border border-slate-200 bg-white p-3.5 shadow-xs">
          <input
            type="search"
            placeholder={
              my
                ? 'Ticket code, ခေါင်းစဉ်, Customer ရှာရန်...'
                : 'Search ticket code, subject, customer, org...'
            }
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="min-w-[220px] flex-1 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:outline-none"
          />

          <select
            aria-label="Filter by status"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700"
          >
            <option value="all">All Statuses</option>
            {VALID_STATUSES.map((s) => (
              <option key={s} value={s}>
                {STATUS_LABELS[s][locale]}
              </option>
            ))}
          </select>

          <select
            aria-label="Filter by priority"
            value={priorityFilter}
            onChange={(e) => setPriorityFilter(e.target.value)}
            className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700"
          >
            <option value="all">All Priorities</option>
            {VALID_PRIORITIES.map((p) => (
              <option key={p} value={p}>
                {PRIORITY_LABELS[p][locale]}
              </option>
            ))}
          </select>

          <select
            aria-label="Filter by assignee"
            value={assigneeFilter}
            onChange={(e) => setAssigneeFilter(e.target.value)}
            className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700"
          >
            <option value="all">All Assignees</option>
            <option value="mine">Assigned to Me</option>
            <option value="unassigned">Unassigned ({stats.unassigned})</option>
          </select>

          {(statusFilter !== 'all' ||
            priorityFilter !== 'all' ||
            assigneeFilter !== 'all' ||
            searchQuery) && (
            <button
              type="button"
              onClick={() => {
                setStatusFilter('all')
                setPriorityFilter('all')
                setAssigneeFilter('all')
                setSearchQuery('')
              }}
              className="rounded-xl px-2.5 py-2 text-xs font-semibold text-blue-600 hover:bg-blue-50"
            >
              Reset
            </button>
          )}
        </div>

        {/* Split-pane Workbench */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Ticket Queue */}
          <section className="lg:col-span-4">
            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
              <div className="flex items-center justify-between border-b border-slate-100 px-4 py-3">
                <h2 className="text-sm font-bold text-slate-900">
                  Ticket Queue ({tickets.length})
                </h2>
              </div>

              {loadingList ? (
                <div className="p-8 text-center text-sm text-slate-500">Loading queue...</div>
              ) : tickets.length === 0 ? (
                <div className="p-8 text-center text-sm text-slate-500">
                  No tickets match your current filters.
                </div>
              ) : (
                <ul className="divide-y divide-slate-100 max-h-[70vh] overflow-y-auto">
                  {tickets.map((t) => {
                    const isSelected = t.id === selectedId
                    return (
                      <li key={t.id}>
                        <button
                          type="button"
                          onClick={() => setSelectedId(t.id)}
                          className={`w-full px-4 py-3.5 text-left transition ${
                            isSelected ? 'bg-blue-50/80' : 'hover:bg-slate-50'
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
                          <p className="mt-0.5 text-xs text-slate-500">
                            {t.customerName}
                            {t.customerOrg ? ` · ${t.customerOrg}` : ''}
                          </p>
                          <div className="mt-2 flex flex-wrap items-center gap-1.5">
                            <StatusBadge status={t.status} locale={locale} />
                            <PriorityBadge priority={t.priority} locale={locale} />
                            {t.assigneeName ? (
                              <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-medium text-slate-600">
                                {t.assigneeName}
                              </span>
                            ) : (
                              <span className="rounded-full bg-rose-50 px-2 py-0.5 text-[10px] font-semibold text-rose-600">
                                Unassigned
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

          {/* Engineer Ticket Detail */}
          <section className="lg:col-span-8">
            <div className="flex min-h-[70vh] flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
              {!selectedId ? (
                <div className="flex flex-1 flex-col items-center justify-center p-10 text-center text-slate-500">
                  <span className="text-3xl">🛠️</span>
                  <p className="mt-3 text-sm font-medium text-slate-700">
                    Select a ticket from the queue to triage, reply, or update status.
                  </p>
                </div>
              ) : loadingDetail || !selectedTicket ? (
                <div className="flex flex-1 items-center justify-center p-10 text-sm text-slate-500">
                  Loading ticket details...
                </div>
              ) : (
                <>
                  {/* Ticket Header + Controls */}
                  <div className="border-b border-slate-100 p-5">
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="font-mono text-xs font-bold text-blue-700">
                            {selectedTicket.ticketCode}
                          </span>
                          <CategoryBadge category={selectedTicket.category} locale={locale} />
                          <PriorityBadge priority={selectedTicket.priority} locale={locale} />
                          <StatusBadge status={selectedTicket.status} locale={locale} />
                        </div>
                        <h2 className="mt-2 text-lg font-bold text-slate-900">
                          {selectedTicket.subject}
                        </h2>
                        <p className="mt-1 text-xs text-slate-500">
                          From <strong className="text-slate-700">{selectedTicket.customerName}</strong>{' '}
                          ({selectedTicket.customerEmail})
                          {selectedTicket.customerOrg ? ` · ${selectedTicket.customerOrg}` : ''}
                        </p>
                      </div>

                      {/* Quick Action Buttons */}
                      <div className="flex flex-wrap items-center gap-1.5">
                        {selectedTicket.assigneeId !== user.id && (
                          <button
                            type="button"
                            disabled={updatingTicket}
                            onClick={() =>
                              patchTicket({ assigneeId: user.id, assigneeName: user.name })
                            }
                            className="rounded-lg border border-blue-200 bg-blue-50 px-2.5 py-1.5 text-xs font-semibold text-blue-700 hover:bg-blue-100"
                          >
                            Assign to Me
                          </button>
                        )}
                        {selectedTicket.status !== 'done' && (
                          <button
                            type="button"
                            disabled={updatingTicket}
                            onClick={() => patchTicket({ status: 'done' })}
                            className="rounded-lg bg-emerald-600 px-2.5 py-1.5 text-xs font-semibold text-white hover:bg-emerald-700"
                          >
                            ✓ Mark Done
                          </button>
                        )}
                        {selectedTicket.status !== 'closed' && (
                          <button
                            type="button"
                            disabled={updatingTicket}
                            onClick={() => patchTicket({ status: 'closed' })}
                            className="rounded-lg bg-slate-800 px-2.5 py-1.5 text-xs font-semibold text-white hover:bg-slate-900"
                          >
                            Close Ticket
                          </button>
                        )}
                      </div>
                    </div>

                    {/* Control Dropdowns */}
                    <div className="mt-4 grid grid-cols-1 gap-2.5 rounded-xl border border-slate-200 bg-slate-50 p-3 sm:grid-cols-3">
                      <div>
                        <label className="mb-1 block text-[11px] font-semibold uppercase tracking-wide text-slate-500">
                          Status
                        </label>
                        <select
                          disabled={updatingTicket}
                          value={selectedTicket.status}
                          onChange={(e) => patchTicket({ status: e.target.value })}
                          className="w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-800"
                        >
                          {VALID_STATUSES.map((s) => (
                            <option key={s} value={s}>
                              {STATUS_LABELS[s][locale]}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label className="mb-1 block text-[11px] font-semibold uppercase tracking-wide text-slate-500">
                          Priority
                        </label>
                        <select
                          disabled={updatingTicket}
                          value={selectedTicket.priority}
                          onChange={(e) => patchTicket({ priority: e.target.value })}
                          className="w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-800"
                        >
                          {VALID_PRIORITIES.map((p) => (
                            <option key={p} value={p}>
                              {PRIORITY_LABELS[p][locale]}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label className="mb-1 block text-[11px] font-semibold uppercase tracking-wide text-slate-500">
                          Assigned Engineer
                        </label>
                        <select
                          disabled={updatingTicket}
                          value={selectedTicket.assigneeId}
                          onChange={(e) => {
                            const id = e.target.value
                            const eng = engineers.find((x) => x.id === id)
                            patchTicket({
                              assigneeId: id,
                              assigneeName: eng ? eng.name : '',
                            })
                          }}
                          className="w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-800"
                        >
                          <option value="">Unassigned</option>
                          {engineers.map((eng) => (
                            <option key={eng.id} value={eng.id}>
                              {eng.name}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>
                  </div>

                  {/* Conversation Thread */}
                  <div className="flex-1 space-y-3.5 overflow-y-auto bg-slate-50/50 p-5 max-h-[46vh]">
                    {/* Original Description */}
                    <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs">
                      <div className="flex items-center justify-between text-xs text-slate-500">
                        <span className="font-semibold text-slate-900">
                          {selectedTicket.customerName}{' '}
                          <span className="font-normal text-slate-400">(Ticket opened)</span>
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
                            msg.isInternal
                              ? 'border-amber-300 bg-amber-50/70'
                              : isEng
                                ? 'border-cyan-200 bg-cyan-50/40'
                                : 'border-slate-200 bg-white'
                          }`}
                        >
                          <div className="flex items-center justify-between text-xs">
                            <div className="flex items-center gap-2">
                              <span className="font-semibold text-slate-900">
                                {msg.authorName}
                              </span>
                              {msg.isInternal ? (
                                <span className="rounded-full bg-amber-200 px-2 py-0.5 text-[10px] font-bold text-amber-900">
                                  🔒 Internal Note (Engineers Only)
                                </span>
                              ) : isEng ? (
                                <span className="rounded-full bg-slate-900 px-2 py-0.5 text-[10px] font-semibold text-white">
                                  Support Engineer
                                </span>
                              ) : (
                                <span className="rounded-full bg-blue-50 px-2 py-0.5 text-[10px] font-semibold text-blue-700">
                                  Customer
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

                  {/* Engineer Reply / Internal Note Form */}
                  <form
                    onSubmit={handleSendReply}
                    className={`border-t border-slate-200 p-4 ${
                      isInternal ? 'bg-amber-50/60' : 'bg-white'
                    }`}
                  >
                    <div className="mb-2 flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => setIsInternal(false)}
                        className={`rounded-lg px-3 py-1 text-xs font-semibold transition ${
                          !isInternal
                            ? 'bg-slate-900 text-white'
                            : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                        }`}
                      >
                        Public Reply
                      </button>
                      <button
                        type="button"
                        onClick={() => setIsInternal(true)}
                        className={`rounded-lg px-3 py-1 text-xs font-semibold transition ${
                          isInternal
                            ? 'bg-amber-500 text-slate-950'
                            : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                        }`}
                      >
                        🔒 Internal Note
                      </button>
                    </div>

                    {replyAttachments.length > 0 && (
                      <div className="mb-2 flex flex-wrap gap-2">
                        {replyAttachments.map((att) => (
                          <span
                            key={att.fileId}
                            className="inline-flex items-center gap-1.5 rounded-lg border border-blue-200 bg-blue-50 px-2.5 py-1 text-xs text-blue-800"
                          >
                            📷 {att.name}
                            <button
                              type="button"
                              onClick={() =>
                                setReplyAttachments((prev) =>
                                  prev.filter((a) => a.fileId !== att.fileId)
                                )
                              }
                              className="ml-1 hover:text-rose-600"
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
                        isInternal
                          ? 'Write an internal note visible only to Support Engineers...'
                          : 'Write a reply to the customer...'
                      }
                      value={replyText}
                      onChange={(e) => setReplyText(e.target.value)}
                      className="w-full resize-none rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                    />

                    <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2">
                      <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50">
                        <span>📷</span>
                        <span>
                          {uploadingReply ? 'Uploading...' : 'Attach Photo (3-day retention)'}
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
                        className={`rounded-xl px-4 py-2 text-xs font-semibold shadow-sm disabled:opacity-50 ${
                          isInternal
                            ? 'bg-amber-500 text-slate-950 hover:bg-amber-400'
                            : 'bg-blue-600 text-white hover:bg-blue-700'
                        }`}
                      >
                        {sendingReply
                          ? 'Sending...'
                          : isInternal
                            ? 'Save Internal Note'
                            : 'Send Reply'}
                      </button>
                    </div>
                  </form>
                </>
              )}
            </div>
          </section>
        </div>
      </div>

      {/* Account Provisioning Modal (since both Customer & Engineer accounts are created by your team) */}
      {accountsModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-[90] flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-xs"
        >
          <div className="w-full max-w-2xl rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div>
                <h2 className="text-lg font-bold text-slate-900">
                  Manage Portal Accounts
                </h2>
                <p className="text-xs text-slate-500">
                  Create Customer &amp; Partner or Support Engineer login accounts.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setAccountsModalOpen(false)}
                className="rounded-lg p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
              >
                ✕
              </button>
            </div>

            {accError && (
              <div className="mt-3 rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2 text-xs font-medium text-rose-700">
                {accError}
              </div>
            )}
            {accSuccess && (
              <div className="mt-3 rounded-xl border border-emerald-200 bg-emerald-50 px-3.5 py-2 text-xs font-medium text-emerald-700">
                {accSuccess}
              </div>
            )}

            <form
              onSubmit={handleCreateAccount}
              className="mt-4 grid grid-cols-1 gap-3 rounded-xl border border-slate-200 bg-slate-50 p-4 sm:grid-cols-2"
            >
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700">
                  Full Name *
                </label>
                <input
                  type="text"
                  required
                  value={newAccName}
                  onChange={(e) => setNewAccName(e.target.value)}
                  placeholder="Aung Kyaw"
                  className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700">
                  Email *
                </label>
                <input
                  type="email"
                  required
                  value={newAccEmail}
                  onChange={(e) => setNewAccEmail(e.target.value)}
                  placeholder="client@company.com"
                  className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs"
                />
              </div>
              <div>
                <div className="mb-1 flex items-center justify-between">
                  <label className="text-xs font-semibold text-slate-700">
                    Strong Password (min 12 chars) *
                  </label>
                  <button
                    type="button"
                    onClick={() => {
                      setNewAccPassword(generateStrongPassword(16))
                      setShowNewAccPassword(true)
                    }}
                    className="text-[11px] font-semibold text-blue-600 hover:underline"
                  >
                    Generate Strong
                  </button>
                </div>
                <div className="relative">
                  <input
                    type={showNewAccPassword ? 'text' : 'password'}
                    required
                    minLength={12}
                    maxLength={128}
                    autoComplete="new-password"
                    value={newAccPassword}
                    onChange={(e) => setNewAccPassword(e.target.value)}
                    placeholder="Min 12 chars (A-z, 0-9, !@#)"
                    className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 pr-14 text-xs font-mono"
                  />
                  <button
                    type="button"
                    onClick={() => setShowNewAccPassword((prev) => !prev)}
                    className="absolute right-2 top-1/2 -translate-y-1/2 text-[11px] font-semibold text-slate-500 hover:text-slate-800"
                  >
                    {showNewAccPassword ? 'Hide' : 'Show'}
                  </button>
                </div>
                <p className="mt-1 text-[10px] text-slate-500">
                  Hashed with Argon2 by Appwrite; never stored in plain text.
                </p>
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700">
                  Organization / Company
                </label>
                <input
                  type="text"
                  value={newAccOrg}
                  onChange={(e) => setNewAccOrg(e.target.value)}
                  placeholder="Partner Co., Ltd."
                  className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs"
                />
              </div>
              <div className="sm:col-span-2 flex flex-wrap items-center justify-between gap-3 pt-1">
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setNewAccRole('customer')
                      setNewAccIsAdmin(false)
                    }}
                    className={`rounded-lg border px-3 py-1.5 text-xs font-semibold ${
                      newAccRole === 'customer'
                        ? 'border-blue-600 bg-blue-50 text-blue-700'
                        : 'border-slate-200 bg-white text-slate-600'
                    }`}
                  >
                    Customers &amp; Partners
                  </button>
                  <button
                    type="button"
                    onClick={() => setNewAccRole('engineer')}
                    className={`rounded-lg border px-3 py-1.5 text-xs font-semibold ${
                      newAccRole === 'engineer'
                        ? 'border-slate-900 bg-slate-900 text-white'
                        : 'border-slate-200 bg-white text-slate-600'
                    }`}
                  >
                    Support Engineer
                  </button>
                  {newAccRole === 'engineer' && (
                    <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-amber-200 bg-amber-50 px-2.5 py-1.5 text-xs font-semibold text-amber-800">
                      <input
                        type="checkbox"
                        checked={newAccIsAdmin}
                        onChange={(e) => setNewAccIsAdmin(e.target.checked)}
                      />
                      Admin Access
                    </label>
                  )}
                </div>
                <button
                  type="submit"
                  disabled={creatingAcc}
                  className="rounded-xl bg-blue-600 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-700 disabled:opacity-50"
                >
                  {creatingAcc ? 'Creating...' : '+ Create Account'}
                </button>
              </div>
            </form>

            {/* Existing accounts table */}
            <div className="mt-5">
              <h3 className="mb-2 text-xs font-bold uppercase tracking-wide text-slate-500">
                Provisioned Accounts ({accounts.length})
              </h3>
              {loadingAccounts ? (
                <p className="text-xs text-slate-500">Loading accounts...</p>
              ) : (
                <div className="divide-y divide-slate-100 rounded-xl border border-slate-200">
                  {accounts.map((acc) => (
                    <div
                      key={acc.id}
                      className="flex flex-wrap items-center justify-between gap-2 px-3.5 py-2.5 text-xs"
                    >
                      <div>
                        <p className="font-semibold text-slate-900">
                          {acc.name}{' '}
                          {acc.org && (
                            <span className="font-normal text-slate-500">· {acc.org}</span>
                          )}
                        </p>
                        <p className="text-slate-500">{acc.email}</p>
                      </div>
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                          acc.isAdmin
                            ? 'bg-amber-100 text-amber-900'
                            : acc.role === 'engineer'
                              ? 'bg-slate-900 text-cyan-300'
                              : 'bg-blue-50 text-blue-700'
                        }`}
                      >
                        {acc.isAdmin
                          ? 'Admin Engineer'
                          : acc.role === 'engineer'
                            ? 'Support Engineer'
                            : 'Customer & Partner'}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </main>
  )
}
