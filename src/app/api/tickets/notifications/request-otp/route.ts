import crypto from 'node:crypto'
import { NextRequest, NextResponse } from 'next/server'
import { ID, Query } from 'node-appwrite'
import { createAdminClient } from '@/lib/appwrite'
import { getSessionUser, verifySameOrigin } from '@/lib/tickets/auth'
import { TABLES, TICKET_DB_ID } from '@/lib/tickets/constants'
import { buildOtpVerificationEmail } from '@/lib/tickets/email-templates'
import { sendMail } from '@/lib/tickets/mailer'

const OTP_TTL_MS = 10 * 60 * 1000 // 10 minutes
const OTP_COOLDOWN_MS = 60 * 1000 // 60 seconds between resends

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

  const email = typeof body.email === 'string' ? body.email.trim().toLowerCase() : ''
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 180) {
    return NextResponse.json(
      { error: 'Please enter a valid email address.' },
      { status: 400 }
    )
  }

  if (user.notifyEnabled && user.notifyEmail?.toLowerCase() === email) {
    return NextResponse.json(
      { error: 'This email is already verified as your notification email.' },
      { status: 400 }
    )
  }

  const { tablesDB } = createAdminClient()
  const now = Date.now()

  // Enforce 60-second resend cooldown & clean up previous OTPs for this user
  const existing = await tablesDB.listRows({
    databaseId: TICKET_DB_ID,
    tableId: TABLES.notificationOtps,
    queries: [Query.equal('userId', user.id), Query.limit(10)],
  })

  for (const row of existing.rows) {
    const createdMs = row.createdAt ? Date.parse(String(row.createdAt)) : 0
    if (now - createdMs < OTP_COOLDOWN_MS) {
      const waitSec = Math.ceil((OTP_COOLDOWN_MS - (now - createdMs)) / 1000)
      return NextResponse.json(
        {
          error: `Please wait ${waitSec} second(s) before requesting another verification code.`,
          retryAfterSec: waitSec,
        },
        { status: 429 }
      )
    }
  }

  // Generate CSPRNG 6-digit OTP
  const code = String(crypto.randomInt(100000, 1000000))
  const codeHash = hashOtp(user.id, email, code)

  // Send email BEFORE saving OTP so failed mail config does not lock cooldown
  const emailContent = buildOtpVerificationEmail({
    recipientName: user.name,
    code,
  })
  const delivery = await sendMail({
    to: email,
    ...emailContent,
  })

  if (!delivery.ok) {
    return NextResponse.json(
      { error: delivery.error || 'Could not send verification email.' },
      { status: 502 }
    )
  }

  // Clear older OTP rows for this user
  for (const row of existing.rows) {
    try {
      await tablesDB.deleteRow({
        databaseId: TICKET_DB_ID,
        tableId: TABLES.notificationOtps,
        rowId: row.$id,
      })
    } catch {
      // Ignore cleanup error
    }
  }

  await tablesDB.createRow({
    databaseId: TICKET_DB_ID,
    tableId: TABLES.notificationOtps,
    rowId: ID.unique(),
    data: {
      userId: user.id,
      email,
      codeHash,
      expiresAt: new Date(now + OTP_TTL_MS).toISOString(),
      createdAt: new Date(now).toISOString(),
      attempts: 0,
    },
  })

  return NextResponse.json({ ok: true, email, expiresInSec: 600 })
}
