import { NextRequest, NextResponse } from 'next/server'
import { ID, Query } from 'node-appwrite'
import { createAdminClient } from '@/lib/appwrite'
import { getSessionUser, verifySameOrigin } from '@/lib/tickets/auth'
import {
  TABLES,
  TICKET_DB_ID,
  VALID_CATEGORIES,
  VALID_PRIORITIES,
  VALID_STATUSES,
} from '@/lib/tickets/constants'
import { bumpSyncState, getSyncState, mapTicketRow } from '@/lib/tickets/sync'
import { notifyOnNewTicket } from '@/lib/tickets/mailer'
import type {
  AttachmentMeta,
  TicketCategory,
  TicketPriority,
  TicketStats,
  TicketStatus,
} from '@/lib/tickets/types'

function generateTicketCode(): string {
  const num = Math.floor(100000 + Math.random() * 900000)
  return `WA-${num}`
}

export async function GET(request: NextRequest) {
  const user = await getSessionUser()
  if (!user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const { tablesDB } = createAdminClient()
  const { searchParams } = request.nextUrl
  const statusFilter = searchParams.get('status') as TicketStatus | null
  const priorityFilter = searchParams.get('priority') as TicketPriority | null
  const assigneeFilter = searchParams.get('assignee')
  const search = (searchParams.get('q') || '').trim().toLowerCase()

  const baseQueries = [Query.orderDesc('lastMessageAt'), Query.limit(100)]
  if (user.role === 'customer') {
    baseQueries.push(Query.equal('customerId', user.id))
  }

  const [res, sync] = await Promise.all([
    tablesDB.listRows({
      databaseId: TICKET_DB_ID,
      tableId: TABLES.tickets,
      queries: baseQueries,
    }),
    getSyncState(),
  ])

  const allTickets = res.rows.map((r) => mapTicketRow(r as unknown as Record<string, unknown>))

  const stats: TicketStats = {
    total: allTickets.length,
    open: 0,
    in_progress: 0,
    pending: 0,
    done: 0,
    closed: 0,
    highPriority: 0,
    unassigned: 0,
  }
  for (const t of allTickets) {
    stats[t.status]++
    if (t.priority === 'high' && t.status !== 'closed' && t.status !== 'done') {
      stats.highPriority++
    }
    if (!t.assigneeId && t.status !== 'closed' && t.status !== 'done') {
      stats.unassigned++
    }
  }

  const filtered = allTickets.filter((t) => {
    if (statusFilter && VALID_STATUSES.includes(statusFilter) && t.status !== statusFilter) {
      return false
    }
    if (priorityFilter && VALID_PRIORITIES.includes(priorityFilter) && t.priority !== priorityFilter) {
      return false
    }
    if (user.role === 'engineer') {
      if (assigneeFilter === 'unassigned') {
        if (t.assigneeId) return false
      } else if (assigneeFilter === 'mine') {
        if (t.assigneeId !== user.id) return false
      } else if (assigneeFilter && assigneeFilter !== 'all') {
        if (t.assigneeId !== assigneeFilter) return false
      }
    }
    if (search) {
      const hay = `${t.ticketCode} ${t.subject} ${t.customerName} ${t.customerOrg} ${t.customerEmail}`.toLowerCase()
      if (!hay.includes(search)) return false
    }
    return true
  })

  return NextResponse.json({
    tickets: filtered,
    stats,
    syncVersion: sync.version,
    photoRetentionDays: sync.photoRetentionDays,
  })
}

export async function POST(request: NextRequest) {
  if (!verifySameOrigin(request)) {
    return NextResponse.json({ error: 'Invalid request origin.' }, { status: 403 })
  }

  const user = await getSessionUser()
  if (!user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  let body: Record<string, unknown>
  try {
    body = await request.json()
  } catch {
    return NextResponse.json({ error: 'Invalid JSON payload.' }, { status: 400 })
  }

  const subject = typeof body.subject === 'string' ? body.subject.trim() : ''
  const description = typeof body.description === 'string' ? body.description.trim() : ''
  const priority = VALID_PRIORITIES.includes(body.priority as TicketPriority)
    ? (body.priority as TicketPriority)
    : 'mid'
  const category = VALID_CATEGORIES.includes(body.category as TicketCategory)
    ? (body.category as TicketCategory)
    : 'technical'

  if (subject.length < 3 || subject.length > 200) {
    return NextResponse.json(
      { error: 'Subject must be between 3 and 200 characters.' },
      { status: 400 }
    )
  }
  if (description.length < 5 || description.length > 5000) {
    return NextResponse.json(
      { error: 'Description must be between 5 and 5000 characters.' },
      { status: 400 }
    )
  }

  const rawAttachments = Array.isArray(body.attachments) ? body.attachments : []
  const attachments: AttachmentMeta[] = rawAttachments
    .slice(0, 5)
    .filter((a) => a && typeof a.fileId === 'string')
    .map((a) => ({
      fileId: String(a.fileId),
      name: String(a.name || 'photo').slice(0, 180),
      mimeType: a.mimeType ? String(a.mimeType) : undefined,
      sizeBytes: typeof a.sizeBytes === 'number' ? a.sizeBytes : undefined,
      expiresAt: String(a.expiresAt || ''),
    }))

  const { tablesDB } = createAdminClient()
  const nowIso = new Date().toISOString()
  const ticketId = ID.unique()
  const ticketCode = generateTicketCode()

  const created = await tablesDB.createRow({
    databaseId: TICKET_DB_ID,
    tableId: TABLES.tickets,
    rowId: ticketId,
    data: {
      ticketCode,
      subject,
      description,
      category,
      priority,
      status: 'open',
      customerId: user.id,
      customerName: user.name,
      customerEmail: user.email,
      customerOrg: user.org || '',
      assigneeId: '',
      assigneeName: '',
      attachmentIds: JSON.stringify(attachments),
      lastMessageAt: nowIso,
      lastMessageBy: user.role === 'engineer' ? 'engineer' : 'customer',
      messageCount: 0,
      closedAt: '',
    },
  })

  // Link uploaded attachment rows to this ticketId
  for (const att of attachments) {
    try {
      const attRows = await tablesDB.listRows({
        databaseId: TICKET_DB_ID,
        tableId: TABLES.attachments,
        queries: [Query.equal('fileId', att.fileId), Query.limit(1)],
      })
      if (attRows.rows[0]) {
        await tablesDB.updateRow({
          databaseId: TICKET_DB_ID,
          tableId: TABLES.attachments,
          rowId: attRows.rows[0].$id,
          data: { ticketId },
        })
      }
    } catch {
      // Non-critical link error
    }
  }

  const ticket = mapTicketRow(created as unknown as Record<string, unknown>)
  const syncVersion = await bumpSyncState(ticket.id, 'ticket.created', {
    ticketCode: ticket.ticketCode,
    subject: ticket.subject,
    priority: ticket.priority,
    customerName: ticket.customerName,
  })

  // Send smart email alerts:
  // - All verified staff (since new ticket is unassigned)
  // - Only the client who created this ticket
  notifyOnNewTicket({
    ticketCode: ticket.ticketCode,
    subject: ticket.subject,
    priority: ticket.priority,
    category: ticket.category,
    customerId: ticket.customerId,
    customerName: ticket.customerName,
    customerOrg: ticket.customerOrg,
    description: ticket.description,
  }).catch(() => {})

  return NextResponse.json({ ticket, syncVersion }, { status: 201 })
}
