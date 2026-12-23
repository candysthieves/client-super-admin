import { SortDirection } from '@/shared/types'

export const PROFILE_POSTS_PAGE_SIZE = 8

export const PROFILE_POSTS_TABLE_QUERY_PARAMS = {
  page: 'postsPage',
  pageSize: 'postsPageSize',
  sortBy: 'postsSortBy',
  sortDirection: 'postsSortDirection',
} as const

export const USER_POSTS_SORT_OPTIONS = [
  {
    label: 'Newest first',
    value: SortDirection.Desc,
  },
  {
    label: 'Oldest first',
    value: SortDirection.Asc,
  },
]
