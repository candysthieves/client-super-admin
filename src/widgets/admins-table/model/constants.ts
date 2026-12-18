import { AdminPersonStatus } from '@/shared/types'
import type { AdminPersonFilterOption } from './types'

export const ADMIN_TABLE_COLUMN_COUNT = 6
export const DEFAULT_ADMIN_PAGE_SIZE = 8
export const ADMIN_TABLE_LOADING_MESSAGE = 'Loading...'
export const MODERATORS_LOAD_ERROR_MESSAGE = 'Failed to load moderators'
export const NO_MODERATORS_FOUND_MESSAGE = 'No moderators found'

export const ADMIN_FILTER_QUERY_PARAMETER = 'status'
export const ADMIN_PERSON_FILTER_OPTIONS: Array<AdminPersonFilterOption> = [
  {
    label: 'All',
    value: 'all',
  },
  {
    label: 'Admin',
    value: AdminPersonStatus.Admin,
  },
  {
    label: 'Moderator',
    value: AdminPersonStatus.Moderator,
  },
]
