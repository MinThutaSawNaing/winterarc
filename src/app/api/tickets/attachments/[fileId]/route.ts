import { NextRequest, NextResponse } from 'next/server'
import { Query } from 'node-appwrite'
import { createAdminClient } from '@/lib/appwrite'
import { getSessionUser } from '@/lib/tickets/auth'
import { PHOTO_BUCKET_ID, TABLES, TICKET_DB_ID } from '@/lib/tickets/constants'

export async function GET(
  _request: NextRequest,
  context: { params: Promise<{ fileId: string }> }
) {
  const user = await getSessionUser()
  if (!user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const { fileId } = await context.params
  const { tablesDB, storage } = createAdminClient()

  // Verify attachment metadata & 3-day retention
  const metaRes = await tablesDB.listRows({
    databaseId: TICKET_DB_ID,
    tableId: TABLES.attachments,
    queries: [Query.equal('fileId', fileId), Query.limit(1)],
  })
  const meta = metaRes.rows[0]
  if (!meta) {
    return NextResponse.json({ error: 'Attachment not found.' }, { status: 404 })
  }

  // Enforce ownership for customers
  if (user.role === 'customer' && String(meta.uploadedBy) !== user.id) {
    const ticketId = String(meta.ticketId || '')
    if (!ticketId) {
      return NextResponse.json({ error: 'Forbidden' }, { status: 403 })
    }
    try {
      const ticket = await tablesDB.getRow({
        databaseId: TICKET_DB_ID,
        tableId: TABLES.tickets,
        rowId: ticketId,
      })
      if (String(ticket.customerId) !== user.id) {
        return NextResponse.json({ error: 'Forbidden' }, { status: 403 })
      }
    } catch {
      return NextResponse.json({ error: 'Forbidden' }, { status: 403 })
    }
  }

  const expiresAt = String(meta.expiresAt || '')
  const isExpired = Boolean(meta.deleted) || (expiresAt ? Date.parse(expiresAt) <= Date.now() : false)
  if (isExpired) {
    // Lazy-delete from storage if not already deleted
    if (!meta.deleted) {
      try {
        await storage.deleteFile(PHOTO_BUCKET_ID, fileId)
      } catch {
        // Ignore if already removed
      }
      try {
        await tablesDB.updateRow({
          databaseId: TICKET_DB_ID,
          tableId: TABLES.attachments,
          rowId: meta.$id,
          data: { deleted: true },
        })
      } catch {
        // Ignore
      }
    }
    return NextResponse.json(
      { error: 'This photo has expired and been deleted (3-day retention policy).' },
      { status: 410 }
    )
  }

  try {
    const arrayBuffer = await storage.getFileDownload(PHOTO_BUCKET_ID, fileId)
    return new NextResponse(Buffer.from(arrayBuffer), {
      status: 200,
      headers: {
        'Content-Type': String(meta.mimeType || 'image/webp'),
        'Cache-Control': 'private, max-age=3600',
        'X-Content-Type-Options': 'nosniff',
      },
    })
  } catch {
    return NextResponse.json({ error: 'Attachment file unavailable.' }, { status: 404 })
  }
}
