import { NextResponse } from 'next/server'
import { Query } from 'node-appwrite'
import { createAdminClient } from '@/lib/appwrite'
import { TABLES, TICKET_DB_ID } from '@/lib/tickets/constants'
import { mapEventBannerRow } from '@/lib/event-banners'

export const dynamic = 'force-dynamic'

export async function GET() {
  try {
    const { tablesDB } = createAdminClient()
    const res = await tablesDB.listRows({
      databaseId: TICKET_DB_ID,
      tableId: TABLES.eventBanners,
      queries: [
        Query.equal('active', true),
        Query.orderDesc('$createdAt'),
        Query.limit(10),
      ],
    })

    const banners = res.rows.map((r) =>
      mapEventBannerRow(r as unknown as Record<string, unknown>)
    )

    return NextResponse.json(
      { banners },
      {
        headers: {
          'Cache-Control': 'public, max-age=15, stale-while-revalidate=60',
        },
      }
    )
  } catch {
    return NextResponse.json({ banners: [] }, { status: 200 })
  }
}
