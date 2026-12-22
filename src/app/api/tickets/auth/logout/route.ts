import { cookies } from 'next/headers'
import { NextRequest, NextResponse } from 'next/server'
import { createSessionClient } from '@/lib/appwrite'
import { verifySameOrigin } from '@/lib/tickets/auth'
import { SESSION_COOKIE_NAME } from '@/lib/tickets/constants'

export async function POST(request: NextRequest) {
  if (!verifySameOrigin(request)) {
    return NextResponse.json({ error: 'Invalid request origin.' }, { status: 403 })
  }

  const cookieStore = await cookies()
  const sessionSecret = cookieStore.get(SESSION_COOKIE_NAME)?.value

  if (sessionSecret) {
    try {
      const { account } = createSessionClient(sessionSecret)
      await account.deleteSession({ sessionId: 'current' })
    } catch {
      // Session may already be expired
    }
  }

  const response = NextResponse.json({ ok: true })
  response.cookies.set({
    name: SESSION_COOKIE_NAME,
    value: '',
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
    path: '/',
    maxAge: 0,
  })
  return response
}
