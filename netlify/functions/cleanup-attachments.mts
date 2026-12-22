import { Client, Query, Storage, TablesDB } from 'node-appwrite'

const DB_ID = 'ticketing_db'
const ATTACHMENTS_TABLE = 'ticket_attachments'
const BUCKET_ID = 'ticket_photos'

/**
 * Netlify Scheduled Function: runs daily at 00:00 UTC to delete
 * ticket photo attachments older than 3 days from Appwrite Storage.
 */
export default async function handler() {
  const endpoint = process.env.APPWRITE_ENDPOINT
  const projectId = process.env.APPWRITE_PROJECT_ID
  const apiKey = process.env.APPWRITE_API_KEY

  if (!endpoint || !projectId || !apiKey) {
    console.warn('[cleanup-attachments] Appwrite env vars missing; skipping.')
    return new Response('Skipped: missing env vars', { status: 200 })
  }

  const client = new Client()
    .setEndpoint(endpoint)
    .setProject(projectId)
    .setKey(apiKey)

  const tablesDB = new TablesDB(client)
  const storage = new Storage(client)
  const nowIso = new Date().toISOString()

  const expired = await tablesDB.listRows({
    databaseId: DB_ID,
    tableId: ATTACHMENTS_TABLE,
    queries: [
      Query.equal('deleted', false),
      Query.lessThanEqual('expiresAt', nowIso),
      Query.limit(100),
    ],
  })

  let deleted = 0
  for (const row of expired.rows) {
    const fileId = String(row.fileId)
    try {
      await storage.deleteFile(BUCKET_ID, fileId)
    } catch (err: unknown) {
      if ((err as { code?: number })?.code !== 404) continue
    }
    try {
      await tablesDB.updateRow({
        databaseId: DB_ID,
        tableId: ATTACHMENTS_TABLE,
        rowId: row.$id,
        data: { deleted: true },
      })
      deleted++
    } catch {
      // Continue cleaning remaining files
    }
  }

  console.log(`[cleanup-attachments] checked=${expired.rows.length} deleted=${deleted}`)
  return new Response(JSON.stringify({ ok: true, checked: expired.rows.length, deleted }), {
    status: 200,
    headers: { 'Content-Type': 'application/json' },
  })
}

export const config = {
  schedule: '0 0 * * *',
}
