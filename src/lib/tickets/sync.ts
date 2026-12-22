import { Query } from 'node-appwrite'
import { createAdminClient } from '@/lib/appwrite'
import {
  DEFAULT_PHOTO_RETENTION_DAYS,
  PHOTO_BUCKET_ID,
  TABLES,
  TICKET_DB_ID,
  VALID_RETENTION_DAYS,
  type PhotoRetentionDays,
} from './constants'
import type { AttachmentMeta, TicketMessageRecord, TicketRecord } from './types'

export function parseAttachments(raw: unknown): AttachmentMeta[] {
  if (!raw || typeof raw !== 'string') return []
  try {
    const parsed = JSON.parse(raw)
    if (!Array.isArray(parsed)) return []
    const now = Date.now()
    return parsed
      .filter((item) => item && typeof item.fileId === 'string')
      .map((item) => {
        const expiresAt = String(item.expiresAt || '')
        const isExpired =
          Boolean(item.expired) || (expiresAt ? Date.parse(expiresAt) <= now : false)
        return {
          fileId: String(item.fileId),
          name: String(item.name || 'photo'),
          mimeType: item.mimeType ? String(item.mimeType) : undefined,
          sizeBytes: typeof item.sizeBytes === 'number' ? item.sizeBytes : undefined,
          expiresAt,
          expired: isExpired,
        }
      })
  } catch {
    return []
  }
}

export function mapTicketRow(row: Record<string, unknown>): TicketRecord {
  return {
    id: String(row.$id),
    ticketCode: String(row.ticketCode || ''),
    subject: String(row.subject || ''),
    description: String(row.description || ''),
    category: (row.category as TicketRecord['category']) || 'technical',
    priority: (row.priority as TicketRecord['priority']) || 'mid',
    status: (row.status as TicketRecord['status']) || 'open',
    customerId: String(row.customerId || ''),
    customerName: String(row.customerName || ''),
    customerEmail: String(row.customerEmail || ''),
    customerOrg: String(row.customerOrg || ''),
    assigneeId: String(row.assigneeId || ''),
    assigneeName: String(row.assigneeName || ''),
    attachments: parseAttachments(row.attachmentIds),
    lastMessageAt: String(row.lastMessageAt || row.$updatedAt || ''),
    lastMessageBy: (row.lastMessageBy as 'customer' | 'engineer') || 'customer',
    messageCount: Number(row.messageCount || 0),
    closedAt: String(row.closedAt || ''),
    createdAt: String(row.$createdAt || ''),
    updatedAt: String(row.$updatedAt || ''),
  }
}

export function mapMessageRow(row: Record<string, unknown>): TicketMessageRecord {
  return {
    id: String(row.$id),
    ticketId: String(row.ticketId || ''),
    authorId: String(row.authorId || ''),
    authorName: String(row.authorName || ''),
    authorRole: (row.authorRole as TicketMessageRecord['authorRole']) || 'customer',
    body: String(row.body || ''),
    isInternal: Boolean(row.isInternal),
    attachments: parseAttachments(row.attachmentIds),
    createdAt: String(row.createdAt || row.$createdAt || ''),
  }
}

/**
 * Bumps the lightweight global sync_state row so connected clients detect
 * updates immediately without reloading, and optionally dispatches an
 * outgoing webhook notification (Slack / Discord / Telegram / custom URL).
 */
