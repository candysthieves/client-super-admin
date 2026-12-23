import type { ReadonlyURLSearchParams } from 'next/navigation'
import type { UserSortBy as GraphQLUserSortBy } from '@/shared/api/graphql/generated/graphql'
import { DEFAULT_PAGE, DEFAULT_PAGE_SIZE, SORT_DIRECTION_VALUES } from '@/shared/constants'
import { parseOneOf, parsePageSize, parsePositiveInteger, setQueryParam } from '@/shared/lib/utils'
import { SortDirection, UserSortBy } from '@/shared/types'
import type { SortState, UsersTableQuery, UserStatusFilter } from './types'
import {
  DEFAULT_USER_STATUS_FILTER,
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

const parseSortState = (searchParams: ReadonlyURLSearchParams): SortState => {
  const field = parseOneOf(USER_SORT_BY_VALUES, searchParams.get(USERS_TABLE_QUERY_PARAMS.sortBy))

  if (!field) return null

  const direction =
    parseOneOf(SORT_DIRECTION_VALUES, searchParams.get(USERS_TABLE_QUERY_PARAMS.sortDirection)) ??
    SortDirection.Asc

  return { field, direction }
}

export const parseUsersTableQuery = (searchParams: ReadonlyURLSearchParams): UsersTableQuery => {
  return {
    page: parsePositiveInteger(searchParams.get(USERS_TABLE_QUERY_PARAMS.page), DEFAULT_PAGE),
    pageSize: parsePageSize(searchParams.get(USERS_TABLE_QUERY_PARAMS.pageSize)),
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

  if (query.sort) {
    params.set(USERS_TABLE_QUERY_PARAMS.sortBy, query.sort.field)
    params.set(USERS_TABLE_QUERY_PARAMS.sortDirection, query.sort.direction)
  } else {
    params.delete(USERS_TABLE_QUERY_PARAMS.sortBy)
    params.delete(USERS_TABLE_QUERY_PARAMS.sortDirection)
  }

  const queryString = params.toString()

  return queryString ? `?${queryString}` : ''
}
