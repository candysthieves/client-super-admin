import { PostSortBy } from '@/shared/api/graphql/generated/graphql'
import { SortDirection } from '@/shared/types'

export const PROFILE_POSTS_PAGE_SIZE = 8
export const DEFAULT_USER_POSTS_SORT_BY: PostSortBy = 'CREATED_AT'
export const DEFAULT_USER_POSTS_SORT_DIRECTION = SortDirection.Desc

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

export const STANDARD_POST_MESSAGE_ALERT = "You don't have permission to access this post"

export const DEFAULT_USER_POSTS_SEARCH_PARAMS =
  `${PROFILE_POSTS_TABLE_QUERY_PARAMS.sortBy}=${DEFAULT_USER_POSTS_SORT_BY}` +
  `&${PROFILE_POSTS_TABLE_QUERY_PARAMS.sortDirection}=${DEFAULT_USER_POSTS_SORT_DIRECTION}`
