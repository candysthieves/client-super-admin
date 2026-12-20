import type { ReadonlyURLSearchParams } from 'next/navigation'
import type { AdminPaymentSortBy as GraphQLAdminPaymentSortBy } from '@/shared/api/graphql/generated/graphql'
import {
  parsePageSize,
  parsePositiveInteger,
  parseSortState as parseSortStateBase,
  setQueryParam,
  setSortQueryParams,
} from '@/shared/lib'
import { AdminPaymentSortBy } from '@/shared/types'
import type { PaymentsTableQuery } from './types'
import {
  DEFAULT_PAYMENTS_PAGE,
  DEFAULT_PAYMENTS_PAGE_SIZE,
  PAYMENTS_PAGE_SIZE_OPTIONS,
  PAYMENTS_TABLE_QUERY_PARAMS,
} from './constants'

const PAYMENT_SORT_BY_VALUES: readonly GraphQLAdminPaymentSortBy[] =
  Object.values(AdminPaymentSortBy)

const parseSortState = (searchParams: ReadonlyURLSearchParams) => {
  return parseSortStateBase(searchParams, {
    directionKey: PAYMENTS_TABLE_QUERY_PARAMS.sortDirection,
    fieldKey: PAYMENTS_TABLE_QUERY_PARAMS.sortBy,
    values: PAYMENT_SORT_BY_VALUES,
  })
}

export const parsePaymentsTableQuery = (
  searchParams: ReadonlyURLSearchParams
): PaymentsTableQuery => {
  return {
    page: parsePositiveInteger(
      searchParams.get(PAYMENTS_TABLE_QUERY_PARAMS.page),
      DEFAULT_PAYMENTS_PAGE
    ),
    pageSize: parsePageSize(
      searchParams.get(PAYMENTS_TABLE_QUERY_PARAMS.pageSize),
      PAYMENTS_PAGE_SIZE_OPTIONS,
      DEFAULT_PAYMENTS_PAGE_SIZE
    ),
    search: searchParams.get(PAYMENTS_TABLE_QUERY_PARAMS.search) ?? '',
    sort: parseSortState(searchParams),
  }
}

export const createPaymentsTableQuery = (
  searchParams: ReadonlyURLSearchParams,
  query: PaymentsTableQuery
) => {
  const params = new URLSearchParams(searchParams.toString())

  setQueryParam(
    params,
    PAYMENTS_TABLE_QUERY_PARAMS.page,
    String(query.page),
    String(DEFAULT_PAYMENTS_PAGE)
  )
  setQueryParam(
    params,
    PAYMENTS_TABLE_QUERY_PARAMS.pageSize,
    String(query.pageSize),
    String(DEFAULT_PAYMENTS_PAGE_SIZE)
  )
  setQueryParam(params, PAYMENTS_TABLE_QUERY_PARAMS.search, query.search, '')
  setSortQueryParams(params, query.sort, {
    directionKey: PAYMENTS_TABLE_QUERY_PARAMS.sortDirection,
    fieldKey: PAYMENTS_TABLE_QUERY_PARAMS.sortBy,
  })

  const queryString = params.toString()

  return queryString ? `?${queryString}` : ''
}
