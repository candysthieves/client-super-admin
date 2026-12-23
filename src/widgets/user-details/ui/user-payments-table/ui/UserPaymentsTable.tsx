'use client'

import { usePathname, useRouter, useSearchParams } from 'next/navigation'
import { Suspense, useCallback, useMemo } from 'react'
import { DEFAULT_PAGE } from '@/shared/constants'
import { SortDirection, UserPaymentsSortBy } from '@/shared/types'
import type {
  UserPaymentsSortState,
  UserPaymentsTableQuery,
} from '../../user-payments-table/model/types'
import { type UserTabProps } from '../../../../user-details/model'
import { createUserPaymentsTableQuery, parseUserPaymentsTableQuery } from '../model/url-query'
import { UserPaymentsTableContent } from './UserPaymentsTableContent'
import { UserPaymentsTableSkeleton } from './UserPaymentsTableSkeleton'

export const UserPaymentsTable = ({ user }: UserTabProps) => {
  const router = useRouter()
  const pathname = usePathname()
  const searchParams = useSearchParams()
  const query = useMemo(() => parseUserPaymentsTableQuery(searchParams), [searchParams])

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
    <>
      <Suspense fallback={<UserPaymentsTableSkeleton rowCount={query.pageSize} />}>
        <UserPaymentsTableContent
          user={user}
          onPageChange={handlePageChange}
          onPageSizeChange={handlePageSizeChange}
          onSort={handleSort}
          query={query}
        />
      </Suspense>
    </>
  )
}
