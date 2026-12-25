import type { ReadonlyURLSearchParams } from 'next/navigation'
import type { UserSortBy as GraphQLUserSortBy } from '@/shared/api/graphql/generated/graphql'
import {
  parseOneOf,
  parsePageSize,
  parsePositiveInteger,
  parseSortState as parseSortStateBase,
  setQueryParam,
  setSortQueryParams,
} from '@/shared/lib'
import { UserSortBy } from '@/shared/types'
import type { UserStatusFilter, UsersTableQuery } from './types'
import {
  DEFAULT_PAGE,
  DEFAULT_PAGE_SIZE,
  DEFAULT_USER_STATUS_FILTER,
  PAGE_SIZE_OPTIONS,
  USER_STATUS_FILTER_OPTIONS,
  USERS_TABLE_QUERY_PARAMS,
} from './constants'

const USER_SORT_BY_VALUES: readonly GraphQLUserSortBy[] = Object.values(UserSortBy)
const USER_STATUS_FILTER_VALUES: readonly UserStatusFilter[] = USER_STATUS_FILTER_OPTIONS.map(
  option => option.value
)

export const parseUserStatusFilter = (value: null | string): UserStatusFilter => {
  return parseOneOf(USER_STATUS_FILTER_VALUES, value) ?? DEFAULT_USER_STATUS_FILTER
}

const parseSortState = (searchParams: ReadonlyURLSearchParams) => {
  return parseSortStateBase(searchParams, {
    directionKey: USERS_TABLE_QUERY_PARAMS.sortDirection,
    fieldKey: USERS_TABLE_QUERY_PARAMS.sortBy,
    values: USER_SORT_BY_VALUES,
  })
}

export const parseUsersTableQuery = (searchParams: ReadonlyURLSearchParams): UsersTableQuery => {
  return {
    page: parsePositiveInteger(searchParams.get(USERS_TABLE_QUERY_PARAMS.page), DEFAULT_PAGE),
    pageSize: parsePageSize(
      searchParams.get(USERS_TABLE_QUERY_PARAMS.pageSize),
      PAGE_SIZE_OPTIONS,
      DEFAULT_PAGE_SIZE
    ),
    search: searchParams.get(USERS_TABLE_QUERY_PARAMS.search) ?? '',
    sort: parseSortState(searchParams),
    statusFilter: parseUserStatusFilter(searchParams.get(USERS_TABLE_QUERY_PARAMS.statusFilter)),
  }
}

export const createUsersTableQuery = (
  searchParams: ReadonlyURLSearchParams,
  query: UsersTableQuery
) => {
  const params = new URLSearchParams(searchParams.toString())

  setQueryParam(params, USERS_TABLE_QUERY_PARAMS.page, String(query.page), String(DEFAULT_PAGE))
  setQueryParam(
    params,
    USERS_TABLE_QUERY_PARAMS.pageSize,
    String(query.pageSize),
    String(DEFAULT_PAGE_SIZE)
  )
  setQueryParam(
    params,
    USERS_TABLE_QUERY_PARAMS.statusFilter,
    query.statusFilter,
    DEFAULT_USER_STATUS_FILTER
  )
  setQueryParam(params, USERS_TABLE_QUERY_PARAMS.search, query.search, '')
  setSortQueryParams(params, query.sort, {
    directionKey: USERS_TABLE_QUERY_PARAMS.sortDirection,
    fieldKey: USERS_TABLE_QUERY_PARAMS.sortBy,
  })

  const queryString = params.toString()

  return queryString ? `?${queryString}` : ''
}
