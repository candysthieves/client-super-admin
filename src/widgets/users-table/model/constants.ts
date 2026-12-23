import type { UserStatusFilter } from './types'

export const DEFAULT_USER_STATUS_FILTER: UserStatusFilter = 'all'

export const USERS_TABLE_QUERY_PARAMS = {
  page: 'page',
  pageSize: 'pageSize',
  search: 'search',
  sortBy: 'sortBy',
  sortDirection: 'sortDirection',
  statusFilter: 'statusFilter',
} as const

export const USER_STATUS_FILTER_OPTIONS: Array<{ label: string; value: UserStatusFilter }> = [
  { label: 'Not selected', value: DEFAULT_USER_STATUS_FILTER },
  { label: 'Blocked', value: 'blocked' },
  { label: 'Not Blocked', value: 'notBlocked' },
]
