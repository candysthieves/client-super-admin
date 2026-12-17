import { AdminPersonStatus } from '@/shared/types'
import type { AdminPersonFilterOption } from './types'

export const DEFAULT_ADMIN_PAGE_SIZE = 8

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
