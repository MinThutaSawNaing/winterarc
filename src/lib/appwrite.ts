import { Account, Client, Storage, TablesDB, Users } from 'node-appwrite'

function getAppwriteConfig() {
  const endpoint = process.env.APPWRITE_ENDPOINT
  const projectId = process.env.APPWRITE_PROJECT_ID
  const apiKey = process.env.APPWRITE_API_KEY

  if (!endpoint || !projectId || !apiKey) {
    throw new Error(
      'Missing Appwrite environment variables: APPWRITE_ENDPOINT, APPWRITE_PROJECT_ID, and APPWRITE_API_KEY must be set.'
    )
  }

  return { endpoint, projectId, apiKey }
}

/**
 * Creates a server-side Appwrite admin client using the API key.
 * Only call this in Next.js Route Handlers, Server Actions, or server scripts.
 */
export function createAdminClient() {
  const { endpoint, projectId, apiKey } = getAppwriteConfig()
  const client = new Client()
    .setEndpoint(endpoint)
    .setProject(projectId)
    .setKey(apiKey)

  return {
    client,
    tablesDB: new TablesDB(client),
    storage: new Storage(client),
    users: new Users(client),
    account: new Account(client),
  }
}

/**
 * Creates a session-scoped Appwrite client for an authenticated user's session secret.
 */
export function createSessionClient(sessionSecret: string) {
  const { endpoint, projectId } = getAppwriteConfig()
  const client = new Client()
    .setEndpoint(endpoint)
    .setProject(projectId)
    .setSession(sessionSecret)

  return {
    client,
    account: new Account(client),
    tablesDB: new TablesDB(client),
    storage: new Storage(client),
  }
}
