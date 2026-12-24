import { NextResponse } from 'next/server'
import { Query } from 'node-appwrite'
import { createAdminClient } from '@/lib/appwrite'
import { TABLES, TICKET_DB_ID } from '@/lib/tickets/constants'
import { mapSiteMediaRow } from '@/lib/site-media'

export const dynamic = 'force-dynamic'

export async function GET() {
  try {
    const { tablesDB } = createAdminClient()
    const res = await tablesDB.listRows({
      databaseId: TICKET_DB_ID,
      tableId: TABLES.siteMedia,
      queries: [
        Query.equal('active', true),
        Query.orderAsc('sortOrder'),
        Query.limit(100),
      ],
    })

    const items = res.rows.map((r) =>
      mapSiteMediaRow(r as unknown as Record<string, unknown>)
    )
    const customerPhotos = items.filter((i) => i.section === 'customer_photo')
    const customerLogos = items.filter((i) => i.section === 'customer_logo')

    return NextResponse.json(
      { customerPhotos, customerLogos },
      {
        headers: {
          'Cache-Control': 'public, max-age=30, stale-while-revalidate=120',
        },
      }
    )
  } catch {
    return NextResponse.json(
      { customerPhotos: [], customerLogos: [], fallback: true },
      { status: 200 }
    )
  }
}
