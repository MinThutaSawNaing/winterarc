import { NextRequest, NextResponse } from 'next/server'
import { createAdminClient } from '@/lib/appwrite'
import { getSessionUser, verifySameOrigin } from '@/lib/tickets/auth'
import { PHOTO_BUCKET_ID, TABLES, TICKET_DB_ID } from '@/lib/tickets/constants'
import { mapSiteMediaRow } from '@/lib/site-media'

export async function PATCH(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  if (!verifySameOrigin(request)) {
    return NextResponse.json({ error: 'Invalid request origin.' }, { status: 403 })
  }

  const user = await getSessionUser()
  if (!user || !user.isAdmin) {
    return NextResponse.json(
      { error: 'Only Admin accounts can edit website media.' },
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

  const updates: Record<string, unknown> = {}
  if (typeof body.title === 'string' && body.title.trim()) {
    updates.title = body.title.trim().slice(0, 160)
  }
  if (typeof body.titleMy === 'string') {
    updates.titleMy = body.titleMy.trim().slice(0, 160)
  }
  if (typeof body.caption === 'string') {
    updates.caption = body.caption.trim().slice(0, 240)
  }
  if (typeof body.captionMy === 'string') {
    updates.captionMy = body.captionMy.trim().slice(0, 240)
  }
  if (typeof body.sortOrder === 'number' && Number.isFinite(body.sortOrder)) {
    updates.sortOrder = Math.max(0, Math.min(10000, Math.floor(body.sortOrder)))
  }
  if (typeof body.active === 'boolean') {
    updates.active = body.active
  }

  if (Object.keys(updates).length === 0) {
    return NextResponse.json({ error: 'No fields to update.' }, { status: 400 })
  }

  try {
    const { tablesDB } = createAdminClient()
    const updated = await tablesDB.updateRow({
      databaseId: TICKET_DB_ID,
      tableId: TABLES.siteMedia,
      rowId: id,
      data: updates,
    })
    return NextResponse.json({
      item: mapSiteMediaRow(updated as unknown as Record<string, unknown>),
    })
  } catch {
    return NextResponse.json({ error: 'Media item not found.' }, { status: 404 })
  }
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
      { error: 'Only Admin accounts can delete website media.' },
      { status: 403 }
    )
  }

  const { id } = await context.params
  const { tablesDB, storage } = createAdminClient()

  let existing: Record<string, unknown>
  try {
    existing = (await tablesDB.getRow({
      databaseId: TICKET_DB_ID,
      tableId: TABLES.siteMedia,
      rowId: id,
    })) as unknown as Record<string, unknown>
  } catch {
    return NextResponse.json({ error: 'Media item not found.' }, { status: 404 })
  }

  const fileId = String(existing.fileId || '')
  if (fileId) {
    try {
      await storage.deleteFile(PHOTO_BUCKET_ID, fileId)
    } catch {
      // Ignore if file was already removed
    }
  }

  await tablesDB.deleteRow({
    databaseId: TICKET_DB_ID,
    tableId: TABLES.siteMedia,
    rowId: id,
  })

  return NextResponse.json({ ok: true, deletedId: id })
}
