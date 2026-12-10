import type { User } from '@/entities/user'

export type UserStatusFilter = 'all' | 'blocked' | 'notBlocked'

export type SortField = 'createdAt' | 'email' | 'username'
export type SortDirection = 'asc' | 'desc'
export type SortState = null | {
  field: SortField
  direction: SortDirection
}

export type ActionHandlers = {
  onDeleteUser: (user: User) => void
  onMoreInformation: (userId: string) => void
  onToggleBan: (user: User) => void
}
