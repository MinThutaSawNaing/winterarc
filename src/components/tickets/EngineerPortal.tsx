'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import { useRouter } from 'next/navigation'
import { localizedPath, type Locale } from '@/lib/i18n'
import {
  DEFAULT_PHOTO_RETENTION_DAYS,
  PRIORITY_LABELS,
  RETENTION_LABELS,
  STATUS_LABELS,
  VALID_PRIORITIES,
  VALID_RETENTION_DAYS,
  VALID_STATUSES,
  type PhotoRetentionDays,
} from '@/lib/tickets/constants'
import { compressTicketImage } from '@/lib/tickets/compress-image'
import { generateStrongPassword } from '@/lib/tickets/password'
import type {
  AttachmentMeta,
  TicketMessageRecord,
  TicketRecord,
  TicketStats,
  TicketUser,
  UserRole,
} from '@/lib/tickets/types'
import {
  AttachmentGallery,
  CategoryBadge,
  CloseIcon,
  formatRelativeTime,
  LockIcon,
  PaperclipIcon,
  PriorityBadge,
  SERIF_FONT_STYLE,
  StatusBadge,
} from './TicketBadges'
import ChangePasswordModal from './ChangePasswordModal'
import NotificationEmailModal from './NotificationEmailModal'
import WebsiteMediaModal from './WebsiteMediaModal'

interface AccountItem {
  id: string
  name: string
  email: string
  role: UserRole
  isSupervisor?: boolean
  isAdmin?: boolean
  org: string
  createdAt: string
}

