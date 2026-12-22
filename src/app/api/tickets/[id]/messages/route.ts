import { NextRequest, NextResponse } from 'next/server'
import { ID, Query } from 'node-appwrite'
import { createAdminClient } from '@/lib/appwrite'
import { getSessionUser, verifySameOrigin } from '@/lib/tickets/auth'
import { TABLES, TICKET_DB_ID } from '@/lib/tickets/constants'
import { bumpSyncState, mapMessageRow, mapTicketRow } from '@/lib/tickets/sync'
import { notifyOnTicketReply } from '@/lib/tickets/mailer'
import type { AttachmentMeta } from '@/lib/tickets/types'

export async function POST(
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

  const { id } = await context.params
  let body: Record<string, unknown>
  try {
    body = await request.json()
  } catch {
    return NextResponse.json({ error: 'Invalid JSON payload.' }, { status: 400 })
  }

  const text = typeof body.body === 'string' ? body.body.trim() : ''
  const isInternal = user.role === 'engineer' && Boolean(body.isInternal)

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

  if (!text && attachments.length === 0) {
    return NextResponse.json(
      { error: 'Please enter a message or attach a photo.' },
      { status: 400 }
    )
  }
  if (text.length > 5000) {
    return NextResponse.json({ error: 'Message is too long (max 5000 chars).' }, { status: 400 })
  }

  const { tablesDB } = createAdminClient()
  let ticketRow: Record<string, unknown>
  try {
    ticketRow = (await tablesDB.getRow({
      databaseId: TICKET_DB_ID,
      tableId: TABLES.tickets,
      rowId: id,
    })) as unknown as Record<string, unknown>
  } catch {
    return NextResponse.json({ error: 'Ticket not found.' }, { status: 404 })
  }

  const ticket = mapTicketRow(ticketRow)
  if (user.role === 'customer' && ticket.customerId !== user.id) {
    return NextResponse.json({ error: 'Forbidden' }, { status: 403 })
  }
  if (user.role === 'customer' && ticket.status === 'closed') {
    return NextResponse.json(
      { error: 'This ticket is closed. Please open a new ticket if you need further help.' },
      { status: 400 }
    )
  }

  const nowIso = new Date().toISOString()
  const createdMsg = await tablesDB.createRow({
    databaseId: TICKET_DB_ID,
    tableId: TABLES.messages,
    rowId: ID.unique(),
    data: {
      ticketId: id,
      authorId: user.id,
      authorName: user.name,
      authorRole: user.role,
      body: text || '(Photo attached)',
      isInternal,
      attachmentIds: JSON.stringify(attachments),
      createdAt: nowIso,
    },
  })

  // Link attachment rows to this ticketId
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
          data: { ticketId: id },
        })
      }
    } catch {
      // Non-critical
    }
  }

  // Update ticket metadata (if customer replies to a 'pending' ticket, move it back to 'open')
  const ticketUpdates: Record<string, unknown> = {
    lastMessageAt: nowIso,
    lastMessageBy: user.role,
    messageCount: ticket.messageCount + 1,
  }
  if (user.role === 'customer' && ticket.status === 'pending') {
    ticketUpdates.status = 'open'
  }
  if (user.role === 'engineer' && !isInternal && ticket.status === 'open') {
    ticketUpdates.status = 'in_progress'
    if (!ticket.assigneeId) {
      ticketUpdates.assigneeId = user.id
      ticketUpdates.assigneeName = user.name
    }
  }

  await tablesDB.updateRow({
    databaseId: TICKET_DB_ID,
    tableId: TABLES.tickets,
    rowId: id,
    data: ticketUpdates,
  })

  const message = mapMessageRow(createdMsg as unknown as Record<string, unknown>)
  const syncVersion = await bumpSyncState(id, isInternal ? 'ticket.note' : 'ticket.reply', {
    ticketCode: ticket.ticketCode,
    authorName: user.name,
    authorRole: user.role,
    isInternal,
  })

  // Send email alert on public replies (never on internal notes)
  notifyOnTicketReply({
    ticketCode: ticket.ticketCode,
    ticketSubject: ticket.subject,
    customerId: ticket.customerId,
    assigneeId: ticket.assigneeId,
    authorId: user.id,
    authorName: user.name,
    authorRole: user.role,
    isInternal,
    replyBody: text || '(Photo attached)',
  }).catch(() => {})

  return NextResponse.json({ message, syncVersion }, { status: 201 })
}
