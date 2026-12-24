import { NextRequest, NextResponse } from 'next/server'
import { ID } from 'node-appwrite'
import { InputFile } from 'node-appwrite/file'
import { createAdminClient } from '@/lib/appwrite'
import { getSessionUser, verifySameOrigin } from '@/lib/tickets/auth'
import {
  ALLOWED_PHOTO_TYPES,
  MAX_PHOTO_SIZE_BYTES,
  PHOTO_BUCKET_ID,
  TABLES,
  TICKET_DB_ID,
} from '@/lib/tickets/constants'
import {
  mapEventBannerRow,
  sanitizeBgSpec,
  sanitizeHexColor,
  sanitizeLinkUrl,
  sanitizePixelFont,
} from '@/lib/event-banners'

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
      { error: 'Only Admin accounts can update event banners.' },
      { status: 403 }
    )
  }

  const { id } = await context.params
  const { tablesDB, storage } = createAdminClient()

  let existing: Record<string, unknown>
  try {
    existing = (await tablesDB.getRow({
      databaseId: TICKET_DB_ID,
      tableId: TABLES.eventBanners,
      rowId: id,
    })) as unknown as Record<string, unknown>
  } catch {
    return NextResponse.json({ error: 'Event banner not found.' }, { status: 404 })
  }

  const contentType = request.headers.get('content-type') || ''
  const updates: Record<string, unknown> = {}

  if (contentType.includes('multipart/form-data')) {
    const formData = await request.formData()
    const name = formData.get('name')
    const text = formData.get('text')
    const textMy = formData.get('textMy')
    const bgColor = formData.get('bgColor')
    const textColor = formData.get('textColor')
    const pixelFont = formData.get('pixelFont')
    const speedSeconds = formData.get('speedSeconds')
    const linkUrl = formData.get('linkUrl')
    const active = formData.get('active')
    const removeIcon = formData.get('removeIcon') === 'true'
    const iconFile = formData.get('icon')

    if (typeof name === 'string' && name.trim()) updates.name = name.trim().slice(0, 120)
    if (typeof text === 'string' && text.trim()) updates.text = text.trim().slice(0, 500)
    if (typeof textMy === 'string') updates.textMy = textMy.trim().slice(0, 500)
    if (typeof bgColor === 'string') updates.bgColor = sanitizeBgSpec(bgColor, '#0B1220')
    if (typeof textColor === 'string') updates.textColor = sanitizeHexColor(textColor, '#67E8F9')
    if (typeof pixelFont === 'string') updates.pixelFont = sanitizePixelFont(pixelFont)
    if (typeof speedSeconds === 'string' && speedSeconds) {
      updates.speedSeconds = Math.max(5, Math.min(60, Math.round(Number(speedSeconds) || 22)))
    }
    if (typeof linkUrl === 'string') updates.linkUrl = sanitizeLinkUrl(linkUrl)
    if (typeof active === 'string') updates.active = active === 'true'

    const oldFileId = String(existing.iconFileId || '')
    if (removeIcon) {
      if (oldFileId) {
        await storage.deleteFile(PHOTO_BUCKET_ID, oldFileId).catch(() => {})
      }
      updates.iconFileId = ''
      updates.iconUrl = ''
    } else if (iconFile instanceof File && iconFile.size > 0) {
      if (!ALLOWED_PHOTO_TYPES.has(iconFile.type)) {
        return NextResponse.json(
          { error: 'Icon must be a PNG, WebP, GIF, or JPG image.' },
          { status: 400 }
        )
      }
      if (iconFile.size > MAX_PHOTO_SIZE_BYTES) {
        return NextResponse.json({ error: 'Icon size must be under 5 MB.' }, { status: 400 })
      }
      const buffer = Buffer.from(await iconFile.arrayBuffer())
      const safeName = (iconFile.name || 'banner-icon.png')
        .replace(/[^a-zA-Z0-9._-]/g, '_')
        .slice(0, 120)
      const newFileId = ID.unique()
      await storage.createFile(
        PHOTO_BUCKET_ID,
        newFileId,
        InputFile.fromBuffer(buffer, safeName)
      )
      if (oldFileId) {
        await storage.deleteFile(PHOTO_BUCKET_ID, oldFileId).catch(() => {})
      }
      updates.iconFileId = newFileId
      updates.iconUrl = `/api/site-media/file/${newFileId}`
    }
  } else {
    let body: Record<string, unknown>
    try {
      body = await request.json()
    } catch {
      return NextResponse.json({ error: 'Invalid JSON payload.' }, { status: 400 })
    }
    if (typeof body.name === 'string' && body.name.trim()) {
      updates.name = body.name.trim().slice(0, 120)
    }
    if (typeof body.text === 'string' && body.text.trim()) {
      updates.text = body.text.trim().slice(0, 500)
    }
    if (typeof body.textMy === 'string') {
      updates.textMy = body.textMy.trim().slice(0, 500)
    }
    if (typeof body.bgColor === 'string') {
      updates.bgColor = sanitizeBgSpec(body.bgColor, '#0B1220')
    }
    if (typeof body.textColor === 'string') {
      updates.textColor = sanitizeHexColor(body.textColor, '#67E8F9')
    }
    if (typeof body.pixelFont === 'string') {
      updates.pixelFont = sanitizePixelFont(body.pixelFont)
    }
    if (typeof body.speedSeconds === 'number' && Number.isFinite(body.speedSeconds)) {
      updates.speedSeconds = Math.max(5, Math.min(60, Math.round(body.speedSeconds)))
    }
    if (typeof body.linkUrl === 'string') {
      updates.linkUrl = sanitizeLinkUrl(body.linkUrl)
    }
    if (typeof body.active === 'boolean') {
      updates.active = body.active
    }
  }

  if (Object.keys(updates).length === 0) {
    return NextResponse.json({ error: 'No fields to update.' }, { status: 400 })
  }

  const updated = await tablesDB.updateRow({
    databaseId: TICKET_DB_ID,
    tableId: TABLES.eventBanners,
    rowId: id,
    data: updates,
  })

  return NextResponse.json({
    banner: mapEventBannerRow(updated as unknown as Record<string, unknown>),
  })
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
      { error: 'Only Admin accounts can delete event banners.' },
      { status: 403 }
    )
  }

  const { id } = await context.params
  const { tablesDB, storage } = createAdminClient()

  let existing: Record<string, unknown>
  try {
    existing = (await tablesDB.getRow({
      databaseId: TICKET_DB_ID,
      tableId: TABLES.eventBanners,
      rowId: id,
    })) as unknown as Record<string, unknown>
  } catch {
    return NextResponse.json({ error: 'Event banner not found.' }, { status: 404 })
  }

  const iconFileId = String(existing.iconFileId || '')
  if (iconFileId) {
    await storage.deleteFile(PHOTO_BUCKET_ID, iconFileId).catch(() => {})
  }

  await tablesDB.deleteRow({
    databaseId: TICKET_DB_ID,
    tableId: TABLES.eventBanners,
    rowId: id,
  })

  return NextResponse.json({ ok: true, deletedId: id })
}
