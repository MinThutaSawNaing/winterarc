import { NextRequest, NextResponse } from 'next/server'
import { createAdminClient } from '@/lib/appwrite'
import { getSessionUser, verifySameOrigin } from '@/lib/tickets/auth'
import { isMailerConfigured } from '@/lib/tickets/mailer'

export async function GET() {
  const user = await getSessionUser()
  if (!user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  return NextResponse.json({
    notifyEmail: user.notifyEmail || '',
    notifyEnabled: Boolean(user.notifyEnabled),
    mailerConfigured: isMailerConfigured(),
  })
}

export async function DELETE(request: NextRequest) {
  if (!verifySameOrigin(request)) {
    return NextResponse.json({ error: 'Invalid request origin.' }, { status: 403 })
  }

  const user = await getSessionUser()
  if (!user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const { users } = createAdminClient()
  const fetched = await users.get({ userId: user.id })
  const prefs = (fetched.prefs || {}) as Record<string, unknown>

  await users.updatePrefs({
    userId: user.id,
    prefs: {
      ...prefs,
      notifyEmail: '',
      notifyEnabled: false,
      notifyVerifiedAt: '',
    },
  })

  return NextResponse.json({ ok: true })
}
