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
  Typography,
} from '@candy.thieves/ui-kit-lumos'
import { Fragment } from 'react'
import {
  DEFAULT_PAGE_SIZE,
  DEFAULT_PAYMENTS_TABLE_COLUMNS,
  PAGE_SIZE_OPTIONS,
} from '@/shared/constants'
import { formatDate } from '@/shared/lib'
import { formatPrice } from '@/shared/lib/price'
import { SortDirection, UserPaymentsSortBy } from '@/shared/types'
import { SortArrows } from '@/shared/ui'
import type { User } from '../../../../user-details/model'
import type { UserPaymentsTableQuery } from '../model/types'
import { USER_PAYMENTS_TABLE_COLUMNS } from '../model/constants'
import s from './UserPaymentsTable.module.scss'

type UserPaymentsTableContentProps = {
  user: User
  query: UserPaymentsTableQuery
  onSort: (field: UserPaymentsSortBy) => void
  onPageChange: (page: number) => void
  onPageSizeChange: (pageSize: number) => void
}

export const UserPaymentsTableContent = ({
  user,
  query,
  onSort,
  onPageChange,
  onPageSizeChange,
}: UserPaymentsTableContentProps) => {
  const { page, pageSize } = query

  if (user.payments === null) {
    return <Typography variant={'h2'}>User`s payments not found...</Typography>
  }

  const { items: payments, totalPages, totalCount } = user.payments
  const hasPayments = totalCount > 0
  const hasPaymentsOnPage = payments.length > 0 // if the URL specifies a page beyond the existing pagination

  const renderSortableHeader = (label: string, field: UserPaymentsSortBy) => {
    const direction = query.sort?.field === field ? query.sort.direction : null

    const ariaSort =
      direction === SortDirection.Asc
        ? 'ascending'
        : direction === SortDirection.Desc
          ? 'descending'
          : 'none'

    return (
      <TableHeaderCell aria-sort={ariaSort}>
        <Button
          className={s.sortButton}
          onClick={() => onSort(field)}
          type={'button'}
          disabled={!hasPayments}
        >
          {label}
          {hasPayments && <SortArrows direction={direction} />}
        </Button>
      </TableHeaderCell>
    )
  }

  return (
    <>
      <div className={s.tableWrapper}>
        <Scroll orientation={'horizontal'}>
          <Table>
            <TableHead>
              <TableRow>
                {USER_PAYMENTS_TABLE_COLUMNS.map(column =>
                  column.sortable && column.field ? (
                    <Fragment key={column.label}>
                      {renderSortableHeader(column.label, column.field)}
                    </Fragment>
                  ) : (
                    <TableHeaderCell key={column.label}>{column.label}</TableHeaderCell>
                  )
                )}
              </TableRow>
            </TableHead>

            <TableBody>
              {hasPaymentsOnPage ? (
                payments.map(payment => {
                  return (
                    <TableRow key={payment.id}>
                      <TableCell>
                        {payment.paymentDate ? formatDate(String(payment.paymentDate)) : '-'}
                      </TableCell>
                      <TableCell>
                        {payment.subscriptionEndDate
                          ? formatDate(String(payment.subscriptionEndDate))
                          : '-'}
                      </TableCell>
                      <TableCell>{formatPrice(payment.price, payment.currency)}</TableCell>
                      <TableCell>{payment.subscriptionName ?? '-'}</TableCell>
                      <TableCell>{payment.paymentService ?? '-'}</TableCell>
                    </TableRow>
                  )
                })
              ) : (
                <TableRow>
                  <TableCell className={s.emptyCell} colSpan={DEFAULT_PAYMENTS_TABLE_COLUMNS}>
                    {hasPayments ? 'No payments on this page' : "No user's payments found"}
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </Scroll>
      </div>

      {(totalPages > 1 || pageSize !== DEFAULT_PAGE_SIZE) && (
        <Pagination
          className={s.pagination}
          currentPage={page}
          onPageChange={onPageChange}
          onPageSizeChange={onPageSizeChange}
          pageCount={totalPages}
          pageSize={pageSize}
          pageSizeOptions={PAGE_SIZE_OPTIONS}
        />
      )}
    </>
  )
}
