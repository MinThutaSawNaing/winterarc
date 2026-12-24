import { NextRequest, NextResponse } from 'next/server'
import { ID, Query } from 'node-appwrite'
import { createAdminClient } from '@/lib/appwrite'
import { getSessionUser, verifySameOrigin } from '@/lib/tickets/auth'
import {
  PHOTO_BUCKET_ID,
  PRIORITY_LABELS,
  STATUS_LABELS,
  TABLES,
  TICKET_DB_ID,
  VALID_PRIORITIES,
  VALID_STATUSES,
} from '@/lib/tickets/constants'
import { bumpSyncState, getSyncState, mapMessageRow, mapTicketRow } from '@/lib/tickets/sync'
import {
  notifyOnTicketAssigned,
  notifyOnTicketStatusUpdate,
} from '@/lib/tickets/mailer'
import type { TicketPriority, TicketStatus } from '@/lib/tickets/types'

export async function GET(
  _request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const user = await getSessionUser()
  if (!user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const { id } = await context.params
  const { tablesDB } = createAdminClient()

  try {
    const row = await tablesDB.getRow({
      databaseId: TICKET_DB_ID,
      tableId: TABLES.tickets,
      rowId: id,
    })
    const ticket = mapTicketRow(row as unknown as Record<string, unknown>)

    if (user.role === 'customer' && ticket.customerId !== user.id) {
      return NextResponse.json({ error: 'Forbidden' }, { status: 403 })
    }

    const [msgRes, sync] = await Promise.all([
      tablesDB.listRows({
        databaseId: TICKET_DB_ID,
        tableId: TABLES.messages,
        queries: [
          Query.equal('ticketId', id),
          Query.orderAsc('createdAt'),
          Query.limit(200),
        ],
      }),
      getSyncState(),
    ])

    let messages = msgRes.rows.map((m) =>
      mapMessageRow(m as unknown as Record<string, unknown>)
    )
    // Never leak internal engineer notes to customers
    if (user.role === 'customer') {
      messages = messages.filter((m) => !m.isInternal)
    }

    return NextResponse.json({
      ticket,
      messages,
      syncVersion: sync.version,
    })
  } catch {
    return NextResponse.json({ error: 'Ticket not found.' }, { status: 404 })
  }
}

export async function PATCH(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  if (!verifySameOrigin(request)) {
    return NextResponse.json({ error: 'Invalid request origin.' }, { status: 403 })
  }

  const user = await getSessionUser()
  if (!user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }
  if (user.role !== 'engineer') {
    return NextResponse.json(
      { error: 'Only Support Engineers can update ticket status, priority, or assignment.' },
      { status: 403 }
    )
  }

  const { id } = await context.params
  let body: Record<string, unknown>
  try {
    body = await request.json()
  } catch {
    return NextResponse.json({ error: 'Invalid JSON payload.' }, { status: 400 })
  }

  const { tablesDB } = createAdminClient()
  let currentRow: Record<string, unknown>
  try {
    currentRow = (await tablesDB.getRow({
      databaseId: TICKET_DB_ID,
      tableId: TABLES.tickets,
      rowId: id,
    })) as unknown as Record<string, unknown>
  } catch {
    return NextResponse.json({ error: 'Ticket not found.' }, { status: 404 })
  }

  const current = mapTicketRow(currentRow)
  const updates: Record<string, unknown> = {}
  const changes: string[] = []
  const nowIso = new Date().toISOString()

  if (typeof body.status === 'string' && VALID_STATUSES.includes(body.status as TicketStatus)) {
    const nextStatus = body.status as TicketStatus
    if (nextStatus !== current.status) {
      updates.status = nextStatus
      updates.closedAt = nextStatus === 'closed' || nextStatus === 'done' ? nowIso : ''
      changes.push(
        `Status changed from ${STATUS_LABELS[current.status].en} to ${STATUS_LABELS[nextStatus].en}`
      )
    }
  }

  if (
    typeof body.priority === 'string' &&
    VALID_PRIORITIES.includes(body.priority as TicketPriority)
  ) {
    const nextPriority = body.priority as TicketPriority
    if (nextPriority !== current.priority) {
      updates.priority = nextPriority
      changes.push(
        `Priority changed from ${PRIORITY_LABELS[current.priority].en} to ${PRIORITY_LABELS[nextPriority].en}`
      )
    }
  }

  let assigneeChanged = false
  if (typeof body.assigneeId === 'string') {
    const nextAssigneeId = body.assigneeId.trim()
    const nextAssigneeName =
      typeof body.assigneeName === 'string' ? body.assigneeName.trim() : ''
    if (nextAssigneeId !== current.assigneeId) {
      if (!user.isAdmin && !user.isSupervisor) {
        return NextResponse.json(
          { error: 'Only Supervisors and Admins can assign tickets to engineers.' },
          { status: 403 }
        )
      }
      assigneeChanged = true
      updates.assigneeId = nextAssigneeId
      updates.assigneeName = nextAssigneeId ? nextAssigneeName || 'Support Engineer' : ''
      changes.push(
        nextAssigneeId
          ? `Assigned to ${updates.assigneeName}`
          : 'Ticket unassigned'
      )
    }
  }

  if (Object.keys(updates).length === 0) {
    return NextResponse.json({ ticket: current })
  }

  updates.lastMessageAt = nowIso
  updates.lastMessageBy = 'engineer'

  const updatedRow = await tablesDB.updateRow({
    databaseId: TICKET_DB_ID,
    tableId: TABLES.tickets,
    rowId: id,
    data: updates,
  })

  // Record a system timeline message so both parties see the update live
  if (changes.length > 0) {
    await tablesDB.createRow({
      databaseId: TICKET_DB_ID,
      tableId: TABLES.messages,
      rowId: ID.unique(),
      data: {
        ticketId: id,
        authorId: user.id,
        authorName: user.name,
        authorRole: 'system',
        body: `${user.name}: ${changes.join(' · ')}`,
        isInternal: false,
        attachmentIds: '[]',
        createdAt: nowIso,
      },
    })
  }

  const ticket = mapTicketRow(updatedRow as unknown as Record<string, unknown>)
  const syncVersion = await bumpSyncState(ticket.id, 'ticket.updated', {
    ticketCode: ticket.ticketCode,
    status: ticket.status,
    priority: ticket.priority,
    changes,
  })

  // 1. If newly assigned/reassigned to an engineer, alert ONLY that assigned engineer
  if (assigneeChanged && ticket.assigneeId) {
    notifyOnTicketAssigned({
      ticketCode: ticket.ticketCode,
      ticketSubject: ticket.subject,
      priority: ticket.priority,
      category: ticket.category,
      customerName: ticket.customerName,
      customerOrg: ticket.customerOrg,
      assigneeId: ticket.assigneeId,
      assignedById: user.id,
      assignedByName: user.name,
    }).catch(() => {})
  }

  // 2. Notify ONLY the client who created this ticket (+ assigned engineer on non-assignment updates)
  notifyOnTicketStatusUpdate({
    ticketCode: ticket.ticketCode,
    ticketSubject: ticket.subject,
    customerId: ticket.customerId,
    assigneeId: ticket.assigneeId,
    updatedById: user.id,
    updatedByName: user.name,
    changes,
    assigneeChanged,
  }).catch(() => {})

  return NextResponse.json({ ticket, syncVersion })
}

export async function DELETE(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  if (!verifySameOrigin(request)) {
    return NextResponse.json({ error: 'Invalid request origin.' }, { status: 403 })
  }

  const user = await getSessionUser()
  if (!user || !user.isAdmin) {
    return NextResponse.json(
      { error: 'Only Admin accounts can delete tickets.' },
      { status: 403 }
    )
  }

  const { id } = await context.params
  const { tablesDB, storage } = createAdminClient()

  try {
    await tablesDB.getRow({
      databaseId: TICKET_DB_ID,
      tableId: TABLES.tickets,
      rowId: id,
    })
  } catch {
    return NextResponse.json({ error: 'Ticket not found.' }, { status: 404 })
  }

  // 1. Delete all messages belonging to this ticket
  const msgRes = await tablesDB.listRows({
    databaseId: TICKET_DB_ID,
    tableId: TABLES.messages,
    queries: [Query.equal('ticketId', id), Query.limit(200)],
  })
  for (const m of msgRes.rows) {
    try {
      await tablesDB.deleteRow({
        databaseId: TICKET_DB_ID,
        tableId: TABLES.messages,
        rowId: m.$id,
      })
    } catch {
      // Continue deleting remaining messages
    }
  }

  // 2. Delete all attachments (files + metadata rows) belonging to this ticket
  const attRes = await tablesDB.listRows({
    databaseId: TICKET_DB_ID,
    tableId: TABLES.attachments,
    queries: [Query.equal('ticketId', id), Query.limit(100)],
  })
  for (const a of attRes.rows) {
    const fileId = String(a.fileId || '')
    if (fileId) {
      try {
        await storage.deleteFile(PHOTO_BUCKET_ID, fileId)
      } catch {
        // Ignore if file was already removed
      }
    }
    try {
      await tablesDB.deleteRow({
        databaseId: TICKET_DB_ID,
        tableId: TABLES.attachments,
        rowId: a.$id,
      })
    } catch {
      // Continue
    }
  }

  // 3. Delete the ticket row itself
  await tablesDB.deleteRow({
    databaseId: TICKET_DB_ID,
    tableId: TABLES.tickets,
    rowId: id,
  })

  const syncVersion = await bumpSyncState(id, 'ticket.deleted', {
    deletedBy: user.email,
  })

  return NextResponse.json({ ok: true, deletedId: id, syncVersion })
}
