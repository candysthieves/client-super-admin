import type { ReadonlyURLSearchParams } from 'next/navigation'
import type { UserPaymentSortBy as GraphQLUserPaymentSortBy } from '@/shared/api/graphql/generated/graphql'
import { DEFAULT_PAGE, DEFAULT_PAGE_SIZE, SORT_DIRECTION_VALUES } from '@/shared/constants'
import { parseOneOf, parsePageSize, parsePositiveInteger, setQueryParam } from '@/shared/lib/utils'
import { SortDirection, UserPaymentsSortBy } from '@/shared/types'
import type { UserPaymentsSortState, UserPaymentsTableQuery } from './types'
import { USER_PAYMENTS_TABLE_QUERY_PARAMS } from './constants'

const USER_PAYMENTS_SORT_BY_VALUES: readonly GraphQLUserPaymentSortBy[] =
  Object.values(UserPaymentsSortBy)

const parseUserPaymentsSortState = (
  searchParams: ReadonlyURLSearchParams
): UserPaymentsSortState => {
  const field = parseOneOf(
    USER_PAYMENTS_SORT_BY_VALUES,
    searchParams.get(USER_PAYMENTS_TABLE_QUERY_PARAMS.sortBy)
  )

  if (!field) return null

  const direction =
    parseOneOf(
      SORT_DIRECTION_VALUES,
      searchParams.get(USER_PAYMENTS_TABLE_QUERY_PARAMS.sortDirection)
    ) ?? SortDirection.Asc

  return { field, direction }
}

export const parseUserPaymentsTableQuery = (
  searchParams: ReadonlyURLSearchParams
): UserPaymentsTableQuery => {
  return {
    page: parsePositiveInteger(
      searchParams.get(USER_PAYMENTS_TABLE_QUERY_PARAMS.page),
      DEFAULT_PAGE
    ),
    pageSize: parsePageSize(searchParams.get(USER_PAYMENTS_TABLE_QUERY_PARAMS.pageSize)),
    sort: parseUserPaymentsSortState(searchParams),
  }
}

export const createUserPaymentsTableQuery = (
  searchParams: ReadonlyURLSearchParams,
  query: UserPaymentsTableQuery
) => {
  const params = new URLSearchParams(searchParams.toString())

  setQueryParam(
    params,
    USER_PAYMENTS_TABLE_QUERY_PARAMS.page,
    String(query.page),
    String(DEFAULT_PAGE)
  )
  setQueryParam(
    params,
    USER_PAYMENTS_TABLE_QUERY_PARAMS.pageSize,
    String(query.pageSize),
    String(DEFAULT_PAGE_SIZE)
  )

  if (query.sort) {
    params.set(USER_PAYMENTS_TABLE_QUERY_PARAMS.sortBy, query.sort.field)
    params.set(USER_PAYMENTS_TABLE_QUERY_PARAMS.sortDirection, query.sort.direction)
  } else {
    params.delete(USER_PAYMENTS_TABLE_QUERY_PARAMS.sortBy)
    params.delete(USER_PAYMENTS_TABLE_QUERY_PARAMS.sortDirection)
  }

  const queryString = params.toString()

  return queryString ? `?${queryString}` : ''
}
