import type { PostSortBy } from '@/shared/api/graphql/generated/graphql'
import type { SortDirection } from '@/shared/types'

export type UserPostsQuery = {
  page: number
  pageSize: number
  sortBy: PostSortBy
  sortDirection: SortDirection
}

export type PostModalState = 'edit' | 'view'
