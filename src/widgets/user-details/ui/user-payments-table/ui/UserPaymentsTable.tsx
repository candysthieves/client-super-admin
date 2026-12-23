'use client'

import { usePathname, useRouter, useSearchParams } from 'next/navigation'
import { useCallback, useEffect, useMemo } from 'react'
import { DEFAULT_PAGE } from '@/shared/constants'
import { SortDirection, UserPaymentsSortBy } from '@/shared/types'
import type {
  UserPaymentsSortState,
  UserPaymentsTableQuery,
} from '../../user-payments-table/model/types'
import { type UserTabProps } from '../../../../user-details/model'
import { USER_PAYMENTS_TABLE_QUERY_PARAMS } from '../model/constants'
import { createUserPaymentsTableQuery, parseUserPaymentsTableQuery } from '../model/url-query'
import { UserPaymentsTableContent } from './UserPaymentsTableContent'

export const UserPaymentsTable = ({ user }: UserTabProps) => {
  const router = useRouter()
  const pathname = usePathname()
  const searchParams = useSearchParams()
  const query = useMemo(() => parseUserPaymentsTableQuery(searchParams), [searchParams])

  const hasPayments = (user.payments?.totalCount ?? 0) > 0

  const sortBy = query.sort?.field ?? null
  const sortDirection = query.sort?.direction ?? null

  useEffect(() => {
    if (!hasPayments) return

    const currentPageSize = searchParams.get(USER_PAYMENTS_TABLE_QUERY_PARAMS.pageSize)
    const currentSortBy = searchParams.get(USER_PAYMENTS_TABLE_QUERY_PARAMS.sortBy)
    const currentSortDirection = searchParams.get(USER_PAYMENTS_TABLE_QUERY_PARAMS.sortDirection)

    if (
      currentPageSize === String(query.pageSize) &&
      currentSortBy === sortBy &&
      currentSortDirection === sortDirection
    ) {
      return
    }

    const params = new URLSearchParams(searchParams.toString())

    params.set(USER_PAYMENTS_TABLE_QUERY_PARAMS.pageSize, String(query.pageSize))

    if (query.sort) {
      params.set(USER_PAYMENTS_TABLE_QUERY_PARAMS.sortBy, query.sort.field)
      params.set(USER_PAYMENTS_TABLE_QUERY_PARAMS.sortDirection, query.sort.direction)
    } else {
      params.delete(USER_PAYMENTS_TABLE_QUERY_PARAMS.sortBy)
      params.delete(USER_PAYMENTS_TABLE_QUERY_PARAMS.sortDirection)
    }

    router.replace(`${pathname}?${params.toString()}`, { scroll: false })
  }, [
    hasPayments,
    pathname,
    query.pageSize,
    query.sort,
    router,
    searchParams,
    sortBy,
    sortDirection,
  ])

  const navigateToQuery = useCallback(
    (nextQuery: UserPaymentsTableQuery) => {
      router.push(`${pathname}${createUserPaymentsTableQuery(searchParams, nextQuery)}`, {
        scroll: false,
      })
    },
    [pathname, router, searchParams]
  )

  const handleSort = (field: UserPaymentsSortBy) => {
    let sort: UserPaymentsSortState = { field, direction: SortDirection.Asc }

    if (query.sort?.field === field) {
      sort =
        query.sort.direction === SortDirection.Asc ? { field, direction: SortDirection.Desc } : null
    }

    navigateToQuery({
      ...query,
      page: DEFAULT_PAGE,
      sort,
    })
  }

  const handlePageChange = (page: number) => {
    navigateToQuery({ ...query, page })
  }

  const handlePageSizeChange = (pageSize: number) => {
    navigateToQuery({ ...query, page: DEFAULT_PAGE, pageSize })
  }

  return (
    <UserPaymentsTableContent
      user={user}
      onPageChange={handlePageChange}
      onPageSizeChange={handlePageSizeChange}
      onSort={handleSort}
      query={query}
    />
  )
}
