'use client'

import { Checkbox } from '@candy.thieves/ui-kit-lumos'
import { usePathname, useRouter, useSearchParams } from 'next/navigation'
import { useCallback, useEffect, useMemo, useState } from 'react'
import { getNextSortState } from '@/shared/lib'
import { useDebounce } from '@/shared/lib/hooks'
import { Search } from '@/shared/ui'
import type { PaymentsTableQuery } from '../model/types'
import { DEFAULT_PAYMENTS_PAGE } from '../model/constants'
import { createPaymentsTableQuery, parsePaymentsTableQuery } from '../model/url-query'
import s from './PaymentsTable.module.scss'
import { PaymentsTableContent } from './PaymentsTableContent'

export const PaymentsTable = () => {
  const router = useRouter()
  const pathname = usePathname()
  const searchParams = useSearchParams()
  const query = useMemo(() => parsePaymentsTableQuery(searchParams), [searchParams])
  const [searchValue, setSearchValue] = useState(query.search)
  const [autoUpdate, setAutoUpdate] = useState(true)
  const debouncedSearchValue = useDebounce(searchValue)

  const navigateToQuery = useCallback(
    (nextQuery: PaymentsTableQuery) => {
      router.push(`${pathname}${createPaymentsTableQuery(searchParams, nextQuery)}`, {
        scroll: false,
      })
    },
    [pathname, router, searchParams]
  )

  useEffect(() => {
    if (debouncedSearchValue === query.search) return

    navigateToQuery({ ...query, page: DEFAULT_PAYMENTS_PAGE, search: debouncedSearchValue })
  }, [debouncedSearchValue, navigateToQuery, query])

  const handleSort = (field: NonNullable<PaymentsTableQuery['sort']>['field']) => {
    navigateToQuery({
      ...query,
      page: DEFAULT_PAYMENTS_PAGE,
      sort: getNextSortState(query.sort, field),
    })
  }

  const handlePageChange = (page: number) => {
    navigateToQuery({ ...query, page })
  }

  const handlePageSizeChange = (pageSize: number) => {
    navigateToQuery({ ...query, page: DEFAULT_PAYMENTS_PAGE, pageSize })
  }

  return (
    <>
      <div className={s.toolbar}>
        <div className={s.autoUpdate}>
          <Checkbox
            checked={autoUpdate}
            label={'Autoupdate'}
            onCheckedChange={checked => setAutoUpdate(checked === true)}
          />
        </div>
        <div className={s.search}>
          <Search
            aria-label={'Search payments by username'}
            onChange={setSearchValue}
            placeholder={'Search by username'}
            value={searchValue}
          />
        </div>
      </div>
      <PaymentsTableContent
        autoUpdate={autoUpdate}
        onPageChange={handlePageChange}
        onPageSizeChange={handlePageSizeChange}
        onSort={handleSort}
        query={query}
      />
    </>
  )
}
