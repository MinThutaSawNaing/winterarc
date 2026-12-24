import { NextRequest, NextResponse } from 'next/server'
import { ID, Query } from 'node-appwrite'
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
import { mapSiteMediaRow, type SiteMediaSection } from '@/lib/site-media'

export async function GET() {
  const user = await getSessionUser()
  if (!user || !user.isAdmin) {
    return NextResponse.json(
      { error: 'Only Admin accounts can manage website media.' },
      { status: 403 }
    )
  }

  const { tablesDB } = createAdminClient()
  const res = await tablesDB.listRows({
    databaseId: TICKET_DB_ID,
    tableId: TABLES.siteMedia,
    queries: [Query.orderAsc('sortOrder'), Query.limit(100)],
  })

  const items = res.rows.map((r) =>
    mapSiteMediaRow(r as unknown as Record<string, unknown>)
  )
  return NextResponse.json({ items })
}

export async function POST(request: NextRequest) {
  if (!verifySameOrigin(request)) {
    return NextResponse.json({ error: 'Invalid request origin.' }, { status: 403 })
  }

  const user = await getSessionUser()
  if (!user || !user.isAdmin) {
    return NextResponse.json(
      { error: 'Only Admin accounts can upload website media.' },
      { status: 403 }
    )
  }

  let formData: FormData
  try {
    formData = await request.formData()
  } catch {
    return NextResponse.json({ error: 'Invalid form upload.' }, { status: 400 })
  }

  const file = formData.get('file')
  const rawSection = String(formData.get('section') || '')
  const section: SiteMediaSection =
    rawSection === 'customer_logo' ? 'customer_logo' : 'customer_photo'
  const title = String(formData.get('title') || '').trim().slice(0, 160)
  const titleMy = String(formData.get('titleMy') || '').trim().slice(0, 160)
  const caption = String(formData.get('caption') || '').trim().slice(0, 240)
  const captionMy = String(formData.get('captionMy') || '').trim().slice(0, 240)

  if (!title) {
    return NextResponse.json({ error: 'Title / Company name is required.' }, { status: 400 })
  }
  if (!(file instanceof File)) {
    return NextResponse.json({ error: 'Please select an image file.' }, { status: 400 })
  }
  if (!ALLOWED_PHOTO_TYPES.has(file.type)) {
    return NextResponse.json(
      { error: 'Only JPG, PNG, WebP, and GIF images are allowed.' },
      { status: 400 }
    )
  }
  if (file.size <= 0 || file.size > MAX_PHOTO_SIZE_BYTES) {
    return NextResponse.json({ error: 'Image size must be under 5 MB.' }, { status: 400 })
  }

  const { storage, tablesDB } = createAdminClient()

  // Compute next sortOrder for this section
  const existing = await tablesDB.listRows({
    databaseId: TICKET_DB_ID,
    tableId: TABLES.siteMedia,
    queries: [Query.equal('section', section), Query.limit(100)],
  })
  const maxOrder = existing.rows.reduce(
    (max, r) => Math.max(max, Number(r.sortOrder ?? 0)),
    -1
  )

  const buffer = Buffer.from(await file.arrayBuffer())
  const safeName = (file.name || 'media.png').replace(/[^a-zA-Z0-9._-]/g, '_').slice(0, 120)
  const fileId = ID.unique()

  await storage.createFile(
    PHOTO_BUCKET_ID,
    fileId,
    InputFile.fromBuffer(buffer, safeName)
  )

  const created = await tablesDB.createRow({
    databaseId: TICKET_DB_ID,
    tableId: TABLES.siteMedia,
    rowId: ID.unique(),
    data: {
      section,
      title,
      titleMy,
      caption,
      captionMy,
      fileId,
      imageUrl: `/api/site-media/file/${fileId}`,
      sortOrder: maxOrder + 1,
      active: true,
      createdAt: new Date().toISOString(),
    },
  })

  return NextResponse.json(
    { item: mapSiteMediaRow(created as unknown as Record<string, unknown>) },
    { status: 201 }
  )
}
