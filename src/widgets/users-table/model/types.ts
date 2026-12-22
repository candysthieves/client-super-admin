import type { GetUsersQuery } from '@/shared/api/graphql/generated/graphql'
import type { SortDirection, UserSortBy } from '@/shared/types'

export type TableUser = GetUsersQuery['users']['items'][number]

export type UserStatusFilter = 'all' | 'blocked' | 'notBlocked'

export type SortState = null | {
  field: UserSortBy
  direction: SortDirection
}

export type UsersTableQuery = {
  page: number
  pageSize: number
  search: string
  sort: SortState
  statusFilter: UserStatusFilter
}

export type ActionHandlers = {
  onDeleteUser: (user: TableUser) => void
  onMoreInformation: (userId: string) => void
  onToggleBan: (user: TableUser) => void
  onToggleVerify: (user: TableUser) => void
}
