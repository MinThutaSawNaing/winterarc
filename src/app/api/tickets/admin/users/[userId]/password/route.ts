import { NextRequest, NextResponse } from 'next/server'
import { createAdminClient } from '@/lib/appwrite'
import { getSessionUser, verifySameOrigin } from '@/lib/tickets/auth'
import { validateStrongPassword } from '@/lib/tickets/password'

export async function PATCH(
  request: NextRequest,
  context: { params: Promise<{ userId: string }> }
) {
  if (!verifySameOrigin(request)) {
    return NextResponse.json({ error: 'Invalid request origin.' }, { status: 403 })
  }

  const currentUser = await getSessionUser()
  if (!currentUser || !currentUser.isAdmin) {
    return NextResponse.json(
      { error: 'Only Admin accounts can reset user passwords.' },
      { status: 403 }
    )
  }

  const { userId } = await context.params
  if (!userId) {
    return NextResponse.json({ error: 'User ID is required.' }, { status: 400 })
  }

  let body: Record<string, unknown>
  try {
    body = await request.json()
  } catch {
    return NextResponse.json({ error: 'Invalid JSON payload.' }, { status: 400 })
  }

  const newPassword =
    typeof body.newPassword === 'string' ? body.newPassword : ''
  const check = validateStrongPassword(newPassword)
  if (!check.valid) {
    return NextResponse.json({ error: check.error }, { status: 400 })
  }

  try {
    const { users } = createAdminClient()
    // Appwrite hashes the new password with Argon2 server-side
    await users.updatePassword({ userId, password: newPassword })

    // Force re-login on the target user's active sessions (unless resetting self)
    if (userId !== currentUser.id) {
      try {
        await users.deleteSessions({ userId })
      } catch {
        // Non-critical if user has no active sessions
      }
    }

    return NextResponse.json({ ok: true })
  } catch (err: unknown) {
    return NextResponse.json(
      { error: (err as { message?: string })?.message || 'Could not reset password.' },
      { status: 400 }
    )
  }
}
