import type { ReadonlyURLSearchParams } from 'next/navigation'
import type { PostSortBy } from '@/shared/api/graphql/generated/graphql'
import { DEFAULT_PAGE, SORT_DIRECTION_VALUES } from '@/shared/constants'
import { parseOneOf, parsePageSize, parsePositiveInteger, setQueryParam } from '@/shared/lib/utils'
import { SortDirection } from '@/shared/types'
import type { UserPostsQuery } from './types'
import {
  DEFAULT_USER_POSTS_SORT_BY,
  DEFAULT_USER_POSTS_SORT_DIRECTION,
  PROFILE_POSTS_PAGE_SIZE,
  PROFILE_POSTS_TABLE_QUERY_PARAMS,
} from './constants'

const POST_SORT_BY_VALUES: readonly PostSortBy[] = [DEFAULT_USER_POSTS_SORT_BY]

const parsePostsPageSize = (value: null | string) =>
  value === null ? PROFILE_POSTS_PAGE_SIZE : parsePageSize(value)

export const parseUserPostsQuery = (searchParams: ReadonlyURLSearchParams): UserPostsQuery => ({
  page: parsePositiveInteger(searchParams.get(PROFILE_POSTS_TABLE_QUERY_PARAMS.page), DEFAULT_PAGE),
  pageSize: parsePostsPageSize(searchParams.get(PROFILE_POSTS_TABLE_QUERY_PARAMS.pageSize)),
  sortBy:
    parseOneOf(POST_SORT_BY_VALUES, searchParams.get(PROFILE_POSTS_TABLE_QUERY_PARAMS.sortBy)) ??
    DEFAULT_USER_POSTS_SORT_BY,
  sortDirection:
    parseOneOf(
      SORT_DIRECTION_VALUES,
      searchParams.get(PROFILE_POSTS_TABLE_QUERY_PARAMS.sortDirection)
    ) ?? DEFAULT_USER_POSTS_SORT_DIRECTION,
})

export const createUserPostsQuery = (
  searchParams: ReadonlyURLSearchParams,
  query: UserPostsQuery
) => {
  const params = new URLSearchParams(searchParams.toString())

  setQueryParam(
    params,
    PROFILE_POSTS_TABLE_QUERY_PARAMS.page,
    String(query.page),
    String(DEFAULT_PAGE)
  )

  params.set(PROFILE_POSTS_TABLE_QUERY_PARAMS.pageSize, String(query.pageSize))

  // Sort
  params.set(PROFILE_POSTS_TABLE_QUERY_PARAMS.sortBy, query.sortBy)
  params.set(PROFILE_POSTS_TABLE_QUERY_PARAMS.sortDirection, query.sortDirection)

  const queryString = params.toString()

  return queryString ? `?${queryString}` : ''
}
