import { NextRequest, NextResponse } from 'next/server'
import { createAdminClient } from '@/lib/appwrite'
import {
  extractRoleFromLabels,
  getSessionUser,
  verifySameOrigin,
} from '@/lib/tickets/auth'

const VALID_TIERS = new Set(['customer', 'engineer', 'supervisor', 'admin'])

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
      { error: 'Only Admin accounts can change user roles.' },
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

  const tier = typeof body.tier === 'string' ? body.tier.toLowerCase() : ''
  if (!VALID_TIERS.has(tier)) {
    return NextResponse.json(
      { error: 'Role must be customer, engineer, supervisor, or admin.' },
      { status: 400 }
    )
  }

  // Prevent Admin from demoting their own account and locking themselves out
  if (userId === currentUser.id && tier !== 'admin') {
    return NextResponse.json(
      { error: 'You cannot demote your own Admin account.' },
      { status: 400 }
    )
  }

  try {
    const { users } = createAdminClient()
    const target = await users.get({ userId })
    const prev = extractRoleFromLabels(target.labels)

    const labels =
      tier === 'admin'
        ? ['engineer', 'admin']
        : tier === 'supervisor'
          ? ['engineer', 'supervisor']
          : tier === 'engineer'
            ? ['engineer']
            : ['customer']

    const nextRole = tier === 'customer' ? 'customer' : 'engineer'
    const existingPrefs = (target.prefs || {}) as Record<string, unknown>

    await users.updateLabels({ userId, labels })
    await users.updatePrefs({
      userId,
      prefs: { ...existingPrefs, role: nextRole },
    })

    // If switching between customer and staff portals, revoke active sessions so they log into the right portal
    if (prev.role !== nextRole && userId !== currentUser.id) {
      try {
        await users.deleteSessions({ userId })
      } catch {
        // Non-critical if user has no active sessions
      }
    }

    return NextResponse.json({
      ok: true,
      account: {
        id: target.$id,
        name: target.name || target.email,
        email: target.email,
        role: nextRole,
        isSupervisor: tier === 'supervisor',
        isAdmin: tier === 'admin',
      },
    })
  } catch (err: unknown) {
    return NextResponse.json(
      { error: (err as { message?: string })?.message || 'Could not update role.' },
      { status: 400 }
    )
  }
}
