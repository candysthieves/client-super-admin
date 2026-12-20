'use client'

import { Checkbox } from '@candy.thieves/ui-kit-lumos'
import { usePathname, useRouter, useSearchParams } from 'next/navigation'
import { useMemo, useState } from 'react'
import { getNextSortState } from '@/shared/lib'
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
  const [autoUpdate, setAutoUpdate] = useState(true)

  const navigateToQuery = (nextQuery: PaymentsTableQuery) => {
    router.push(`${pathname}${createPaymentsTableQuery(searchParams, nextQuery)}`, {
      scroll: false,
    })
  }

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
        <Checkbox
          checked={autoUpdate}
          label={'Autoupdate'}
          onCheckedChange={checked => setAutoUpdate(checked === true)}
        />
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
