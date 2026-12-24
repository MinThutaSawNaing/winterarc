import fs from 'node:fs'
import path from 'node:path'
import { Client, TablesDB, Storage, Users, ID } from 'node-appwrite'

// Load .env.local
const envPath = path.resolve(process.cwd(), '.env.local')
if (fs.existsSync(envPath)) {
  for (const line of fs.readFileSync(envPath, 'utf8').split(/\r?\n/)) {
    const match = line.match(/^([^#=]+)=(.*)$/)
    if (match && !process.env[match[1].trim()]) {
      process.env[match[1].trim()] = match[2].trim()
    }
  }
}

const endpoint = process.env.APPWRITE_ENDPOINT
const projectId = process.env.APPWRITE_PROJECT_ID
const apiKey = process.env.APPWRITE_API_KEY

if (!endpoint || !projectId || !apiKey) {
  console.error('Missing APPWRITE_ENDPOINT, APPWRITE_PROJECT_ID, or APPWRITE_API_KEY in .env.local')
  process.exit(1)
}

const client = new Client().setEndpoint(endpoint).setProject(projectId).setKey(apiKey)
const tablesDB = new TablesDB(client)
const storage = new Storage(client)
const users = new Users(client)

const DB_ID = 'ticketing_db'
const BUCKET_ID = 'ticket_photos'

async function ignoreAlreadyExists(label, fn) {
  try {
    const res = await fn()
    console.log(`  [created] ${label}`)
    return res
  } catch (err) {
    if (err?.code === 409) {
      console.log(`  [exists]  ${label}`)
      return null
    }
    throw err
  }
}

async function waitForColumns(tableId, expectedKeys) {
  for (let attempt = 0; attempt < 30; attempt++) {
    const tbl = await tablesDB.getTable({ databaseId: DB_ID, tableId })
    const cols = tbl.columns || []
    const ready = expectedKeys.every((key) => {
      const col = cols.find((c) => c.key === key)
      return col && col.status === 'available'
    })
    if (ready) return
    await new Promise((r) => setTimeout(r, 1000))
  }
  console.warn(`  [warn] Timed out waiting for columns on ${tableId}`)
}

async function main() {
  console.log('1. Checking database...')
  try {
    await tablesDB.get({ databaseId: DB_ID })
    console.log(`  [exists]  database:${DB_ID}`)
  } catch {
    await tablesDB.create({ databaseId: DB_ID, name: 'Winter Arc Ticketing' })
    console.log(`  [created] database:${DB_ID}`)
  }

  console.log('2. Creating tables & columns...')

  // --- tickets ---
  await ignoreAlreadyExists('table:tickets', () =>
    tablesDB.createTable({ databaseId: DB_ID, tableId: 'tickets', name: 'Tickets' })
  )
  const ticketStrCols = [
    ['ticketCode', 24, true, undefined],
    ['subject', 200, true, undefined],
    ['description', 5000, true, undefined],
    ['category', 40, true, undefined],
    ['priority', 16, true, undefined],
    ['status', 24, true, undefined],
    ['customerId', 64, true, undefined],
    ['customerName', 120, true, undefined],
    ['customerEmail', 180, true, undefined],
    ['customerOrg', 120, false, ''],
    ['assigneeId', 64, false, ''],
    ['assigneeName', 120, false, ''],
    ['attachmentIds', 2000, false, '[]'],
    ['lastMessageAt', 40, true, undefined],
    ['lastMessageBy', 24, true, undefined],
    ['closedAt', 40, false, ''],
  ]
  for (const [key, size, required, xdefault] of ticketStrCols) {
    await ignoreAlreadyExists(`tickets.${key}`, () =>
      tablesDB.createStringColumn(DB_ID, 'tickets', key, size, required, xdefault)
    )
  }
  await ignoreAlreadyExists('tickets.messageCount', () =>
    tablesDB.createIntegerColumn(DB_ID, 'tickets', 'messageCount', false, 0, 100000, 0)
  )

  // --- ticket_messages ---
  await ignoreAlreadyExists('table:ticket_messages', () =>
    tablesDB.createTable({ databaseId: DB_ID, tableId: 'ticket_messages', name: 'Ticket Messages' })
  )
  const msgStrCols = [
    ['ticketId', 64, true, undefined],
    ['authorId', 64, true, undefined],
    ['authorName', 120, true, undefined],
    ['authorRole', 24, true, undefined],
    ['body', 5000, true, undefined],
    ['attachmentIds', 2000, false, '[]'],
    ['createdAt', 40, true, undefined],
  ]
  for (const [key, size, required, xdefault] of msgStrCols) {
    await ignoreAlreadyExists(`ticket_messages.${key}`, () =>
      tablesDB.createStringColumn(DB_ID, 'ticket_messages', key, size, required, xdefault)
    )
  }
  await ignoreAlreadyExists('ticket_messages.isInternal', () =>
    tablesDB.createBooleanColumn(DB_ID, 'ticket_messages', 'isInternal', false, false)
  )

  // --- ticket_attachments ---
  await ignoreAlreadyExists('table:ticket_attachments', () =>
    tablesDB.createTable({ databaseId: DB_ID, tableId: 'ticket_attachments', name: 'Ticket Attachments' })
  )
  const attStrCols = [
    ['fileId', 64, true, undefined],
    ['ticketId', 64, false, ''],
    ['uploadedBy', 64, true, undefined],
    ['fileName', 200, true, undefined],
    ['mimeType', 80, true, undefined],
    ['expiresAt', 40, true, undefined],
  ]
  for (const [key, size, required, xdefault] of attStrCols) {
    await ignoreAlreadyExists(`ticket_attachments.${key}`, () =>
      tablesDB.createStringColumn(DB_ID, 'ticket_attachments', key, size, required, xdefault)
    )
  }
  await ignoreAlreadyExists('ticket_attachments.sizeBytes', () =>
    tablesDB.createIntegerColumn(DB_ID, 'ticket_attachments', 'sizeBytes', true, 0, 20000000)
  )
  await ignoreAlreadyExists('ticket_attachments.deleted', () =>
    tablesDB.createBooleanColumn(DB_ID, 'ticket_attachments', 'deleted', false, false)
  )

  // --- login_rate_limits ---
  await ignoreAlreadyExists('table:login_rate_limits', () =>
    tablesDB.createTable({ databaseId: DB_ID, tableId: 'login_rate_limits', name: 'Login Rate Limits' })
  )
  await ignoreAlreadyExists('login_rate_limits.keyHash', () =>
    tablesDB.createStringColumn(DB_ID, 'login_rate_limits', 'keyHash', 80, true)
  )
  await ignoreAlreadyExists('login_rate_limits.attempts', () =>
    tablesDB.createIntegerColumn(DB_ID, 'login_rate_limits', 'attempts', true, 0, 10000)
  )
  await ignoreAlreadyExists('login_rate_limits.windowStart', () =>
    tablesDB.createStringColumn(DB_ID, 'login_rate_limits', 'windowStart', 40, true)
  )
  await ignoreAlreadyExists('login_rate_limits.lockedUntil', () =>
    tablesDB.createStringColumn(DB_ID, 'login_rate_limits', 'lockedUntil', 40, false, '')
  )

  // --- sync_state ---
  await ignoreAlreadyExists('table:sync_state', () =>
    tablesDB.createTable({ databaseId: DB_ID, tableId: 'sync_state', name: 'Realtime Sync State' })
  )
  await ignoreAlreadyExists('sync_state.version', () =>
    tablesDB.createIntegerColumn(DB_ID, 'sync_state', 'version', true, 0, 2147483647)
  )
  await ignoreAlreadyExists('sync_state.lastEventAt', () =>
    tablesDB.createStringColumn(DB_ID, 'sync_state', 'lastEventAt', 40, true)
  )
  await ignoreAlreadyExists('sync_state.lastTicketId', () =>
    tablesDB.createStringColumn(DB_ID, 'sync_state', 'lastTicketId', 64, false, '')
  )
  await ignoreAlreadyExists('sync_state.lastEventType', () =>
    tablesDB.createStringColumn(DB_ID, 'sync_state', 'lastEventType', 40, false, '')
  )
  await ignoreAlreadyExists('sync_state.photoRetentionDays', () =>
    tablesDB.createIntegerColumn(DB_ID, 'sync_state', 'photoRetentionDays', false, 1, 365, 3)
  )

  // --- site_media (Dynamic Customer Photos & Logos) ---
  await ignoreAlreadyExists('table:site_media', () =>
    tablesDB.createTable({ databaseId: DB_ID, tableId: 'site_media', name: 'Website Media' })
  )
  const mediaStrCols = [
    ['section', 40, true, undefined],
    ['title', 160, true, undefined],
    ['titleMy', 160, false, ''],
    ['caption', 240, false, ''],
    ['captionMy', 240, false, ''],
    ['fileId', 64, false, ''],
    ['imageUrl', 500, true, undefined],
    ['createdAt', 40, true, undefined],
  ]
  for (const [key, size, required, xdefault] of mediaStrCols) {
    await ignoreAlreadyExists(`site_media.${key}`, () =>
      tablesDB.createStringColumn(DB_ID, 'site_media', key, size, required, xdefault)
    )
  }
  await ignoreAlreadyExists('site_media.sortOrder', () =>
    tablesDB.createIntegerColumn(DB_ID, 'site_media', 'sortOrder', false, 0, 10000, 0)
  )
  await ignoreAlreadyExists('site_media.active', () =>
    tablesDB.createBooleanColumn(DB_ID, 'site_media', 'active', false, true)
  )

  // --- event_banners (Dynamic Rolling Event Banners) ---
  await ignoreAlreadyExists('table:event_banners', () =>
    tablesDB.createTable({ databaseId: DB_ID, tableId: 'event_banners', name: 'Event Banners' })
  )
  const bannerStrCols = [
    ['name', 120, true, undefined],
    ['text', 500, true, undefined],
    ['textMy', 500, false, ''],
    ['bgColor', 24, false, '#0B1220'],
    ['textColor', 24, false, '#67E8F9'],
    ['pixelFont', 24, false, 'press_start'],
    ['iconFileId', 64, false, ''],
    ['iconUrl', 500, false, ''],
    ['linkUrl', 300, false, ''],
    ['createdAt', 40, true, undefined],
  ]
  for (const [key, size, required, xdefault] of bannerStrCols) {
    await ignoreAlreadyExists(`event_banners.${key}`, () =>
      tablesDB.createStringColumn(DB_ID, 'event_banners', key, size, required, xdefault)
    )
  }
  await ignoreAlreadyExists('event_banners.speedSeconds', () =>
    tablesDB.createIntegerColumn(DB_ID, 'event_banners', 'speedSeconds', false, 5, 60, 22)
  )
  await ignoreAlreadyExists('event_banners.active', () =>
    tablesDB.createBooleanColumn(DB_ID, 'event_banners', 'active', false, false)
  )

  console.log('3. Waiting for columns to become available...')
  await Promise.all([
    waitForColumns('tickets', ['ticketCode', 'customerId', 'status', 'priority', 'assigneeId', 'lastMessageAt']),
    waitForColumns('ticket_messages', ['ticketId', 'createdAt']),
    waitForColumns('ticket_attachments', ['fileId', 'expiresAt', 'deleted', 'ticketId']),
    waitForColumns('login_rate_limits', ['keyHash']),
    waitForColumns('sync_state', ['version', 'lastEventAt']),
    waitForColumns('site_media', ['section', 'title', 'imageUrl', 'sortOrder', 'active']),
    waitForColumns('event_banners', ['name', 'text', 'bgColor', 'textColor', 'pixelFont', 'active']),
  ])

  console.log('4. Creating indexes...')
  await ignoreAlreadyExists('idx_tickets_code', () =>
    tablesDB.createIndex(DB_ID, 'tickets', 'idx_tickets_code', 'unique', ['ticketCode'])
  )
  await ignoreAlreadyExists('idx_tickets_customer', () =>
    tablesDB.createIndex(DB_ID, 'tickets', 'idx_tickets_customer', 'key', ['customerId'])
  )
  await ignoreAlreadyExists('idx_tickets_status', () =>
    tablesDB.createIndex(DB_ID, 'tickets', 'idx_tickets_status', 'key', ['status'])
  )
  await ignoreAlreadyExists('idx_tickets_priority', () =>
    tablesDB.createIndex(DB_ID, 'tickets', 'idx_tickets_priority', 'key', ['priority'])
  )
  await ignoreAlreadyExists('idx_tickets_lastMessageAt', () =>
    tablesDB.createIndex(DB_ID, 'tickets', 'idx_tickets_lastMessageAt', 'key', ['lastMessageAt'], ['DESC'])
  )
  await ignoreAlreadyExists('idx_messages_ticket', () =>
    tablesDB.createIndex(DB_ID, 'ticket_messages', 'idx_messages_ticket', 'key', ['ticketId', 'createdAt'])
  )
  await ignoreAlreadyExists('idx_attachments_fileId', () =>
    tablesDB.createIndex(DB_ID, 'ticket_attachments', 'idx_attachments_fileId', 'unique', ['fileId'])
  )
  await ignoreAlreadyExists('idx_attachments_expiry', () =>
    tablesDB.createIndex(DB_ID, 'ticket_attachments', 'idx_attachments_expiry', 'key', ['deleted', 'expiresAt'])
  )
  await ignoreAlreadyExists('idx_ratelimit_key', () =>
    tablesDB.createIndex(DB_ID, 'login_rate_limits', 'idx_ratelimit_key', 'unique', ['keyHash'])
  )
  await ignoreAlreadyExists('idx_site_media_section', () =>
    tablesDB.createIndex(DB_ID, 'site_media', 'idx_site_media_section', 'key', ['section', 'sortOrder'])
  )

  console.log('5. Creating sync_state singleton row...')
  await ignoreAlreadyExists('sync_state:global', () =>
    tablesDB.createRow({
      databaseId: DB_ID,
      tableId: 'sync_state',
      rowId: 'global',
      data: {
        version: 1,
        lastEventAt: new Date().toISOString(),
        lastTicketId: '',
        lastEventType: 'init',
      },
    })
  )

  console.log('6. Ensuring photo storage bucket...')
  try {
    await storage.getBucket({ bucketId: BUCKET_ID })
    console.log(`  [exists]  bucket:${BUCKET_ID}`)
  } catch {
    await storage.createBucket(
      BUCKET_ID,
      'Ticket & Website Photos',
      [],
      false,
      true,
      5 * 1024 * 1024,
      ['jpg', 'jpeg', 'png', 'webp', 'gif']
    )
    console.log(`  [created] bucket:${BUCKET_ID}`)
  }

  console.log('6b. Seeding existing customer photos & logos into site_media (if empty)...')
  const existingMedia = await tablesDB.listRows({ databaseId: DB_ID, tableId: 'site_media' })
  if (existingMedia.total === 0) {
    const nowIso = new Date().toISOString()
    const seedItems = [
      // Customer Photos (Hero 3D Carousel)
      {
        section: 'customer_photo',
        title: 'My Dentist',
        titleMy: 'My Dentist',
        caption: 'Premium Dental Center',
        captionMy: 'Premium Dental Center',
        imageUrl: '/images/customers/my-dentist-partnership.png',
        sortOrder: 0,
      },
      {
        section: 'customer_photo',
        title: 'Client Success',
        titleMy: 'Client အောင်မြင်မှု',
        caption: 'Trusted delivery partnership',
        captionMy: 'ယုံကြည်စိတ်ချရတဲ့ မိတ်ဖက်ပူးပေါင်းမှု',
        imageUrl: '/images/customers/client-handshake.png',
        sortOrder: 1,
      },
      {
        section: 'customer_photo',
        title: 'Unity Fitness',
        titleMy: 'Unity Fitness',
        caption: 'Certificate of delivery',
        captionMy: 'ပရောဂျက်ပြီးစီးမှု အသိအမှတ်ပြုလက်မှတ်',
        imageUrl: '/images/customers/unity-fitness-certificate.png',
        sortOrder: 2,
      },
      {
        section: 'customer_photo',
        title: 'Leox Group',
        titleMy: 'Leox Group',
        caption: 'Partnership handshake',
        captionMy: 'မိတ်ဖက်ပူးပေါင်းမှု လက်ဆွဲနှုတ်ဆက်ခြင်း',
        imageUrl: '/images/customers/leox-group-partnership.jpg',
        sortOrder: 3,
      },
      {
        section: 'customer_photo',
        title: 'ACT Dental Center',
        titleMy: 'ACT Dental Center',
        caption: 'Clinic partnership visit',
        captionMy: 'မိတ်ဖက်ဆေးခန်းသို့ သွားရောက်တွေ့ဆုံခြင်း',
        imageUrl: '/images/customers/act-dental-center-visit.jpg',
        sortOrder: 4,
      },
      // Customer Logos (Trusted By Strip)
      { section: 'customer_logo', title: 'My Dentist', titleMy: 'My Dentist', caption: '', captionMy: '', imageUrl: '/images/clients/1777363222508040.png', sortOrder: 0 },
      { section: 'customer_logo', title: 'Partner Brand', titleMy: 'Partner Brand', caption: '', captionMy: '', imageUrl: '/images/clients/1777363339466601.png', sortOrder: 1 },
      { section: 'customer_logo', title: 'Flex', titleMy: 'Flex', caption: '', captionMy: '', imageUrl: '/images/clients/Flex.png', sortOrder: 2 },
      { section: 'customer_logo', title: 'NCC', titleMy: 'NCC', caption: '', captionMy: '', imageUrl: '/images/clients/NCC.jpg', sortOrder: 3 },
      { section: 'customer_logo', title: 'Unity Fitness', titleMy: 'Unity Fitness', caption: '', captionMy: '', imageUrl: '/images/clients/Unity.jpg', sortOrder: 4 },
      { section: 'customer_logo', title: 'Leox Group', titleMy: 'Leox Group', caption: '', captionMy: '', imageUrl: '/images/clients/leox-group.png', sortOrder: 5 },
      { section: 'customer_logo', title: 'K&K Dental Care', titleMy: 'K&K Dental Care', caption: '', captionMy: '', imageUrl: '/images/clients/kk-dental-care.png', sortOrder: 6 },
    ]
    for (const item of seedItems) {
      await tablesDB.createRow({
        databaseId: DB_ID,
        tableId: 'site_media',
        rowId: ID.unique(),
        data: {
          ...item,
          fileId: '',
          active: true,
          createdAt: nowIso,
        },
      })
    }
    console.log(`  [seeded]  ${seedItems.length} existing customer photos & logos.`)
  } else {
    console.log(`  [skip]    site_media already has ${existingMedia.total} item(s).`)
  }

  console.log('7. Seeding initial engineer & customer accounts (if none exist)...')
  const existingUsers = await users.list()
  if (existingUsers.total === 0) {
    const eng = await users.create(
      ID.unique(),
      'engineer@winterarc.mm',
      undefined,
      'WinterArc@Eng2026!',
      'Lead Support Engineer'
    )
    await users.updateLabels(eng.$id, ['engineer', 'admin'])
    await users.updatePrefs(eng.$id, { org: 'Winter Arc Myanmar', role: 'engineer' })
    console.log('  [seeded] Support Engineer: engineer@winterarc.mm / WinterArc@Eng2026!')

    const cust = await users.create(
      ID.unique(),
      'partner@example.com',
      undefined,
      'WinterArc@Cust2026!',
      'Demo Partner'
    )
    await users.updateLabels(cust.$id, ['customer'])
    await users.updatePrefs(cust.$id, { org: 'Demo Partner Co.', role: 'customer' })
    console.log('  [seeded] Customer & Partner: partner@example.com / WinterArc@Cust2026!')
  } else {
    console.log(`  [skip]   ${existingUsers.total} user(s) already exist.`)
  }

  console.log('\nAppwrite setup complete!')
}

main().catch((err) => {
  console.error('Setup failed:', err)
  process.exit(1)
})
