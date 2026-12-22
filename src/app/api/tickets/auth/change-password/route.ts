import { cookies } from 'next/headers'
import { NextRequest, NextResponse } from 'next/server'
import { createSessionClient } from '@/lib/appwrite'
import { getSessionUser, verifySameOrigin } from '@/lib/tickets/auth'
import { SESSION_COOKIE_NAME } from '@/lib/tickets/constants'
import { validateStrongPassword } from '@/lib/tickets/password'

export async function POST(request: NextRequest) {
  if (!verifySameOrigin(request)) {
    return NextResponse.json({ error: 'Invalid request origin.' }, { status: 403 })
  }

  const user = await getSessionUser()
  const cookieStore = await cookies()
  const sessionSecret = cookieStore.get(SESSION_COOKIE_NAME)?.value

  if (!user || !sessionSecret) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  let body: Record<string, unknown>
  try {
    body = await request.json()
  } catch {
    return NextResponse.json({ error: 'Invalid JSON payload.' }, { status: 400 })
  }

  const currentPassword =
    typeof body.currentPassword === 'string' ? body.currentPassword : ''
  const newPassword =
    typeof body.newPassword === 'string' ? body.newPassword : ''

  if (!currentPassword) {
    return NextResponse.json(
      { error: 'Current password is required.' },
      { status: 400 }
    )
  }

  const check = validateStrongPassword(newPassword)
  if (!check.valid) {
    return NextResponse.json({ error: check.error }, { status: 400 })
  }

  if (currentPassword === newPassword) {
    return NextResponse.json(
      { error: 'New password must be different from your current password.' },
      { status: 400 }
    )
  }

  try {
    const { account } = createSessionClient(sessionSecret)
    // Appwrite verifies oldPassword and hashes newPassword with Argon2
    await account.updatePassword({
      password: newPassword,
      oldPassword: currentPassword,
    })
    return NextResponse.json({ ok: true })
  } catch (err: unknown) {
    const code = (err as { code?: number })?.code
    if (code === 401) {
      return NextResponse.json(
        { error: 'Current password is incorrect.' },
        { status: 401 }
      )
    }
    return NextResponse.json(
      { error: (err as { message?: string })?.message || 'Could not update password.' },
      { status: 400 }
    )
  }
}
