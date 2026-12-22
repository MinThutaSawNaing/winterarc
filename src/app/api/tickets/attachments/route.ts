import { NextRequest, NextResponse } from 'next/server'
import { ID } from 'node-appwrite'
import { InputFile } from 'node-appwrite/file'
import { createAdminClient } from '@/lib/appwrite'
import { getSessionUser, verifySameOrigin } from '@/lib/tickets/auth'
import {
  ALLOWED_PHOTO_TYPES,
  DAY_MS,
  MAX_PHOTO_SIZE_BYTES,
  PHOTO_BUCKET_ID,
  TABLES,
  TICKET_DB_ID,
} from '@/lib/tickets/constants'
import { getPhotoRetentionDays } from '@/lib/tickets/sync'

export async function POST(request: NextRequest) {
  if (!verifySameOrigin(request)) {
    return NextResponse.json({ error: 'Invalid request origin.' }, { status: 403 })
  }

  const user = await getSessionUser()
  if (!user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  let formData: FormData
  try {
    formData = await request.formData()
  } catch {
    return NextResponse.json({ error: 'Invalid form upload.' }, { status: 400 })
  }

  const file = formData.get('file')
  const ticketId = typeof formData.get('ticketId') === 'string' ? String(formData.get('ticketId')) : ''

  if (!(file instanceof File)) {
    return NextResponse.json({ error: 'No image file provided.' }, { status: 400 })
  }

  if (!ALLOWED_PHOTO_TYPES.has(file.type)) {
    return NextResponse.json(
      { error: 'Only JPG, PNG, WebP, and GIF images are allowed.' },
      { status: 400 }
    )
  }

  if (file.size <= 0 || file.size > MAX_PHOTO_SIZE_BYTES) {
    return NextResponse.json(
      { error: 'Image size must be under 5 MB.' },
      { status: 400 }
    )
  }

  const retentionDays = await getPhotoRetentionDays()
  const buffer = Buffer.from(await file.arrayBuffer())
  const safeName = (file.name || 'photo.webp').replace(/[^a-zA-Z0-9._-]/g, '_').slice(0, 120)
  const fileId = ID.unique()
  const expiresAt = new Date(Date.now() + retentionDays * DAY_MS).toISOString()

  const { storage, tablesDB } = createAdminClient()
  await storage.createFile(
    PHOTO_BUCKET_ID,
    fileId,
    InputFile.fromBuffer(buffer, safeName)
  )

  await tablesDB.createRow({
    databaseId: TICKET_DB_ID,
    tableId: TABLES.attachments,
    rowId: ID.unique(),
    data: {
      fileId,
      ticketId,
      uploadedBy: user.id,
      fileName: safeName,
      mimeType: file.type,
      sizeBytes: buffer.byteLength,
      expiresAt,
      deleted: false,
    },
  })

  return NextResponse.json(
    {
      attachment: {
        fileId,
        name: safeName,
        mimeType: file.type,
        sizeBytes: buffer.byteLength,
        expiresAt,
        expired: false,
      },
    },
    { status: 201 }
  )
}
