import { NextRequest, NextResponse } from 'next/server'
import { getSessionUser } from '@/lib/tickets/auth'
import { getSyncState } from '@/lib/tickets/sync'

export async function GET(request: NextRequest) {
  const user = await getSessionUser()
  if (!user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const clientVersion = Number(request.nextUrl.searchParams.get('version') || '0')
  const state = await getSyncState()

  return NextResponse.json(
    {
      changed: state.version !== clientVersion,
      version: state.version,
      lastEventAt: state.lastEventAt,
      lastTicketId: state.lastTicketId,
      lastEventType: state.lastEventType,
      photoRetentionDays: state.photoRetentionDays,
    },
    {
      headers: {
        'Cache-Control': 'no-store, no-cache, must-revalidate',
      },
    }
  )
}
