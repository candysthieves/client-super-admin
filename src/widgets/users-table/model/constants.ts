import type { UserStatusFilter } from './types'

export const DEFAULT_PAGE = 1
export const DEFAULT_PAGE_SIZE = 8
export const PAGE_SIZE_OPTIONS = [8, 16, 24]

export const USER_STATUS_FILTER_OPTIONS: Array<{ label: string; value: UserStatusFilter }> = [
  { label: 'Not selected', value: 'all' },
  { label: 'Blocked', value: 'blocked' },
  { label: 'Not Blocked', value: 'notBlocked' },
]
