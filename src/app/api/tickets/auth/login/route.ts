import { NextRequest, NextResponse } from 'next/server'
import { createAdminClient } from '@/lib/appwrite'
import {
  buildSessionCookieOptions,
  checkLoginRateLimit,
  clearEmailRateLimit,
  extractRoleFromLabels,
  getClientIp,
  recordFailedLogin,
  verifySameOrigin,
} from '@/lib/tickets/auth'
import type { UserRole } from '@/lib/tickets/types'

export async function POST(request: NextRequest) {
  if (!verifySameOrigin(request)) {
    return NextResponse.json({ error: 'Invalid request origin.' }, { status: 403 })
  }

  let body: Record<string, unknown>
  try {
    body = await request.json()
  } catch {
    return NextResponse.json({ error: 'Invalid JSON payload.' }, { status: 400 })
  }

  // Honeypot field — bots often auto-fill hidden fields
  if (typeof body.website === 'string' && body.website.trim().length > 0) {
    return NextResponse.json({ error: 'Authentication failed.' }, { status: 400 })
  }

  const email = typeof body.email === 'string' ? body.email.trim().toLowerCase() : ''
  const password = typeof body.password === 'string' ? body.password : ''
  const portal = body.portal === 'engineer' ? 'engineer' : body.portal === 'customer' ? 'customer' : null

  if (!email || !password || !portal) {
    return NextResponse.json(
      { error: 'Email, password, and portal selection are required.' },
      { status: 400 }
    )
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || password.length < 6 || password.length > 128) {
    return NextResponse.json({ error: 'Invalid email or password.' }, { status: 401 })
  }

  const ip = getClientIp(request)
  const limit = await checkLoginRateLimit(ip, email)
  if (!limit.allowed) {
    return NextResponse.json(
      {
        error: `Too many failed login attempts. Please wait ${Math.ceil(limit.retryAfterSec / 60)} minute(s) before trying again.`,
        retryAfterSec: limit.retryAfterSec,
      },
      {
        status: 429,
        headers: { 'Retry-After': String(limit.retryAfterSec) },
      }
    )
  }

  try {
    const { account, users } = createAdminClient()
    const session = await account.createEmailPasswordSession({
      email,
      password,
    })

    // Verify user role matches the selected portal
    const user = await users.get({ userId: session.userId })
    const { role, isSupervisor, isAdmin } = extractRoleFromLabels(user.labels)

    const allowedForPortal =
      (portal === 'engineer' && role === 'engineer') ||
      (portal === 'customer' && role === 'customer')

    if (!allowedForPortal || !role) {
      // Revoke the session immediately since role does not match portal
      try {
        await users.deleteSession({ userId: session.userId, sessionId: session.$id })
      } catch {
        // Ignore cleanup failure
      }
      const failStatus = await recordFailedLogin(ip, email)
      return NextResponse.json(
        {
          error:
            portal === 'engineer'
              ? 'This account is not authorized for the Support Engineers portal.'
              : 'Please sign in using the Support Engineers portal for engineer accounts.',
          remainingAttempts: failStatus.remaining,
          retryAfterSec: failStatus.retryAfterSec,
        },
        { status: failStatus.allowed ? 403 : 429 }
      )
    }

    await clearEmailRateLimit(email)

    const prefs = (user.prefs || {}) as Record<string, unknown>
    const response = NextResponse.json({
      user: {
        id: user.$id,
        name: user.name || user.email,
        email: user.email,
        role: role as UserRole,
        isSupervisor,
        isAdmin,
        org: typeof prefs.org === 'string' ? prefs.org : '',
      },
    })

    response.cookies.set({
      ...buildSessionCookieOptions(),
      value: session.secret,
    })

    return response
  } catch {
    const failStatus = await recordFailedLogin(ip, email)
    return NextResponse.json(
      {
        error: failStatus.allowed
          ? 'Invalid email or password.'
          : `Too many failed login attempts. Account temporarily locked for ${Math.ceil(failStatus.retryAfterSec / 60)} minute(s).`,
        remainingAttempts: failStatus.remaining,
        retryAfterSec: failStatus.retryAfterSec,
      },
      {
        status: failStatus.allowed ? 401 : 429,
        headers: failStatus.retryAfterSec
          ? { 'Retry-After': String(failStatus.retryAfterSec) }
          : undefined,
      }
    )
  }
}
