export type UserRole = 'customer' | 'engineer'

export type TicketPriority = 'low' | 'mid' | 'high'

export type TicketStatus = 'open' | 'in_progress' | 'pending' | 'done' | 'closed'

export type TicketCategory =
  | 'technical'
  | 'bug'
  | 'feature'
  | 'account'
  | 'billing'
  | 'other'

export interface TicketUser {
  id: string
  name: string
  email: string
  role: UserRole
  isSupervisor: boolean
  isAdmin: boolean
  org: string
  notifyEmail?: string
  notifyEnabled?: boolean
}

export interface AttachmentMeta {
  fileId: string
  name: string
  mimeType?: string
  sizeBytes?: number
  expiresAt: string
  expired?: boolean
}

export interface TicketRecord {
  id: string
  ticketCode: string
  subject: string
  description: string
  category: TicketCategory
  priority: TicketPriority
  status: TicketStatus
  customerId: string
  customerName: string
  customerEmail: string
  customerOrg: string
  assigneeId: string
  assigneeName: string
  attachments: AttachmentMeta[]
  lastMessageAt: string
  lastMessageBy: 'customer' | 'engineer'
  messageCount: number
  closedAt: string
  createdAt: string
  updatedAt: string
}

export interface TicketMessageRecord {
  id: string
  ticketId: string
  authorId: string
  authorName: string
  authorRole: 'customer' | 'engineer' | 'system'
  body: string
  isInternal: boolean
  attachments: AttachmentMeta[]
  createdAt: string
}

export interface TicketStats {
  total: number
  open: number
  in_progress: number
  pending: number
  done: number
  closed: number
  highPriority: number
  unassigned: number
}