export async function bumpSyncState(
  ticketId: string,
  eventType: string,
  webhookPayload?: Record<string, unknown>
): Promise<number> {
  const { tablesDB } = createAdminClient()
  const nowIso = new Date().toISOString()
  let nextVersion = Math.floor(Date.now() / 1000)

  try {
    const current = await tablesDB.getRow({
      databaseId: TICKET_DB_ID,
      tableId: TABLES.syncState,
      rowId: 'global',
    })
    nextVersion = Number(current.version || 0) + 1
    await tablesDB.updateRow({
      databaseId: TICKET_DB_ID,
      tableId: TABLES.syncState,
      rowId: 'global',
      data: {
        version: nextVersion,
        lastEventAt: nowIso,
        lastTicketId: ticketId,
        lastEventType: eventType,
      },
    })
  } catch {
    try {
      await tablesDB.createRow({
        databaseId: TICKET_DB_ID,
        tableId: TABLES.syncState,
        rowId: 'global',
        data: {
          version: nextVersion,
          lastEventAt: nowIso,
          lastTicketId: ticketId,
          lastEventType: eventType,
        },
      })
    } catch {
      // Ignore concurrent creation race
    }
  }

  // Optional outgoing webhook (e.g., Slack, Discord, or custom endpoint)
  const webhookUrl = process.env.TICKET_WEBHOOK_URL
  if (webhookUrl && webhookPayload) {
    fetch(webhookUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        event: eventType,
        ticketId,
        timestamp: nowIso,
        ...webhookPayload,
      }),
    }).catch(() => {
      // Non-blocking webhook delivery
    })
  }

  return nextVersion
}

export async function getSyncState() {
  const { tablesDB } = createAdminClient()
  try {
    const row = await tablesDB.getRow({
      databaseId: TICKET_DB_ID,
      tableId: TABLES.syncState,
      rowId: 'global',
    })
    const rawDays = Number(row.photoRetentionDays)
    const photoRetentionDays: PhotoRetentionDays = VALID_RETENTION_DAYS.includes(
      rawDays as PhotoRetentionDays
    )
      ? (rawDays as PhotoRetentionDays)
      : DEFAULT_PHOTO_RETENTION_DAYS
    return {
      version: Number(row.version || 1),
      lastEventAt: String(row.lastEventAt || ''),
      lastTicketId: String(row.lastTicketId || ''),
      lastEventType: String(row.lastEventType || ''),
      photoRetentionDays,
    }
  } catch {
    return {
      version: 1,
      lastEventAt: new Date().toISOString(),
      lastTicketId: '',
      lastEventType: 'init',
      photoRetentionDays: DEFAULT_PHOTO_RETENTION_DAYS,
    }
  }
}

export async function getPhotoRetentionDays(): Promise<PhotoRetentionDays> {
  const state = await getSyncState()
  return state.photoRetentionDays
}

export async function setPhotoRetentionDays(
  days: PhotoRetentionDays
): Promise<PhotoRetentionDays> {
  const { tablesDB } = createAdminClient()
  const state = await getSyncState()
  await tablesDB.updateRow({
    databaseId: TICKET_DB_ID,
    tableId: TABLES.syncState,
    rowId: 'global',
    data: {
      photoRetentionDays: days,
      version: state.version + 1,
      lastEventAt: new Date().toISOString(),
      lastEventType: 'settings.retention',
    },
  })
  return days
}

/**
 * Deletes all ticket photo attachments whose 3-day retention window has passed.
 */
export async function cleanupExpiredAttachments(): Promise<{
  checked: number
  deleted: number
}> {
  const { tablesDB, storage } = createAdminClient()
  const nowIso = new Date().toISOString()

  const expiredRows = await tablesDB.listRows({
    databaseId: TICKET_DB_ID,
    tableId: TABLES.attachments,
    queries: [
      Query.equal('deleted', false),
      Query.lessThanEqual('expiresAt', nowIso),
      Query.limit(100),
    ],
  })

  let deletedCount = 0
  for (const row of expiredRows.rows) {
    const fileId = String(row.fileId)
    try {
      await storage.deleteFile(PHOTO_BUCKET_ID, fileId)
    } catch (err: unknown) {
      const code = (err as { code?: number })?.code
      // 404 means file was already deleted
      if (code !== 404) continue
    }
    try {
      await tablesDB.updateRow({
        databaseId: TICKET_DB_ID,
        tableId: TABLES.attachments,
        rowId: row.$id,
        data: { deleted: true },
      })
      deletedCount++
    } catch {
      // Ignore individual row update error
    }
  }

  return { checked: expiredRows.rows.length, deleted: deletedCount }
}
