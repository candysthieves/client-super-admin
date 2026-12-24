'use client'

import {
  Button,
  Pagination,
  Scroll,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeaderCell,
  TableRow,
} from '@candy.thieves/ui-kit-lumos'
import { useEffect, useMemo, useRef, useState } from 'react'
import type {
  PaymentsSubscription,
  PaymentsSubscriptionVariables,
} from '@/shared/api/graphql/generated/graphql'
import { usePaymentsSubscription } from '@/entities/payment'
import { formatAmount, formatDate } from '@/shared/lib'
import { AdminPaymentSortBy, SortDirection } from '@/shared/types'
import { SortArrows } from '@/shared/ui'
import type { PaymentsTableQuery, TablePayment } from '../model/types'
import {
  DEFAULT_PAYMENTS_PAGE_SIZE,
  MAX_PAYMENTS_SNAPSHOTS,
  MIN_PAYMENTS_PAGE_COUNT,
  PAYMENTS_PAGE_SIZE_OPTIONS,
  PAYMENTS_TABLE_COLUMNS,
  PAYMENTS_TABLE_COLUMN_COUNT,
} from '../model/constants'
import s from './PaymentsTable.module.scss'
import { PaymentsTableSkeleton } from './PaymentsTableSkeleton'

type PaymentsTableContentProps = {
  autoUpdate: boolean
  query: PaymentsTableQuery
  onSort: (field: NonNullable<PaymentsTableQuery['sort']>['field']) => void
  onPageChange: (page: number) => void
  onPageSizeChange: (pageSize: number) => void
}

export const PaymentsTableContent = ({
  autoUpdate,
  query,
  onSort,
  onPageChange,
  onPageSizeChange,
}: PaymentsTableContentProps) => {
  const { page, pageSize, search, sort } = query
  const sortField = sort?.field ?? AdminPaymentSortBy.Date
  const sortDirection = sort?.direction ?? SortDirection.Desc
  const variables = useMemo<PaymentsSubscriptionVariables>(
    () => ({
      page,
      pageSize,
      searchByUsername: search || undefined,
      sortBy: sortField,
      sortDirection,
    }),
    [page, pageSize, search, sortDirection, sortField]
  )
  const variablesKey = `${page}|${pageSize}|${search}|${sortField}|${sortDirection}`

  const autoUpdateRef = useRef(autoUpdate)
  useEffect(() => {
    autoUpdateRef.current = autoUpdate
  }, [autoUpdate])

  const [snapshots, setSnapshots] = useState<ReadonlyMap<string, PaymentsSubscription>>(
    () => new Map<string, PaymentsSubscription>()
  )
  const [errorKey, setErrorKey] = useState<null | string>(null)

  const { data: subData, loading: subLoading } = usePaymentsSubscription(variables, {
    onData: options => {
      const nextData = options.data.data
      if (!nextData) return

      setErrorKey(null)
      setSnapshots(prev => {
        if (!autoUpdateRef.current && prev.has(variablesKey)) {
          return prev
        }

        const next = new Map(prev)
        next.delete(variablesKey)
        next.set(variablesKey, nextData)

        while (next.size > MAX_PAYMENTS_SNAPSHOTS) {
          const oldestKey = next.keys().next().value
          if (oldestKey === undefined) {
            break
          }

          next.delete(oldestKey)
        }

        return next
      })
    },
    onError: () => {
      setErrorKey(variablesKey)
    },
  })

  const liveData = subData ?? null
  const frozenData = snapshots.get(variablesKey) ?? null
  const currentData = autoUpdate ? (liveData ?? frozenData) : (frozenData ?? liveData)
  const hasData = currentData != null
  const isLoading = subLoading && !hasData
  const hasError = errorKey === variablesKey && !hasData
  const payments = currentData?.payments.items ?? []
  const isEmpty = payments.length === 0
  const totalCount = currentData?.payments.totalCount ?? 0
  const pageCount = Math.max(MIN_PAYMENTS_PAGE_COUNT, Math.ceil(totalCount / pageSize))

  const renderHeader = (column: (typeof PAYMENTS_TABLE_COLUMNS)[number]) => {
    const field = column.sortBy

    if (!field) {
      return <TableHeaderCell key={column.label}>{column.label}</TableHeaderCell>
    }

    const direction = sort?.field === field ? sort.direction : null
    const ariaSort =
      direction === SortDirection.Asc
        ? 'ascending'
        : direction === SortDirection.Desc
          ? 'descending'
          : 'none'

    return (
      <TableHeaderCell aria-sort={ariaSort} key={column.label}>
        <Button
          className={s.sortButton}
          disabled={isEmpty}
          onClick={() => onSort(field)}
          type={'button'}
        >
          {column.label}
          {!isEmpty && <SortArrows direction={direction} />}
        </Button>
      </TableHeaderCell>
    )
  }

  return (
    <>
      {isLoading ? (
        <PaymentsTableSkeleton />
      ) : (
        <div className={s.tableWrapper}>
          <Scroll orientation={'horizontal'}>
            <Table>
              <TableHead>
                <TableRow>{PAYMENTS_TABLE_COLUMNS.map(renderHeader)}</TableRow>
              </TableHead>
              <TableBody>
                {hasError ? (
                  <TableRow>
                    <TableCell className={s.emptyCell} colSpan={PAYMENTS_TABLE_COLUMN_COUNT}>
                      Failed to load payments
                    </TableCell>
                  </TableRow>
                ) : !isEmpty ? (
                  payments.map(payment => <PaymentTableRow key={payment.id} payment={payment} />)
                ) : (
                  <TableRow>
                    <TableCell className={s.emptyCell} colSpan={PAYMENTS_TABLE_COLUMN_COUNT}>
                      No payments found
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </Scroll>
        </div>
      )}
      {(pageCount > MIN_PAYMENTS_PAGE_COUNT || pageSize !== DEFAULT_PAYMENTS_PAGE_SIZE) && (
        <Pagination
          className={s.pagination}
          currentPage={page}
          onPageChange={onPageChange}
          onPageSizeChange={onPageSizeChange}
          pageCount={pageCount}
          pageSize={pageSize}
          pageSizeOptions={PAYMENTS_PAGE_SIZE_OPTIONS}
        />
      )}
    </>
  )
}

const PaymentTableRow = ({ payment }: { payment: TablePayment }) => {
  return (
    <TableRow>
      <TableCell>{payment.username}</TableCell>
      <TableCell>{formatDate(payment.date)}</TableCell>
      <TableCell className={s.amountCell}>
        {formatAmount(payment.price, payment.currency)}
      </TableCell>
      <TableCell>{payment.subscriptionName}</TableCell>
      <TableCell>{payment.paymentService}</TableCell>
    </TableRow>
  )
}
