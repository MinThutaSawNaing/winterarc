export type SiteMediaSection = 'customer_photo' | 'customer_logo'

export interface SiteMediaItem {
  id: string
  section: SiteMediaSection
  title: string
  titleMy: string
  caption: string
  captionMy: string
  fileId: string
  imageUrl: string
  sortOrder: number
  active: boolean
  createdAt: string
}

export interface PublicSiteMediaPayload {
  customerPhotos: SiteMediaItem[]
  customerLogos: SiteMediaItem[]
}

export function mapSiteMediaRow(row: Record<string, unknown>): SiteMediaItem {
  return {
    id: String(row.$id || ''),
    section:
      row.section === 'customer_logo' ? 'customer_logo' : 'customer_photo',
    title: String(row.title || ''),
    titleMy: String(row.titleMy || ''),
    caption: String(row.caption || ''),
    captionMy: String(row.captionMy || ''),
    fileId: String(row.fileId || ''),
    imageUrl: String(row.imageUrl || ''),
    sortOrder: Number(row.sortOrder ?? 0),
    active: row.active !== false,
    createdAt: String(row.createdAt || row.$createdAt || ''),
  }
}

let cachedPromise: Promise<PublicSiteMediaPayload | null> | null = null

/**
 * Shared client-side fetch so Hero carousel and Customer logo strip
 * only issue one network call per page visit.
 */
export function fetchPublicSiteMedia(): Promise<PublicSiteMediaPayload | null> {
  if (!cachedPromise) {
    cachedPromise = fetch('/api/site-media', { cache: 'no-store' })
      .then((res) => (res.ok ? res.json() : null))
      .catch(() => null)
  }
  return cachedPromise
}
