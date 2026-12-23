import type { GetUserQuery } from '@/shared/api/graphql/generated/graphql'

export type Post = NonNullable<NonNullable<GetUserQuery['user']>['posts']>['items'][number]

import type { PostSortBy } from '@/shared/api/graphql/generated/graphql'
import type { SortDirection } from '@/shared/types'

export type UserPostsQuery = {
  page: number
  pageSize: number
  sortBy: PostSortBy
  sortDirection: SortDirection
}
