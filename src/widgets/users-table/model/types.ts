import type { User } from '@/entities/user'

export enum UserSortBy {
  CREATED_AT = 'createdAt',
  EMAIL = 'email',
  USERNAME = 'username',
}

export type SortDirection = 'asc' | 'desc'

export type UserStatusFilter = 'all' | 'blocked' | 'notBlocked'

export type SortState = null | {
  field: UserSortBy
  direction: SortDirection
}

export type UsersTableQuery = {
  sort: SortState
  statusFilter: UserStatusFilter
}

export type ActionHandlers = {
  onDeleteUser: (user: User) => void
  onMoreInformation: (userId: string) => void
  onToggleBan: (user: User) => void
}
