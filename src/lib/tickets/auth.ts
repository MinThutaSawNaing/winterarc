import crypto from 'node:crypto'
import { cookies } from 'next/headers'
import { NextRequest } from 'next/server'
import { ID, Query } from 'node-appwrite'
import { createAdminClient, createSessionClient } from '@/lib/appwrite'
import {
  RATE_LIMIT_LOCKOUT_MS,
  RATE_LIMIT_MAX_ATTEMPTS,
  RATE_LIMIT_WINDOW_MS,
  SESSION_COOKIE_MAX_AGE,
  SESSION_COOKIE_NAME,
  TABLES,
  TICKET_DB_ID,
} from './constants'
import type { TicketUser, UserRole } from './types'

export function getClientIp(request: NextRequest): string {
  const forwarded = request.headers.get('x-forwarded-for')
  if (forwarded) return forwarded.split(',')[0].trim()
  return (
    request.headers.get('x-nf-client-connection-ip') ||
    request.headers.get('x-real-ip') ||
    'unknown'
  )
}

/**
 * Basic CSRF / Origin protection for state-changing endpoints.
 */
export function verifySameOrigin(request: NextRequest): boolean {
  const origin = request.headers.get('origin')
  if (!origin) return true // Same-origin or non-browser client
  const host = request.headers.get('host')
  if (!host) return true
  try {
    const originHost = new URL(origin).host
    return originHost === host
  } catch {
    return false
  }
}

export function extractRoleFromLabels(labels: string[] = []): {
  role: UserRole | null
  isSupervisor: boolean
  isAdmin: boolean
} {
  const lower = labels.map((l) => l.toLowerCase())
  const isAdmin = lower.includes('admin')
  const isSupervisor = lower.includes('supervisor')
  if (lower.includes('engineer') || isSupervisor || isAdmin) {
    return { role: 'engineer', isSupervisor, isAdmin }
  }
  if (lower.includes('customer') || lower.includes('partner')) {
    return { role: 'customer', isSupervisor: false, isAdmin: false }
  }
  return { role: null, isSupervisor: false, isAdmin: false }
}

/**
 * Reads the HttpOnly session cookie and verifies it with Appwrite.
 */
export async function getSessionUser(): Promise<TicketUser | null> {
  const cookieStore = await cookies()
  const sessionSecret = cookieStore.get(SESSION_COOKIE_NAME)?.value
  if (!sessionSecret) return null

  try {
    const { account } = createSessionClient(sessionSecret)
    const user = await account.get()
    const { role, isSupervisor, isAdmin } = extractRoleFromLabels(user.labels)
    if (!role) return null
    const prefs = (user.prefs || {}) as Record<string, unknown>
    return {
      id: user.$id,
      name: user.name || user.email,
      email: user.email,
      role,
      isSupervisor,
      isAdmin,
      org: typeof prefs.org === 'string' ? prefs.org : '',
      notifyEmail: typeof prefs.notifyEmail === 'string' ? prefs.notifyEmail : '',
      notifyEnabled: Boolean(prefs.notifyEnabled && prefs.notifyEmail),
    }
  } catch {
    return null
  }
}

export function buildSessionCookieOptions() {
  return {
    name: SESSION_COOKIE_NAME,
    httpOnly: true,
    sameSite: 'lax' as const,
    secure: process.env.NODE_ENV === 'production',
    path: '/',
    maxAge: SESSION_COOKIE_MAX_AGE,
  }
}

function hashRateKey(raw: string): string {
  return crypto.createHash('sha256').update(raw.toLowerCase()).digest('hex')
}

export interface RateLimitStatus {
  allowed: boolean
  remaining: number
  retryAfterSec: number
}

async function getRateLimitRow(keyHash: string) {
  const { tablesDB } = createAdminClient()
  const res = await tablesDB.listRows({
    databaseId: TICKET_DB_ID,
    tableId: TABLES.rateLimits,
    queries: [Query.equal('keyHash', keyHash), Query.limit(1)],
  })
  return res.rows[0] || null
}

/**
 * Checks whether an IP or email is currently rate-limited / locked out.
 */
