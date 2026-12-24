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
import {
  mapEventBannerRow,
  sanitizeBgSpec,
  sanitizeHexColor,
  sanitizeLinkUrl,
  sanitizePixelFont,
} from '@/lib/event-banners'

export async function GET() {
  const user = await getSessionUser()
  if (!user || !user.isAdmin) {
    return NextResponse.json(
      { error: 'Only Admin accounts can manage event banners.' },
      { status: 403 }
    )
  }

  const { tablesDB } = createAdminClient()
  const res = await tablesDB.listRows({
    databaseId: TICKET_DB_ID,
    tableId: TABLES.eventBanners,
    queries: [Query.orderDesc('$createdAt'), Query.limit(50)],
  })

  const banners = res.rows.map((r) =>
    mapEventBannerRow(r as unknown as Record<string, unknown>)
  )
  return NextResponse.json({ banners })
}

export async function POST(request: NextRequest) {
  if (!verifySameOrigin(request)) {
    return NextResponse.json({ error: 'Invalid request origin.' }, { status: 403 })
  }

  const user = await getSessionUser()
  if (!user || !user.isAdmin) {
    return NextResponse.json(
      { error: 'Only Admin accounts can create event banners.' },
      { status: 403 }
    )
  }

  let formData: FormData
  try {
    formData = await request.formData()
  } catch {
    return NextResponse.json({ error: 'Invalid form payload.' }, { status: 400 })
  }

  const name = String(formData.get('name') || '').trim().slice(0, 120)
  const text = String(formData.get('text') || '').trim().slice(0, 500)
  const textMy = String(formData.get('textMy') || '').trim().slice(0, 500)
  const bgColor = sanitizeBgSpec(formData.get('bgColor'), '#0B1220')
  const textColor = sanitizeHexColor(formData.get('textColor'), '#67E8F9')
  const pixelFont = sanitizePixelFont(formData.get('pixelFont'))
  const speedSeconds = Math.max(
    5,
    Math.min(60, Math.round(Number(formData.get('speedSeconds') || 22)))
  )
  const linkUrl = sanitizeLinkUrl(formData.get('linkUrl'))
  const active = String(formData.get('active') || 'true') === 'true'
  const iconFile = formData.get('icon')

  if (!name) {
    return NextResponse.json({ error: 'Event name is required.' }, { status: 400 })
  }
  if (!text) {
    return NextResponse.json({ error: 'Banner message text is required.' }, { status: 400 })
  }

  const { storage, tablesDB } = createAdminClient()
  let iconFileId = ''
  let iconUrl = ''

  if (iconFile instanceof File && iconFile.size > 0) {
    if (!ALLOWED_PHOTO_TYPES.has(iconFile.type)) {
      return NextResponse.json(
        { error: 'Icon must be a PNG, WebP, GIF, or JPG image.' },
        { status: 400 }
      )
    }
    if (iconFile.size > MAX_PHOTO_SIZE_BYTES) {
      return NextResponse.json(
        { error: 'Icon size must be under 5 MB.' },
        { status: 400 }
      )
    }
    const buffer = Buffer.from(await iconFile.arrayBuffer())
    const safeName = (iconFile.name || 'banner-icon.png')
      .replace(/[^a-zA-Z0-9._-]/g, '_')
      .slice(0, 120)
    iconFileId = ID.unique()
    await storage.createFile(
      PHOTO_BUCKET_ID,
      iconFileId,
      InputFile.fromBuffer(buffer, safeName)
    )
    iconUrl = `/api/site-media/file/${iconFileId}`
  }

  const created = await tablesDB.createRow({
    databaseId: TICKET_DB_ID,
    tableId: TABLES.eventBanners,
    rowId: ID.unique(),
    data: {
      name,
      text,
      textMy,
      bgColor,
      textColor,
      pixelFont,
      speedSeconds,
      iconFileId,
      iconUrl,
      linkUrl,
      active,
      createdAt: new Date().toISOString(),
    },
  })

  return NextResponse.json(
    { banner: mapEventBannerRow(created as unknown as Record<string, unknown>) },
    { status: 201 }
  )
}
