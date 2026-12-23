import type { ReadonlyURLSearchParams } from 'next/navigation'
import type { PostSortBy } from '@/shared/api/graphql/generated/graphql'
import { DEFAULT_PAGE, SORT_DIRECTION_VALUES } from '@/shared/constants'
import { parseOneOf, parsePageSize, parsePositiveInteger, setQueryParam } from '@/shared/lib/utils'
import { SortDirection } from '@/shared/types'
import type { UserPostsQuery } from './types'
import { PROFILE_POSTS_PAGE_SIZE, PROFILE_POSTS_TABLE_QUERY_PARAMS } from './constants'

const POST_SORT_BY_VALUES: readonly PostSortBy[] = ['CREATED_AT']

const parsePostsPageSize = (value: null | string) =>
  value === null ? PROFILE_POSTS_PAGE_SIZE : parsePageSize(value)

export const parseUserPostsQuery = (searchParams: ReadonlyURLSearchParams): UserPostsQuery => ({
  page: parsePositiveInteger(searchParams.get(PROFILE_POSTS_TABLE_QUERY_PARAMS.page), DEFAULT_PAGE),
  pageSize: parsePostsPageSize(searchParams.get(PROFILE_POSTS_TABLE_QUERY_PARAMS.pageSize)),
  sortBy:
    parseOneOf(POST_SORT_BY_VALUES, searchParams.get(PROFILE_POSTS_TABLE_QUERY_PARAMS.sortBy)) ??
    'CREATED_AT',
  sortDirection:
    parseOneOf(
      SORT_DIRECTION_VALUES,
      searchParams.get(PROFILE_POSTS_TABLE_QUERY_PARAMS.sortDirection)
    ) ?? SortDirection.Desc,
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

  setQueryParam(
    params,
    PROFILE_POSTS_TABLE_QUERY_PARAMS.pageSize,
    String(query.pageSize),
    String(PROFILE_POSTS_PAGE_SIZE)
  )

  setQueryParam(params, PROFILE_POSTS_TABLE_QUERY_PARAMS.sortBy, query.sortBy, 'CREATED_AT')

  setQueryParam(
    params,
    PROFILE_POSTS_TABLE_QUERY_PARAMS.sortDirection,
    query.sortDirection,
    SortDirection.Desc
  )

  const queryString = params.toString()

  return queryString ? `?${queryString}` : ''
}
