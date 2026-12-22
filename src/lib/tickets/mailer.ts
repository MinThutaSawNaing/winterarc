import nodemailer from 'nodemailer'
import { Query } from 'node-appwrite'
import { createAdminClient } from '@/lib/appwrite'
import { extractRoleFromLabels } from './auth'
import {
  buildNewTicketEmail,
  buildTicketReplyEmail,
  buildTicketStatusUpdateEmail,
} from './email-templates'

export interface MailPayload {
  to: string
  subject: string
  html: string
  text: string
}

export function isMailerConfigured(): boolean {
  return Boolean(
    process.env.RESEND_API_KEY ||
      (process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS)
  )
}

/**
 * Sends a transactional email using Resend HTTP API (preferred on Netlify)
 * or standard SMTP (Gmail / Google Workspace / Zoho / Brevo) via Nodemailer.
 */
export async function sendMail(payload: MailPayload): Promise<{ ok: boolean; error?: string }> {
  const from =
    process.env.NOTIFY_FROM_EMAIL ||
    process.env.SMTP_FROM ||
    process.env.SMTP_USER ||
    'Winter Arc Support <support@noreply.winterarc.asia>'

  // 1. Resend HTTP API
  if (process.env.RESEND_API_KEY) {
    try {
      const res = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from,
          to: [payload.to],
          subject: payload.subject,
          html: payload.html,
          text: payload.text,
        }),
      })
      if (!res.ok) {
        const errBody = await res.text()
        return { ok: false, error: `Email provider error (${res.status}): ${errBody.slice(0, 160)}` }
      }
      return { ok: true }
    } catch (err: unknown) {
      return { ok: false, error: (err as Error).message || 'Resend delivery failed.' }
    }
  }

  // 2. Standard SMTP via Nodemailer
  if (process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS) {
    try {
      const port = Number(process.env.SMTP_PORT || '587')
      const transporter = nodemailer.createTransport({
        host: process.env.SMTP_HOST,
        port,
        secure: port === 465,
        auth: {
          user: process.env.SMTP_USER,
          pass: process.env.SMTP_PASS,
        },
      })
      await transporter.sendMail({
        from,
        to: payload.to,
        subject: payload.subject,
        html: payload.html,
        text: payload.text,
      })
      return { ok: true }
    } catch (err: unknown) {
      return { ok: false, error: (err as Error).message || 'SMTP delivery failed.' }
    }
  }

  return {
    ok: false,
    error:
      'Email delivery is not configured yet. Set RESEND_API_KEY or SMTP_HOST/SMTP_USER/SMTP_PASS in environment variables.',
  }
}

async function getVerifiedNotificationEmail(userId: string): Promise<string | null> {
  if (!userId) return null
  try {
    const { users } = createAdminClient()
    const u = await users.get({ userId })
    const prefs = (u.prefs || {}) as Record<string, unknown>
    if (prefs.notifyEnabled && typeof prefs.notifyEmail === 'string' && prefs.notifyEmail.trim()) {
      return prefs.notifyEmail.trim()
    }
  } catch {
    // Ignore lookup failure
  }
  return null
}

async function getAllVerifiedEngineerEmails(): Promise<string[]> {
  try {
    const { users } = createAdminClient()
    const res = await users.list({ queries: [Query.limit(100)] })
    const emails: string[] = []
    for (const u of res.users) {
      const { role } = extractRoleFromLabels(u.labels)
      if (role !== 'engineer') continue
      const prefs = (u.prefs || {}) as Record<string, unknown>
      if (prefs.notifyEnabled && typeof prefs.notifyEmail === 'string' && prefs.notifyEmail.trim()) {
        emails.push(prefs.notifyEmail.trim())
      }
    }
    return [...new Set(emails)]
  } catch {
    return []
  }
}

export async function notifyEngineersOfNewTicket(params: {
  ticketCode: string
  subject: string
  priority: string
  category: string
  customerName: string
  customerOrg?: string
  description: string
}) {
  if (!isMailerConfigured()) return
  const recipients = await getAllVerifiedEngineerEmails()
  if (recipients.length === 0) return
  const email = buildNewTicketEmail(params)
  await Promise.allSettled(
    recipients.map((to) => sendMail({ to, ...email }))
  )
}

export async function notifyOnTicketReply(params: {
  ticketCode: string
  ticketSubject: string
  customerId: string
  assigneeId: string
  authorId: string
  authorName: string
  authorRole: 'customer' | 'engineer'
  isInternal: boolean
  replyBody: string
}) {
  if (!isMailerConfigured() || params.isInternal) return

  let recipients: string[] = []
  if (params.authorRole === 'engineer') {
    const custEmail = await getVerifiedNotificationEmail(params.customerId)
    if (custEmail) recipients = [custEmail]
  } else {
    if (params.assigneeId) {
      const engEmail = await getVerifiedNotificationEmail(params.assigneeId)
      if (engEmail) recipients = [engEmail]
    }
    if (recipients.length === 0) {
      recipients = await getAllVerifiedEngineerEmails()
    }
  }

  if (recipients.length === 0) return
  const email = buildTicketReplyEmail({
    ticketCode: params.ticketCode,
    ticketSubject: params.ticketSubject,
    authorName: params.authorName,
    authorRole: params.authorRole,
    replyBody: params.replyBody,
  })
  await Promise.allSettled(
    recipients.map((to) => sendMail({ to, ...email }))
  )
}

export async function notifyCustomerOfStatusUpdate(params: {
  ticketCode: string
  ticketSubject: string
  customerId: string
  updatedBy: string
  changes: string[]
}) {
  if (!isMailerConfigured() || params.changes.length === 0) return
  const custEmail = await getVerifiedNotificationEmail(params.customerId)
  if (!custEmail) return
  const email = buildTicketStatusUpdateEmail({
    ticketCode: params.ticketCode,
    ticketSubject: params.ticketSubject,
    updatedBy: params.updatedBy,
    changes: params.changes,
  })
  await sendMail({ to: custEmail, ...email }).catch(() => {})
}
