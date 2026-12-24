import { NextRequest, NextResponse } from 'next/server'
import { Query } from 'node-appwrite'
import { createAdminClient } from '@/lib/appwrite'
import { PHOTO_BUCKET_ID, TABLES, TICKET_DB_ID } from '@/lib/tickets/constants'

export async function GET(
  _request: NextRequest,
  context: { params: Promise<{ fileId: string }> }
) {
  const { fileId } = await context.params
  if (!fileId || fileId.length > 64) {
    return NextResponse.json({ error: 'Invalid file ID.' }, { status: 400 })
  }

  const { tablesDB, storage } = createAdminClient()

  // Security: strictly verify this fileId belongs to public site_media or event_banners (never private ticket photos)
  const [mediaCheck, bannerCheck] = await Promise.all([
    tablesDB.listRows({
      databaseId: TICKET_DB_ID,
      tableId: TABLES.siteMedia,
      queries: [Query.equal('fileId', fileId), Query.limit(1)],
    }),
    tablesDB.listRows({
      databaseId: TICKET_DB_ID,
      tableId: TABLES.eventBanners,
      queries: [Query.equal('iconFileId', fileId), Query.limit(1)],
    }),
  ])
  if (mediaCheck.rows.length === 0 && bannerCheck.rows.length === 0) {
    return NextResponse.json({ error: 'Media not found.' }, { status: 404 })
  }

  try {
    const [meta, arrayBuffer] = await Promise.all([
      storage.getFile(PHOTO_BUCKET_ID, fileId),
      storage.getFileDownload(PHOTO_BUCKET_ID, fileId),
    ])
    return new NextResponse(Buffer.from(arrayBuffer), {
      status: 200,
      headers: {
        'Content-Type': meta.mimeType || 'image/webp',
        'Cache-Control': 'public, max-age=31536000, immutable',
        'X-Content-Type-Options': 'nosniff',
      },
    })
  } catch {
    return NextResponse.json({ error: 'Media file unavailable.' }, { status: 404 })
  }
}
