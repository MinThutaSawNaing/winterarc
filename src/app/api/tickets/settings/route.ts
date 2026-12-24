import { NextRequest, NextResponse } from 'next/server'
import { getSessionUser, verifySameOrigin } from '@/lib/tickets/auth'
import {
  VALID_RETENTION_DAYS,
  type PhotoRetentionDays,
} from '@/lib/tickets/constants'
import { getPhotoRetentionDays, setPhotoRetentionDays } from '@/lib/tickets/sync'

export async function GET() {
  const user = await getSessionUser()
  if (!user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }
  const photoRetentionDays = await getPhotoRetentionDays()
  return NextResponse.json({ photoRetentionDays })
}

export async function PATCH(request: NextRequest) {
  if (!verifySameOrigin(request)) {
    return NextResponse.json({ error: 'Invalid request origin.' }, { status: 403 })
  }

  const user = await getSessionUser()
  if (!user || (!user.isAdmin && !user.isSupervisor)) {
    return NextResponse.json(
      { error: 'Only Supervisors and Admins can change photo retention settings.' },
      { status: 403 }
    )
  }

  let body: Record<string, unknown>
  try {
    body = await request.json()
  } catch {
    return NextResponse.json({ error: 'Invalid JSON payload.' }, { status: 400 })
  }

  const days = Number(body.photoRetentionDays)
  if (!VALID_RETENTION_DAYS.includes(days as PhotoRetentionDays)) {
    return NextResponse.json(
      { error: 'Photo retention must be 3, 7, 14, or 30 days.' },
      { status: 400 }
    )
  }

  const saved = await setPhotoRetentionDays(days as PhotoRetentionDays)
  return NextResponse.json({ photoRetentionDays: saved })
}
