import { NextRequest, NextResponse } from 'next/server'
import { ID, Query } from 'node-appwrite'
import { createAdminClient } from '@/lib/appwrite'
import { extractRoleFromLabels, getSessionUser, verifySameOrigin } from '@/lib/tickets/auth'
import { validateStrongPassword } from '@/lib/tickets/password'

export async function GET() {
  const user = await getSessionUser()
  if (!user || user.role !== 'engineer') {
    return NextResponse.json({ error: 'Forbidden' }, { status: 403 })
  }

  const { users } = createAdminClient()
  const list = await users.list({ queries: [Query.limit(100)] })

  // Non-admin staff only receive engineer directory (for ticket assignment dropdown / filtering)
  const accounts = list.users
    .map((u) => {
      const { role, isSupervisor, isAdmin } = extractRoleFromLabels(u.labels)
      const prefs = (u.prefs || {}) as Record<string, unknown>
      return {
        id: u.$id,
        name: u.name || u.email,
        email: user.isAdmin ? u.email : '',
        role: role || 'customer',
        isSupervisor,
        isAdmin,
        org: typeof prefs.org === 'string' ? prefs.org : '',
        createdAt: u.$createdAt,
      }
    })
    .filter((acc) => user.isAdmin || acc.role === 'engineer')

  return NextResponse.json({ accounts, canManage: user.isAdmin })
}

export async function POST(request: NextRequest) {
  if (!verifySameOrigin(request)) {
    return NextResponse.json({ error: 'Invalid request origin.' }, { status: 403 })
  }

  const currentUser = await getSessionUser()
  if (!currentUser || !currentUser.isAdmin) {
    return NextResponse.json(
      { error: 'Only Admin accounts can provision new portal users.' },
      { status: 403 }
    )
  }

  let body: Record<string, unknown>
  try {
    body = await request.json()
  } catch {
    return NextResponse.json({ error: 'Invalid JSON payload.' }, { status: 400 })
  }

  const name = typeof body.name === 'string' ? body.name.trim() : ''
  const email = typeof body.email === 'string' ? body.email.trim().toLowerCase() : ''
  const password = typeof body.password === 'string' ? body.password : ''
  const org = typeof body.org === 'string' ? body.org.trim().slice(0, 120) : ''
  const role = body.role === 'engineer' ? 'engineer' : 'customer'
  const grantAdmin = role === 'engineer' && Boolean(body.isAdmin)
  const grantSupervisor = role === 'engineer' && !grantAdmin && Boolean(body.isSupervisor)

  if (name.length < 2 || name.length > 100) {
    return NextResponse.json({ error: 'Name must be 2-100 characters.' }, { status: 400 })
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json({ error: 'Please provide a valid email address.' }, { status: 400 })
  }

  const pwCheck = validateStrongPassword(password)
  if (!pwCheck.valid) {
    return NextResponse.json({ error: pwCheck.error }, { status: 400 })
  }

  try {
    const { users } = createAdminClient()
    // Appwrite hashes all passwords server-side with Argon2 before persisting
    const created = await users.create({
      userId: ID.unique(),
      email,
      password,
      name,
    })

    const labels = grantAdmin
      ? ['engineer', 'admin']
      : grantSupervisor
        ? ['engineer', 'supervisor']
        : role === 'engineer'
          ? ['engineer']
          : ['customer']
    await users.updateLabels({ userId: created.$id, labels })
    await users.updatePrefs({ userId: created.$id, prefs: { org, role } })

    return NextResponse.json(
      {
        account: {
          id: created.$id,
          name: created.name,
          email: created.email,
          role,
          isSupervisor: grantSupervisor,
          isAdmin: grantAdmin,
          org,
          createdAt: created.$createdAt,
        },
      },
      { status: 201 }
    )
  } catch (err: unknown) {
    const message =
      (err as { message?: string })?.message || 'Could not create account.'
    return NextResponse.json({ error: message }, { status: 400 })
  }
}
