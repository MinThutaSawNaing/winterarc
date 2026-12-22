import crypto from 'node:crypto'
import { NextRequest, NextResponse } from 'next/server'
import { Query } from 'node-appwrite'
import { createAdminClient } from '@/lib/appwrite'
import { getSessionUser, verifySameOrigin } from '@/lib/tickets/auth'
import { TABLES, TICKET_DB_ID } from '@/lib/tickets/constants'

const MAX_OTP_ATTEMPTS = 5

function hashOtp(userId: string, email: string, code: string): string {
  return crypto
    .createHash('sha256')
    .update(`${userId}:${email.toLowerCase()}:${code}`)
    .digest('hex')
}

export async function POST(request: NextRequest) {
  if (!verifySameOrigin(request)) {
    return NextResponse.json({ error: 'Invalid request origin.' }, { status: 403 })
  }

  const user = await getSessionUser()
  if (!user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  let body: Record<string, unknown>
  try {
    body = await request.json()
  } catch {
    return NextResponse.json({ error: 'Invalid JSON payload.' }, { status: 400 })
  }

  const code = typeof body.code === 'string' ? body.code.replace(/\s+/g, '') : ''
  if (!/^\d{6}$/.test(code)) {
    return NextResponse.json(
      { error: 'Please enter the 6-digit numeric verification code.' },
      { status: 400 }
    )
  }

  const { tablesDB, users } = createAdminClient()
  const res = await tablesDB.listRows({
    databaseId: TICKET_DB_ID,
    tableId: TABLES.notificationOtps,
    queries: [Query.equal('userId', user.id), Query.limit(5)],
  })

  const row = res.rows[0]
  if (!row) {
    return NextResponse.json(
      { error: 'No active verification code found. Please request a new code.' },
      { status: 400 }
    )
  }

  const expiresAt = row.expiresAt ? Date.parse(String(row.expiresAt)) : 0
  if (Date.now() > expiresAt) {
    await tablesDB.deleteRow({
      databaseId: TICKET_DB_ID,
      tableId: TABLES.notificationOtps,
      rowId: row.$id,
    })
    return NextResponse.json(
      { error: 'Verification code has expired. Please request a new code.' },
      { status: 400 }
    )
  }

  const attempts = Number(row.attempts || 0)
  if (attempts >= MAX_OTP_ATTEMPTS) {
    await tablesDB.deleteRow({
      databaseId: TICKET_DB_ID,
      tableId: TABLES.notificationOtps,
      rowId: row.$id,
    })
    return NextResponse.json(
      { error: 'Too many invalid attempts. Please request a new verification code.' },
      { status: 429 }
    )
  }

  const email = String(row.email)
  const expectedHash = Buffer.from(String(row.codeHash), 'hex')
  const providedHash = Buffer.from(hashOtp(user.id, email, code), 'hex')

  const isMatch =
    expectedHash.length === providedHash.length &&
    crypto.timingSafeEqual(expectedHash, providedHash)

  if (!isMatch) {
    await tablesDB.updateRow({
      databaseId: TICKET_DB_ID,
      tableId: TABLES.notificationOtps,
      rowId: row.$id,
      data: { attempts: attempts + 1 },
    })
    return NextResponse.json(
      {
        error: 'Incorrect verification code.',
        remainingAttempts: Math.max(0, MAX_OTP_ATTEMPTS - (attempts + 1)),
      },
      { status: 400 }
    )
  }

  // Verified! Save notification email in user prefs and delete OTP row
  const fetched = await users.get({ userId: user.id })
  const prefs = (fetched.prefs || {}) as Record<string, unknown>

  await users.updatePrefs({
    userId: user.id,
    prefs: {
      ...prefs,
      notifyEmail: email,
      notifyEnabled: true,
      notifyVerifiedAt: new Date().toISOString(),
    },
  })

  await tablesDB.deleteRow({
    databaseId: TICKET_DB_ID,
    tableId: TABLES.notificationOtps,
    rowId: row.$id,
  })

  return NextResponse.json({
    ok: true,
    notifyEmail: email,
    notifyEnabled: true,
  })
}
