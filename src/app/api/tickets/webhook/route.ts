import crypto from 'node:crypto'
import { NextRequest, NextResponse } from 'next/server'
import { bumpSyncState } from '@/lib/tickets/sync'

/**
 * Appwrite Webhook Receiver.
 * Configure in Appwrite Console -> Webhooks pointing to:
 *   https://<your-domain>/api/tickets/webhook
 * Events:
 *   databases.ticketing_db.tables.tickets.rows.*
 *   databases.ticketing_db.tables.ticket_messages.rows.*
 *
 * Whenever Appwrite fires a webhook (even for edits done directly in Appwrite Console),
 * this endpoint bumps sync_state so all connected user/engineer dashboards auto-refresh.
 */
export async function POST(request: NextRequest) {
  const rawBody = await request.text()

  const webhookSecret = process.env.APPWRITE_WEBHOOK_SECRET
  if (webhookSecret) {
    const sigHeader = request.headers.get('x-appwrite-webhook-signature') || ''
    const customHeader = request.headers.get('x-webhook-secret') || ''

    // Appwrite signs webhook payload with HMAC-SHA1(url + rawBody, signatureKey) in base64
    const requestUrl = request.url
    const expectedHmac = crypto
      .createHmac('sha1', webhookSecret)
      .update(requestUrl + rawBody)
      .digest('base64')

    const validSignature =
      (sigHeader && sigHeader === expectedHmac) ||
      (customHeader && customHeader === webhookSecret)

    if (!validSignature) {
      return NextResponse.json({ error: 'Invalid webhook signature.' }, { status: 401 })
    }
  }

  let payload: Record<string, unknown> = {}
  try {
    payload = rawBody ? JSON.parse(rawBody) : {}
  } catch {
    return NextResponse.json({ error: 'Invalid JSON body.' }, { status: 400 })
  }

  const eventHeader = request.headers.get('x-appwrite-webhook-events') || 'webhook.event'
  const ticketId =
    typeof payload.ticketId === 'string'
      ? payload.ticketId
      : typeof payload.$id === 'string'
        ? payload.$id
        : ''

  const version = await bumpSyncState(ticketId, eventHeader)
  return NextResponse.json({ ok: true, version })
}