export async function checkLoginRateLimit(
  ip: string,
  email: string
): Promise<RateLimitStatus> {
  const now = Date.now()
  const keys = [hashRateKey(`ip:${ip}`), hashRateKey(`email:${email.trim()}`)]

  let minRemaining = RATE_LIMIT_MAX_ATTEMPTS
  let maxRetrySec = 0

  for (const keyHash of keys) {
    try {
      const row = await getRateLimitRow(keyHash)
      if (!row) continue

      const lockedUntil = row.lockedUntil ? Date.parse(String(row.lockedUntil)) : 0
      if (lockedUntil > now) {
        const retrySec = Math.ceil((lockedUntil - now) / 1000)
        maxRetrySec = Math.max(maxRetrySec, retrySec)
        minRemaining = 0
        continue
      }

      const windowStart = row.windowStart ? Date.parse(String(row.windowStart)) : 0
      if (now - windowStart <= RATE_LIMIT_WINDOW_MS) {
        const attempts = Number(row.attempts || 0)
        const rem = Math.max(0, RATE_LIMIT_MAX_ATTEMPTS - attempts)
        minRemaining = Math.min(minRemaining, rem)
      }
    } catch {
      // Fail open if rate limit table is temporarily unreachable
    }
  }

  return {
    allowed: maxRetrySec === 0,
    remaining: minRemaining,
    retryAfterSec: maxRetrySec,
  }
}

/**
 * Records a failed login attempt for both IP and email, locking out after max attempts.
 */
export async function recordFailedLogin(
  ip: string,
  email: string
): Promise<RateLimitStatus> {
  const { tablesDB } = createAdminClient()
  const now = Date.now()
  const nowIso = new Date(now).toISOString()
  const keys = [hashRateKey(`ip:${ip}`), hashRateKey(`email:${email.trim()}`)]

  let minRemaining = RATE_LIMIT_MAX_ATTEMPTS
  let maxRetrySec = 0

  for (const keyHash of keys) {
    try {
      const row = await getRateLimitRow(keyHash)
      if (!row) {
        await tablesDB.createRow({
          databaseId: TICKET_DB_ID,
          tableId: TABLES.rateLimits,
          rowId: ID.unique(),
          data: {
            keyHash,
            attempts: 1,
            windowStart: nowIso,
            lockedUntil: '',
          },
        })
        minRemaining = Math.min(minRemaining, RATE_LIMIT_MAX_ATTEMPTS - 1)
        continue
      }

      const windowStart = row.windowStart ? Date.parse(String(row.windowStart)) : 0
      const withinWindow = now - windowStart <= RATE_LIMIT_WINDOW_MS
      const nextAttempts = withinWindow ? Number(row.attempts || 0) + 1 : 1
      const nextWindowStart = withinWindow ? String(row.windowStart) : nowIso
      const isLocked = nextAttempts >= RATE_LIMIT_MAX_ATTEMPTS
      const lockedUntil = isLocked
        ? new Date(now + RATE_LIMIT_LOCKOUT_MS).toISOString()
        : ''

      await tablesDB.updateRow({
        databaseId: TICKET_DB_ID,
        tableId: TABLES.rateLimits,
        rowId: row.$id,
        data: {
          attempts: nextAttempts,
          windowStart: nextWindowStart,
          lockedUntil,
        },
      })

      if (isLocked) {
        minRemaining = 0
        maxRetrySec = Math.max(maxRetrySec, Math.ceil(RATE_LIMIT_LOCKOUT_MS / 1000))
      } else {
        minRemaining = Math.min(minRemaining, RATE_LIMIT_MAX_ATTEMPTS - nextAttempts)
      }
    } catch {
      // Ignore rate limit storage error
    }
  }

  return {
    allowed: maxRetrySec === 0,
    remaining: minRemaining,
    retryAfterSec: maxRetrySec,
  }
}

/**
 * Clears email rate limit on successful login.
 */
export async function clearEmailRateLimit(email: string): Promise<void> {
  try {
    const { tablesDB } = createAdminClient()
    const row = await getRateLimitRow(hashRateKey(`email:${email.trim()}`))
    if (row) {
      await tablesDB.deleteRow({
        databaseId: TICKET_DB_ID,
        tableId: TABLES.rateLimits,
        rowId: row.$id,
      })
    }
  } catch {
    // Ignore
  }
}