type AccountTier = 'customer' | 'engineer' | 'supervisor' | 'admin'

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

  // Dynamic photo retention (3, 7, 14, 30 days)
  const [retentionDays, setRetentionDays] = useState<PhotoRetentionDays>(
    DEFAULT_PHOTO_RETENTION_DAYS
  )
  const [savingRetention, setSavingRetention] = useState(false)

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
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null)
  const [deletingTicket, setDeletingTicket] = useState(false)
  const [cleanupModalOpen, setCleanupModalOpen] = useState(false)
  const [cleanupChecked, setCleanupChecked] = useState(false)
  const [cleanupTyped, setCleanupTyped] = useState('')
  const [runningCleanup, setRunningCleanup] = useState(false)
  const [actionMsg, setActionMsg] = useState('')
  const threadEndRef = useRef<HTMLDivElement | null>(null)

  // Accounts Provisioning, Notification & Password Modals
  const [passwordModalOpen, setPasswordModalOpen] = useState(false)
  const [notifyModalOpen, setNotifyModalOpen] = useState(false)
  const [notifyEnabled, setNotifyEnabled] = useState(Boolean(user.notifyEnabled))
  const [notifyEmail, setNotifyEmail] = useState(user.notifyEmail || '')
  const [accountsModalOpen, setAccountsModalOpen] = useState(false)
  const [mediaModalOpen, setMediaModalOpen] = useState(false)
  const [resetUserId, setResetUserId] = useState<string | null>(null)
  const [resetPasswordVal, setResetPasswordVal] = useState('')
  const [showResetPassword, setShowResetPassword] = useState(false)
  const [resettingPassword, setResettingPassword] = useState(false)
  const [updatingRoleUserId, setUpdatingRoleUserId] = useState<string | null>(null)
  const [accounts, setAccounts] = useState<AccountItem[]>([])
  const [loadingAccounts, setLoadingAccounts] = useState(false)
  const [newAccName, setNewAccName] = useState('')
  const [newAccEmail, setNewAccEmail] = useState('')
  const [newAccPassword, setNewAccPassword] = useState('')
  const [newAccOrg, setNewAccOrg] = useState('')
  const [newAccTier, setNewAccTier] = useState<AccountTier>('customer')
  const [showNewAccPassword, setShowNewAccPassword] = useState(false)
  const [creatingAcc, setCreatingAcc] = useState(false)
  const [accError, setAccError] = useState('')
  const [accSuccess, setAccSuccess] = useState('')

  const canAssign = Boolean(user.isAdmin || user.isSupervisor)
  const canManageCleanup = Boolean(user.isAdmin || user.isSupervisor)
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
        if (data.photoRetentionDays) {
          setRetentionDays(data.photoRetentionDays)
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
      setConfirmDeleteId(null)
      fetchTicketDetail(selectedId)
    } else {
      setSelectedTicket(null)
      setMessages([])
    }
  }, [selectedId, fetchTicketDetail])

  // Real-time live sync loop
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
        // Ignore transient errors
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

  const handleRetentionChange = async (days: PhotoRetentionDays) => {
    setSavingRetention(true)
    setActionMsg('')
    try {
      const res = await fetch('/api/tickets/settings', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ photoRetentionDays: days }),
      })
      if (res.ok) {
        setRetentionDays(days)
        setActionMsg(`Photo retention set to ${RETENTION_LABELS[days].en}`)
        setTimeout(() => setActionMsg(''), 3500)
      }
    } finally {
      setSavingRetention(false)
    }
  }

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

  const handleDeleteTicket = async (ticketId: string) => {
    if (!user.isAdmin || deletingTicket) return
    setDeletingTicket(true)
    try {
      const res = await fetch(`/api/tickets/${ticketId}`, { method: 'DELETE' })
      if (res.ok) {
        setConfirmDeleteId(null)
        setSelectedId(null)
        setSelectedTicket(null)
        setMessages([])
        setActionMsg('Ticket deleted.')
        setTimeout(() => setActionMsg(''), 3000)
        await fetchTickets(true)
      }
    } finally {
      setDeletingTicket(false)
    }
  }

  const openCleanupModal = () => {
    setCleanupChecked(false)
    setCleanupTyped('')
    setCleanupModalOpen(true)
  }

  const handleRunCleanup = async () => {
    if (
      runningCleanup ||
      !cleanupChecked ||
      cleanupTyped.trim().toUpperCase() !== 'CLEANUP'
    ) {
      return
    }
    setRunningCleanup(true)
    setActionMsg('Cleaning expired photos...')
    try {
      const res = await fetch('/api/tickets/cleanup', { method: 'POST' })
      const data = await res.json()
      if (res.ok) {
        setCleanupModalOpen(false)
        setCleanupChecked(false)
        setCleanupTyped('')
        setActionMsg(`Removed ${data.deleted || 0} expired photo(s).`)
        setTimeout(() => setActionMsg(''), 3500)
      } else {
        setActionMsg(data.error || 'Cleanup failed.')
      }
    } catch {
      setActionMsg('Cleanup failed.')
    } finally {
      setRunningCleanup(false)
    }
  }

  const handleAdminResetPassword = async (targetUser: AccountItem) => {
    if (!user.isAdmin || resettingPassword) return
    setAccError('')
    setAccSuccess('')
    setResettingPassword(true)
    try {
      const res = await fetch(`/api/tickets/admin/users/${targetUser.id}/password`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ newPassword: resetPasswordVal }),
      })
      const data = await res.json()
      if (!res.ok) {
        setAccError(data.error || 'Could not reset password.')
        setResettingPassword(false)
        return
      }
      setAccSuccess(`Password reset for ${targetUser.email}. Previous sessions revoked.`)
      setResetUserId(null)
      setResetPasswordVal('')
      setShowResetPassword(false)
    } catch {
      setAccError('Network error while resetting password.')
    } finally {
      setResettingPassword(false)
    }
  }

  const handleAdminChangeRole = async (targetUser: AccountItem, tier: AccountTier) => {
    if (!user.isAdmin || updatingRoleUserId) return
    setAccError('')
    setAccSuccess('')
    setUpdatingRoleUserId(targetUser.id)
    try {
      const res = await fetch(`/api/tickets/admin/users/${targetUser.id}/role`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ tier }),
      })
      const data = await res.json()
      if (!res.ok) {
        setAccError(data.error || 'Could not update role.')
        return
      }
      const labelMap: Record<AccountTier, string> = {
        customer: 'Customer & Partner',
        engineer: 'Support Engineer',
        supervisor: 'Supervisor',
        admin: 'Admin',
      }
      setAccSuccess(`Role for ${targetUser.email} updated to ${labelMap[tier]}.`)
      await fetchAccounts()
    } catch {
      setAccError('Network error while updating role.')
    } finally {
      setUpdatingRoleUserId(null)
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
          role: newAccTier === 'customer' ? 'customer' : 'engineer',
          isSupervisor: newAccTier === 'supervisor',
          isAdmin: newAccTier === 'admin',
        }),
      })
      const data = await res.json()
      if (!res.ok) {
        setAccError(data.error || 'Could not create account.')
        setCreatingAcc(false)
        return
      }
      setAccSuccess(`Account provisioned for ${data.account.email}.`)
      setNewAccName('')
      setNewAccEmail('')
      setNewAccPassword('')
      setNewAccOrg('')
      setNewAccTier('customer')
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
    <main
      id="main-content"
      style={SERIF_FONT_STYLE}
      className="fixed inset-0 flex flex-col overflow-hidden bg-[#FFFFFF] pt-16 text-[#0B1220]"
    >
      {/* Top Bar: Midnight Navy Brand Chrome */}
      <div className="flex shrink-0 flex-wrap items-center justify-between gap-2 border-b border-[#1E293B] bg-[#0B1220] px-4 py-2 text-white sm:px-6">
        <div className="flex items-center gap-3">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#67E8F9]">
                Support &amp; Tickets
              </span>
              <span className="text-[#334155]">|</span>
              <span className="text-xs text-[#CBD5E1]">Support Engineers</span>
              {user.isAdmin ? (
                <span className="border border-[#38BDF8]/60 px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.08em] text-[#67E8F9]">
                  Admin
                </span>
              ) : user.isSupervisor ? (
                <span className="border border-[#67E8F9]/60 bg-[#132238] px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.08em] text-[#67E8F9]">
                  Supervisor
                </span>
              ) : null}
            </div>
            <h1 className="text-base font-bold leading-tight text-white">
              {user.name}
            </h1>
          </div>

          {/* Inline clickable counters (saves vertical space for zero-scroll layout) */}
          <div className="hidden items-center gap-1 border-l border-[#1E293B] pl-3 font-mono text-[11px] xl:flex">
            {[
              { label: 'Open', val: stats.open, key: 'open' },
              { label: 'Active', val: stats.in_progress, key: 'in_progress' },
              { label: 'Pending', val: stats.pending, key: 'pending' },
              { label: 'Done', val: stats.done, key: 'done' },
              { label: 'Closed', val: stats.closed, key: 'closed' },
              { label: 'High', val: stats.highPriority, key: 'high' },
            ].map((item) => {
              const isActive =
                item.key === 'high' ? priorityFilter === 'high' : statusFilter === item.key
              return (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => {
                    if (item.key === 'high') {
                      setPriorityFilter((p) => (p === 'high' ? 'all' : 'high'))
                    } else {
                      setStatusFilter((s) => (s === item.key ? 'all' : item.key))
                    }
                  }}
                  className={`border px-2 py-0.5 transition ${
                    isActive
                      ? 'border-[#67E8F9] bg-[#38BDF8] font-bold text-[#0B1220]'
                      : 'border-[#1E293B] bg-[#111C30] text-[#CBD5E1] hover:border-[#38BDF8]/60'
                  }`}
                >
                  {item.label} {item.val}
                </button>
              )
            })}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {actionMsg && (
            <span className="text-xs text-[#67E8F9]">{actionMsg}</span>
          )}

          {/* Dynamic Photo Retention Selector (3d / 7d / 14d / 1m) — Supervisor & Admin */}
          {canManageCleanup && (
            <>
              <div className="flex items-center gap-1.5 border border-[#1E293B] bg-[#111C30] px-2 py-1 text-xs">
                <label htmlFor="photo-retention-select" className="text-[11px] text-[#94A3B8]">
                  Photo Cleanup:
                </label>
                <select
                  id="photo-retention-select"
                  disabled={savingRetention}
                  value={retentionDays}
                  onChange={(e) =>
                    handleRetentionChange(Number(e.target.value) as PhotoRetentionDays)
                  }
                  className="bg-[#111C30] font-mono text-xs font-semibold text-[#67E8F9] focus:outline-none"
                >
                  {VALID_RETENTION_DAYS.map((d) => (
                    <option key={d} value={d}>
                      {RETENTION_LABELS[d][locale]}
                    </option>
                  ))}
                </select>
              </div>

              <button
                type="button"
                onClick={openCleanupModal}
                className="border border-[#1E293B] bg-[#111C30] px-2.5 py-1 text-xs text-[#E2E8F0] hover:border-[#38BDF8]/60"
              >
                Run Cleanup
              </button>
            </>
          )}

          {user.isAdmin && (
            <>
              <button
                type="button"
                onClick={() => setMediaModalOpen(true)}
                className="border border-[#38BDF8]/60 bg-[#132238] px-2.5 py-1 text-xs font-semibold text-[#67E8F9] hover:border-[#67E8F9]"
              >
                Website Media
              </button>
              <button
                type="button"
                onClick={() => setAccountsModalOpen(true)}
                className="bg-[#38BDF8] px-3 py-1 text-xs font-bold text-[#0B1220] hover:bg-[#67E8F9]"
              >
                Accounts
              </button>
            </>
          )}

          <span className="inline-flex items-center gap-1.5 px-1 text-xs text-[#CBD5E1]">
            <span className="h-2 w-2 rounded-full bg-[#67E8F9]" />
            {liveStatus === 'syncing' ? 'Syncing' : 'Live'}
          </span>

          <button
            type="button"
            onClick={() => setNotifyModalOpen(true)}
            className={`border px-2.5 py-1 text-xs font-semibold ${
              notifyEnabled
                ? 'border-[#38BDF8] bg-[#132238] text-[#67E8F9]'
                : 'border-[#334155] text-[#CBD5E1] hover:bg-[#132238]'
            }`}
          >
            {notifyEnabled ? 'Email Alerts: On' : 'Add Email Alerts'}
          </button>

          <button
            type="button"
            onClick={() => setPasswordModalOpen(true)}
            className="border border-[#334155] px-2.5 py-1 text-xs text-[#CBD5E1] hover:bg-[#132238]"
          >
            Password
          </button>

          <button
            type="button"
            onClick={handleLogout}
            className="border border-[#334155] px-2.5 py-1 text-xs text-[#CBD5E1] hover:bg-[#132238]"
          >
            Sign out
          </button>
        </div>
      </div>

      {/* Slim Filter Strip */}
      <div className="flex shrink-0 flex-wrap items-center gap-2 border-b border-[#D8DFE6] bg-[#F4F6F8] px-4 py-2 sm:px-6">
        <input
          type="search"
          placeholder="Search ticket code, subject, customer, or company..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="min-w-[200px] flex-1 border border-[#CBD5E1] bg-white px-3 py-1.5 text-xs text-[#111827] placeholder:text-[#94A3B8] focus:border-[#1D4ED8] focus:outline-none"
        />
        <select
          aria-label="Filter by status"
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="border border-[#CBD5E1] bg-white px-2.5 py-1.5 text-xs text-[#111827]"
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
          className="border border-[#CBD5E1] bg-white px-2.5 py-1.5 text-xs text-[#111827]"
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
          className="border border-[#CBD5E1] bg-white px-2.5 py-1.5 text-xs text-[#111827]"
        >
          <option value="all">All Assignees</option>
          <option value="mine">Assigned to Me</option>
          <option value="unassigned">Unassigned ({stats.unassigned})</option>
          {canAssign && engineers.length > 0 && (
            <optgroup label="By Engineer">
              {engineers.map((eng) => (
                <option key={eng.id} value={eng.id}>
                  {eng.name}
                  {eng.isAdmin ? ' (Admin)' : eng.isSupervisor ? ' (Supervisor)' : ''}
                </option>
              ))}
            </optgroup>
          )}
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
            className="px-2 py-1 text-xs font-semibold text-[#1D4ED8] underline underline-offset-2"
          >
            Reset
          </button>
        )}
      </div>

      {/* Viewport-Locked Split Workbench */}
      <div className="grid min-h-0 flex-1 grid-cols-1 lg:grid-cols-12">
        {/* Left: Queue */}
        <section
          className={`flex min-h-0 flex-col border-r border-[#D8DFE6] bg-white lg:col-span-4 ${
            selectedId ? 'hidden lg:flex' : 'flex'
          }`}
        >
          <div className="shrink-0 border-b border-[#D8DFE6] bg-[#F8FAFC] px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#52606D]">
            Ticket Queue ({tickets.length})
          </div>
          <div className="min-h-0 flex-1 overflow-y-auto">
            {loadingList ? (
              <div className="p-6 text-center text-sm text-[#52606D]">Loading queue...</div>
            ) : tickets.length === 0 ? (
              <div className="p-6 text-center text-sm text-[#52606D]">
                No tickets match these filters.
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
                        <p className="mt-0.5 line-clamp-1 text-sm font-bold text-[#111827]">
                          {t.subject}
                        </p>
                        <p className="text-xs text-[#52606D]">
                          {t.customerName}
                          {t.customerOrg ? ` · ${t.customerOrg}` : ''}
                        </p>
                        <div className="mt-1.5 flex flex-wrap items-center gap-1.5">
                          <StatusBadge status={t.status} locale={locale} />
                          <PriorityBadge priority={t.priority} locale={locale} />
                          <span className="text-[11px] text-[#52606D]">
                            {t.assigneeName ? `· ${t.assigneeName}` : '· Unassigned'}
                          </span>
                        </div>
                      </button>
                    </li>
                  )
                })}
              </ul>
            )}
          </div>
        </section>

        {/* Right: Ticket Detail & Triage */}
        <section
          className={`flex min-h-0 flex-col bg-white lg:col-span-8 ${
            selectedId ? 'flex' : 'hidden lg:flex'
          }`}
        >
          {!selectedId ? (
            <div className="flex flex-1 flex-col items-center justify-center p-8 text-center">
              <p className="text-base font-bold text-[#111827]">
                Select a ticket from the queue
              </p>
              <p className="mt-1 text-xs text-[#52606D]">
                Update status, change priority, assign engineers, or reply in real time.
              </p>
            </div>
          ) : loadingDetail || !selectedTicket ? (
            <div className="flex flex-1 items-center justify-center text-sm text-[#52606D]">
              Loading ticket details...
            </div>
          ) : (
            <>
              {/* Compact Triage Header */}
              <div className="shrink-0 border-b border-[#D8DFE6] bg-[#F8FAFC] px-5 py-3">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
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
                      <CategoryBadge category={selectedTicket.category} locale={locale} />
                      <span className="text-xs text-[#52606D]">
                        {selectedTicket.customerName} ({selectedTicket.customerEmail})
                      </span>
                    </div>
                    <h2 className="mt-1 text-lg font-bold text-[#111827]">
                      {selectedTicket.subject}
                    </h2>
                  </div>

                  {/* Inline Controls */}
                  <div className="flex flex-wrap items-center gap-1.5">
                    <select
                      aria-label="Ticket status"
                      disabled={updatingTicket}
                      value={selectedTicket.status}
                      onChange={(e) => patchTicket({ status: e.target.value })}
                      className="border border-[#CBD5E1] bg-white px-2 py-1 text-xs font-semibold text-[#111827]"
                    >
                      {VALID_STATUSES.map((s) => (
                        <option key={s} value={s}>
                          {STATUS_LABELS[s][locale]}
                        </option>
                      ))}
                    </select>

                    <select
                      aria-label="Ticket priority"
                      disabled={updatingTicket}
                      value={selectedTicket.priority}
                      onChange={(e) => patchTicket({ priority: e.target.value })}
                      className="border border-[#CBD5E1] bg-white px-2 py-1 text-xs font-semibold text-[#111827]"
                    >
                      {VALID_PRIORITIES.map((p) => (
                        <option key={p} value={p}>
                          {PRIORITY_LABELS[p][locale]}
                        </option>
                      ))}
                    </select>

                    {canAssign ? (
                      <select
                        aria-label="Assigned engineer"
                        disabled={updatingTicket}
                        value={selectedTicket.assigneeId}
                        onChange={(e) => {
                          const id = e.target.value
                          const eng = engineers.find((x) => x.id === id)
                          patchTicket({ assigneeId: id, assigneeName: eng ? eng.name : '' })
                        }}
                        className="border border-[#38BDF8] bg-[#F0F9FF] px-2 py-1 text-xs font-semibold text-[#0B1220]"
                      >
                        <option value="">Unassigned</option>
                        {engineers.map((eng) => (
                          <option key={eng.id} value={eng.id}>
                            {eng.name}
                            {eng.isAdmin ? ' (Admin)' : eng.isSupervisor ? ' (Supervisor)' : ''}
                          </option>
                        ))}
                      </select>
                    ) : (
                      <span className="border border-[#CBD5E1] bg-white px-2.5 py-1 text-xs text-[#52606D]">
                        {selectedTicket.assigneeName
                          ? `Assigned: ${selectedTicket.assigneeName}`
                          : 'Unassigned'}
                      </span>
                    )}

                    {selectedTicket.status !== 'done' && (
                      <button
                        type="button"
                        disabled={updatingTicket}
                        onClick={() => patchTicket({ status: 'done' })}
                        className="bg-[#065F46] px-2.5 py-1 text-xs font-semibold text-white hover:bg-[#047857]"
                      >
                        Mark Done
                      </button>
                    )}
                    {selectedTicket.status !== 'closed' && (
                      <button
                        type="button"
                        disabled={updatingTicket}
                        onClick={() => patchTicket({ status: 'closed' })}
                        className="bg-[#111827] px-2.5 py-1 text-xs font-semibold text-white hover:bg-[#374151]"
                      >
                        Close
                      </button>
                    )}
                    {user.isAdmin &&
                      (confirmDeleteId === selectedTicket.id ? (
                        <div className="flex items-center gap-1">
                          <button
                            type="button"
                            disabled={deletingTicket}
                            onClick={() => handleDeleteTicket(selectedTicket.id)}
                            className="bg-[#991B1B] px-2.5 py-1 text-xs font-semibold text-white hover:bg-[#7F1D1D]"
                          >
                            {deletingTicket ? 'Deleting...' : 'Confirm Delete'}
                          </button>
                          <button
                            type="button"
                            disabled={deletingTicket}
                            onClick={() => setConfirmDeleteId(null)}
                            className="border border-[#CBD5E1] bg-white px-2 py-1 text-xs text-[#52606D] hover:bg-[#F4F6F8]"
                          >
                            Cancel
                          </button>
                        </div>
                      ) : (
                        <button
                          type="button"
                          onClick={() => setConfirmDeleteId(selectedTicket.id)}
                          className="border border-[#DC2626]/50 bg-white px-2.5 py-1 text-xs font-semibold text-[#991B1B] hover:bg-[#FEF2F2]"
                        >
                          Delete
                        </button>
                      ))}
                  </div>
                </div>
              </div>

              {/* Scrollable Thread */}
              <div className="min-h-0 flex-1 space-y-3 overflow-y-auto bg-white px-5 py-4">
                <div className="border border-[#D5E3EE] border-l-[3px] border-l-[#38BDF8] bg-[#F4F9FC] p-3.5">
                  <div className="flex items-center justify-between text-xs text-[#52606D]">
                    <span className="font-bold text-[#111827]">
                      {selectedTicket.customerName}{' '}
                      <span className="font-normal text-[#52606D]">(Opened ticket)</span>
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
                        msg.isInternal
                          ? 'border-[#CA8A04]/40 border-l-[3px] border-l-[#CA8A04] bg-[#FEFCE8]'
                          : isEng
                            ? 'border-[#CBD5E1] border-l-[3px] border-l-[#111827] bg-[#F4F6F8]'
                            : 'border-[#E2E8F0] bg-white'
                      }`}
                    >
                      <div className="flex items-center justify-between text-xs">
                        <div className="flex items-center gap-2">
                          <span className="font-bold text-[#111827]">{msg.authorName}</span>
                          {msg.isInternal ? (
                            <span className="inline-flex items-center gap-1 border border-[#CA8A04]/50 bg-white px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.06em] text-[#854D0E]">
                              <LockIcon className="h-2.5 w-2.5" />
                              Internal Note
                            </span>
                          ) : isEng ? (
                            <span className="border border-[#0B1220] bg-[#0B1220] px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.06em] text-[#67E8F9]">
                              Support Engineer
                            </span>
                          ) : (
                            <span className="border border-[#38BDF8] bg-[#F0F9FF] px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.06em] text-[#0B1220]">
                              Customer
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

              {/* Docked Compact Reply / Internal Note Bar */}
              <form
                onSubmit={handleSendReply}
                className={`shrink-0 border-t border-[#D8DFE6] px-5 py-3 ${
                  isInternal ? 'bg-[#FEFCE8]' : 'bg-[#F8FAFC]'
                }`}
              >
                <div className="mb-2 flex items-center justify-between">
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => setIsInternal(false)}
                      className={`border px-2.5 py-0.5 text-xs font-semibold ${
                        !isInternal
                          ? 'border-[#111827] bg-[#111827] text-white'
                          : 'border-[#CBD5E1] bg-white text-[#52606D]'
                      }`}
                    >
                      Public Reply
                    </button>
                    <button
                      type="button"
                      onClick={() => setIsInternal(true)}
                      className={`inline-flex items-center gap-1 border px-2.5 py-0.5 text-xs font-semibold ${
                        isInternal
                          ? 'border-[#CA8A04] bg-[#CA8A04] text-white'
                          : 'border-[#CBD5E1] bg-white text-[#52606D]'
                      }`}
                    >
                      <LockIcon className="h-3 w-3" />
                      Internal Note
                    </button>
                  </div>
                  <span className="text-[11px] italic text-[#52606D]">
                    Photos auto-delete after {RETENTION_LABELS[retentionDays]?.[locale]}
                  </span>
                </div>

                {replyAttachments.length > 0 && (
                  <div className="mb-2 flex flex-wrap gap-1.5">
                    {replyAttachments.map((att) => (
                      <span
                        key={att.fileId}
                        className="inline-flex items-center gap-1.5 border border-[#CBD5E1] bg-white px-2 py-0.5 text-xs"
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
                      isInternal
                        ? 'Write an internal note visible only to Support Engineers...'
                        : 'Write a reply to the customer...'
                    }
                    value={replyText}
                    onChange={(e) => setReplyText(e.target.value)}
                    className="min-h-[56px] flex-1 resize-none border border-[#CBD5E1] bg-white px-3 py-2 text-sm text-[#111827] placeholder:text-[#94A3B8] focus:border-[#1D4ED8] focus:outline-none"
                  />
                  <div className="flex flex-col gap-1.5">
                    <label className="inline-flex cursor-pointer items-center justify-center gap-1 border border-[#CBD5E1] bg-white px-3 py-1.5 text-xs font-semibold text-[#111827] hover:bg-[#F4F6F8]">
                      <PaperclipIcon className="h-3.5 w-3.5" />
                      <span>{uploadingReply ? 'Uploading' : 'Photo'}</span>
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
                      className={`px-4 py-1.5 text-xs font-semibold text-white disabled:opacity-50 ${
                        isInternal
                          ? 'bg-[#A16207] hover:bg-[#854D0E]'
                          : 'bg-[#0B1220] hover:bg-[#132238]'
                      }`}
                    >
                      {sendingReply ? 'Sending' : isInternal ? 'Save Note' : 'Send'}
                    </button>
                  </div>
                </div>
              </form>
            </>
          )}
        </section>
      </div>

      {/* Admin Account Provisioning Modal */}
      {accountsModalOpen && user.isAdmin && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-[90] flex items-center justify-center bg-[#111827]/60 p-4"
        >
          <div className="flex max-h-[88dvh] w-full max-w-2xl flex-col border border-[#D8DFE6] bg-white p-6 shadow-xl">
            <div className="flex shrink-0 items-center justify-between border-b border-[#D8DFE6] pb-3">
              <div>
                <h2 className="text-xl font-bold text-[#111827]">Provision Portal Accounts</h2>
                <p className="text-xs text-[#52606D]">
                  All passwords require 12+ characters (mixed case, number, symbol) and are hashed with Argon2.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setAccountsModalOpen(false)}
                aria-label="Close modal"
                className="p-1 text-[#52606D] hover:text-[#111827]"
              >
                <CloseIcon />
              </button>
            </div>

            {accError && (
              <div className="mt-3 shrink-0 border border-[#DC2626]/40 bg-[#FEF2F2] px-3 py-2 text-xs text-[#991B1B]">
                {accError}
              </div>
            )}
            {accSuccess && (
              <div className="mt-3 shrink-0 border border-[#059669]/40 bg-[#ECFDF5] px-3 py-2 text-xs text-[#065F46]">
                {accSuccess}
              </div>
            )}

            <form
              onSubmit={handleCreateAccount}
              className="mt-4 grid shrink-0 grid-cols-1 gap-3 border border-[#D8DFE6] bg-[#F8FAFC] p-4 sm:grid-cols-2"
            >
              <div>
                <label className="mb-1 block text-xs font-semibold text-[#52606D]">
                  Full Name *
                </label>
                <input
                  type="text"
                  required
                  value={newAccName}
                  onChange={(e) => setNewAccName(e.target.value)}
                  placeholder="Aung Kyaw"
                  className="w-full border border-[#CBD5E1] bg-white px-3 py-1.5 text-xs"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-[#52606D]">
                  Email *
                </label>
                <input
                  type="email"
                  required
                  value={newAccEmail}
                  onChange={(e) => setNewAccEmail(e.target.value)}
                  placeholder="partner@company.com"
                  className="w-full border border-[#CBD5E1] bg-white px-3 py-1.5 text-xs"
                />
              </div>
              <div>
                <div className="mb-1 flex items-center justify-between">
                  <label className="text-xs font-semibold text-[#52606D]">
                    Strong Password *
                  </label>
                  <button
                    type="button"
                    onClick={() => {
                      setNewAccPassword(generateStrongPassword(16))
                      setShowNewAccPassword(true)
                    }}
                    className="text-[11px] font-semibold text-[#1D4ED8] underline underline-offset-2"
                  >
                    Generate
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
                    className="w-full border border-[#CBD5E1] bg-white px-3 py-1.5 pr-12 font-mono text-xs"
                  />
                  <button
                    type="button"
                    onClick={() => setShowNewAccPassword((p) => !p)}
                    className="absolute right-2 top-1/2 -translate-y-1/2 text-[11px] text-[#52606D]"
                  >
                    {showNewAccPassword ? 'Hide' : 'Show'}
                  </button>
                </div>
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-[#52606D]">
                  Organization
                </label>
                <input
                  type="text"
                  value={newAccOrg}
                  onChange={(e) => setNewAccOrg(e.target.value)}
                  placeholder="Partner Co., Ltd."
                  className="w-full border border-[#CBD5E1] bg-white px-3 py-1.5 text-xs"
                />
              </div>
              <div className="flex flex-wrap items-center justify-between gap-2 sm:col-span-2">
                <div className="flex flex-wrap items-center gap-1.5">
                  {(
                    [
                      { key: 'customer', label: 'Customer & Partner' },
                      { key: 'engineer', label: 'Support Engineer' },
                      { key: 'supervisor', label: 'Supervisor' },
                      { key: 'admin', label: 'Admin' },
                    ] as const
                  ).map((opt) => (
                    <button
                      key={opt.key}
                      type="button"
                      onClick={() => setNewAccTier(opt.key)}
                      className={`border px-2.5 py-1 text-xs font-semibold ${
                        newAccTier === opt.key
                          ? opt.key === 'customer'
                            ? 'border-[#38BDF8] bg-[#F0F9FF] text-[#0B1220]'
                            : opt.key === 'supervisor'
                              ? 'border-[#0284C7] bg-[#0284C7] text-white'
                              : opt.key === 'admin'
                                ? 'border-[#CA8A04] bg-[#FEFCE8] text-[#854D0E]'
                                : 'border-[#0B1220] bg-[#0B1220] text-[#67E8F9]'
                          : 'border-[#CBD5E1] bg-white text-[#52606D]'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
                <button
                  type="submit"
                  disabled={creatingAcc}
                  className="bg-[#0B1220] px-4 py-1.5 text-xs font-semibold text-[#67E8F9] hover:bg-[#132238] disabled:opacity-50"
                >
                  {creatingAcc ? 'Creating...' : 'Create Account'}
                </button>
              </div>
            </form>

            <div className="mt-4 min-h-0 flex-1 overflow-y-auto">
              <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#52606D]">
                Provisioned Accounts ({accounts.length})
              </p>
              {loadingAccounts ? (
                <p className="text-xs text-[#52606D]">Loading accounts...</p>
              ) : (
                <div className="divide-y divide-[#E2E8F0] border border-[#D8DFE6]">
                  {accounts.map((acc) => (
                    <div key={acc.id} className="px-3.5 py-2.5 text-xs">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div>
                          <p className="font-bold text-[#111827]">
                            {acc.name}{' '}
                            {acc.org && (
                              <span className="font-normal text-[#52606D]">— {acc.org}</span>
                            )}
                          </p>
                          <p className="font-mono text-[11px] text-[#52606D]">{acc.email}</p>
                        </div>
                        <div className="flex items-center gap-2">
                          <select
                            aria-label={`Role for ${acc.name}`}
                            disabled={acc.id === user.id || updatingRoleUserId === acc.id}
                            title={
                              acc.id === user.id
                                ? 'You cannot change your own Admin role'
                                : 'Switch account role'
                            }
                            value={
                              acc.isAdmin
                                ? 'admin'
                                : acc.isSupervisor
                                  ? 'supervisor'
                                  : acc.role === 'engineer'
                                    ? 'engineer'
                                    : 'customer'
                            }
                            onChange={(e) =>
                              handleAdminChangeRole(acc, e.target.value as AccountTier)
                            }
                            className={`border px-2 py-0.5 text-[11px] font-semibold focus:outline-none disabled:opacity-65 ${
                              acc.isAdmin
                                ? 'border-[#CA8A04]/50 bg-[#FEFCE8] text-[#854D0E]'
                                : acc.isSupervisor
                                  ? 'border-[#0284C7] bg-[#E0F2FE] text-[#0369A1]'
                                  : acc.role === 'engineer'
                                    ? 'border-[#0B1220] bg-[#0B1220] text-[#67E8F9]'
                                    : 'border-[#38BDF8] bg-[#F0F9FF] text-[#0B1220]'
                            }`}
                          >
                            <option value="customer" className="bg-white text-[#0B1220]">
                              Customer &amp; Partner
                            </option>
                            <option value="engineer" className="bg-white text-[#0B1220]">
                              Support Engineer
                            </option>
                            <option value="supervisor" className="bg-white text-[#0B1220]">
                              Supervisor
                            </option>
                            <option value="admin" className="bg-white text-[#0B1220]">
                              Admin
                            </option>
                          </select>
                          <button
                            type="button"
                            onClick={() => {
                              if (resetUserId === acc.id) {
                                setResetUserId(null)
                                setResetPasswordVal('')
                              } else {
                                setResetUserId(acc.id)
                                setResetPasswordVal('')
                                setShowResetPassword(false)
                                setAccError('')
                                setAccSuccess('')
                              }
                            }}
                            className="border border-[#CBD5E1] bg-white px-2 py-0.5 text-[11px] font-semibold text-[#0B1220] hover:border-[#38BDF8]"
                          >
                            {resetUserId === acc.id ? 'Cancel' : 'Reset Password'}
                          </button>
                        </div>
                      </div>

                      {resetUserId === acc.id && (
                        <div className="mt-2.5 flex flex-wrap items-center gap-2 border-t border-[#E2E8F0] pt-2.5">
                          <div className="relative min-w-[200px] flex-1">
                            <input
                              type={showResetPassword ? 'text' : 'password'}
                              minLength={12}
                              maxLength={128}
                              autoComplete="new-password"
                              placeholder="New strong password (12+ chars)"
                              value={resetPasswordVal}
                              onChange={(e) => setResetPasswordVal(e.target.value)}
                              className="w-full border border-[#CBD5E1] bg-white px-2.5 py-1.5 pr-12 font-mono text-xs"
                            />
                            <button
                              type="button"
                              onClick={() => setShowResetPassword((p) => !p)}
                              className="absolute right-2 top-1/2 -translate-y-1/2 text-[11px] text-[#52606D]"
                            >
                              {showResetPassword ? 'Hide' : 'Show'}
                            </button>
                          </div>
                          <button
                            type="button"
                            onClick={() => {
                              setResetPasswordVal(generateStrongPassword(16))
                              setShowResetPassword(true)
                            }}
                            className="border border-[#CBD5E1] bg-[#F4F9FC] px-2.5 py-1.5 text-[11px] font-semibold text-[#0284C7]"
                          >
                            Generate
                          </button>
                          <button
                            type="button"
                            disabled={resettingPassword || resetPasswordVal.length < 12}
                            onClick={() => handleAdminResetPassword(acc)}
                            className="bg-[#0B1220] px-3 py-1.5 text-[11px] font-semibold text-[#67E8F9] hover:bg-[#132238] disabled:opacity-50"
                          >
                            {resettingPassword ? 'Saving...' : 'Save Password'}
                          </button>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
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
      {user.isAdmin && (
        <WebsiteMediaModal
          open={mediaModalOpen}
          onClose={() => setMediaModalOpen(false)}
        />
      )}

      {/* Double-Verification Modal for Photo Cleanup */}
      {cleanupModalOpen && canManageCleanup && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-[95] flex items-center justify-center bg-[#0B1220]/70 p-4"
        >
          <div className="w-full max-w-md border border-[#DC2626]/40 bg-white p-6 shadow-2xl">
            <div className="flex items-start justify-between border-b border-[#E2E8F0] pb-3">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#991B1B]">
                  Double Verification Required
                </p>
                <h2 className="mt-0.5 text-lg font-bold text-[#0B1220]">
                  Confirm Expired Photo Cleanup
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setCleanupModalOpen(false)}
                aria-label="Close modal"
                className="p-1 text-[#52606D] hover:text-[#0B1220]"
              >
                <CloseIcon />
              </button>
            </div>

            <div className="mt-4 space-y-3 text-xs leading-relaxed text-[#1E293B]">
              <p className="border-l-[3px] border-[#DC2626] bg-[#FEF2F2] px-3 py-2 text-[#991B1B]">
                This action permanently deletes all expired ticket photo attachments older than{' '}
                <strong>{RETENTION_LABELS[retentionDays]?.[locale]}</strong>. Deleted files cannot be recovered.
              </p>
              <p className="text-[11px] text-[#52606D]">
                Website Media (Customer Photos, Logos, and Event Banner PNGs) will not be affected.
              </p>

              <label className="flex cursor-pointer items-start gap-2 border border-[#CBD5E1] bg-[#F8FAFC] p-2.5 text-xs font-semibold text-[#0B1220]">
                <input
                  type="checkbox"
                  checked={cleanupChecked}
                  onChange={(e) => setCleanupChecked(e.target.checked)}
                  className="mt-0.5"
                />
                <span>
                  Step 1: I confirm I want to permanently purge expired ticket photos.
                </span>
              </label>

              <div>
                <label className="mb-1 block text-xs font-semibold text-[#52606D]">
                  Step 2: Type <span className="font-mono font-bold text-[#991B1B]">CLEANUP</span> to confirm *
                </label>
                <input
                  type="text"
                  autoComplete="off"
                  value={cleanupTyped}
                  onChange={(e) => setCleanupTyped(e.target.value)}
                  placeholder="Type CLEANUP"
                  className="w-full border border-[#CBD5E1] bg-white px-3 py-1.5 font-mono text-xs text-[#0B1220] focus:border-[#DC2626] focus:outline-none"
                />
              </div>
            </div>

            <div className="mt-5 flex items-center justify-end gap-2 border-t border-[#E2E8F0] pt-4">
              <button
                type="button"
                disabled={runningCleanup}
                onClick={() => setCleanupModalOpen(false)}
                className="border border-[#CBD5E1] bg-white px-3.5 py-1.5 text-xs text-[#52606D] hover:bg-[#F8FAFC]"
              >
                Cancel
              </button>
              <button
                type="button"
                disabled={
                  runningCleanup ||
                  !cleanupChecked ||
                  cleanupTyped.trim().toUpperCase() !== 'CLEANUP'
                }
                onClick={handleRunCleanup}
                className="bg-[#991B1B] px-4 py-1.5 text-xs font-semibold text-white hover:bg-[#7F1D1D] disabled:opacity-40"
              >
                {runningCleanup ? 'Running Cleanup...' : 'Confirm & Run Cleanup'}
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  )
}
