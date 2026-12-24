import { NextRequest, NextResponse } from 'next/server'
import { getSessionUser } from '@/lib/tickets/auth'
import { cleanupExpiredAttachments } from '@/lib/tickets/sync'

export async function POST(request: NextRequest) {
  const cronSecret = process.env.TICKET_CLEANUP_SECRET
  const providedSecret = request.headers.get('x-cleanup-secret')

  const isCronAuthorized = Boolean(cronSecret && providedSecret === cronSecret)
  if (!isCronAuthorized) {
    const user = await getSessionUser()
    if (!user || (!user.isAdmin && !user.isSupervisor)) {
      return NextResponse.json(
        { error: 'Only Supervisors and Admins can run manual photo cleanup.' },
        { status: 403 }
      )
    }
  }

  const result = await cleanupExpiredAttachments()
  return NextResponse.json({ ok: true, ...result })
}
