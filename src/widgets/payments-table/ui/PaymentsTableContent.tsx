'use client'

import {
  Avatar,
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
import { useRouter } from 'next/navigation'
import { useEffect, useMemo, useRef } from 'react'
import type { PaymentsQueryQueryVariables } from '@/shared/api/graphql/generated/graphql'
import { PAYMENTS_QUERY, usePaymentsQuery, usePaymentsSubscription } from '@/entities/payment'
import { formatAmount, formatDate } from '@/shared/lib'
import { AdminPaymentSortBy, SortDirection } from '@/shared/types'
import { SortArrows } from '@/shared/ui'
import type { PaymentsTableQuery, TablePayment } from '../model/types'
import {
  DEFAULT_PAYMENTS_PAGE_SIZE,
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
  const variables = useMemo<PaymentsQueryQueryVariables>(
    () => ({
      page,
      pageSize,
      searchByUsername: search || undefined,
      sortBy: sortField,
      sortDirection,
    }),
    [page, pageSize, search, sortDirection, sortField]
  )

  const { data, loading, error, refetch } = usePaymentsQuery(variables, {
    fetchPolicy: 'cache-and-network',
    notifyOnNetworkStatusChange: true,
  })

  const wasAutoUpdateEnabled = useRef(autoUpdate)

  useEffect(() => {
    if (autoUpdate && !wasAutoUpdateEnabled.current) {
      void refetch()
    }

    wasAutoUpdateEnabled.current = autoUpdate
  }, [autoUpdate, refetch])

  usePaymentsSubscription(variables, {
    skip: !autoUpdate,
    onData: ({ client, data: result }) => {
      const nextData = result.data
      if (!nextData) return

      client.cache.writeQuery({
        data: nextData,
        query: PAYMENTS_QUERY,
        variables,
      })
    },
  })

  const payments = data?.payments.items ?? []
  const isEmpty = payments.length === 0
  const isLoading = loading && !data
  const hasError = !!error && !data
  const totalCount = data?.payments.totalCount ?? 0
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
          pageSizeOptions={[...PAYMENTS_PAGE_SIZE_OPTIONS]}
        />
      )}
    </>
  )
}

const PaymentTableRow = ({ payment }: { payment: TablePayment }) => {
  const router = useRouter()
  const { avatarPreviewUrl, userId, username } = payment.user

  const handleUserClick = () => {
    router.push(`/users/${userId}`)
  }

  return (
    <TableRow>
      <TableCell>
        <button className={s.userCell} onClick={handleUserClick} type={'button'}>
          <Avatar
            className={s.userAvatar}
            delayMs={0}
            size={'s'}
            src={avatarPreviewUrl?.url || ''}
            userName={username}
          />
          <span>{username}</span>
        </button>
      </TableCell>
      <TableCell>{formatDate(payment.date)}</TableCell>
      <TableCell className={s.amountCell}>
        {formatAmount(payment.price, payment.currency)}
      </TableCell>
      <TableCell>{payment.subscriptionName}</TableCell>
      <TableCell>{payment.paymentService}</TableCell>
    </TableRow>
  )
}
