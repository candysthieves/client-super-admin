'use client'

import {
  Scroll,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeaderCell,
  TableRow,
} from '@candy.thieves/ui-kit-lumos'
import Skeleton from 'react-loading-skeleton'
import { DEFAULT_PAGE_SIZE } from '@/shared/constants'
import { SortArrows } from '@/shared/ui'
import { USER_PAYMENTS_TABLE_COLUMNS } from '../../user-payments-table/model/constants'
import s from './UserPaymentsTable.module.scss'

const SortableHeader = ({ label }: { label: string }) => {
  return (
    <TableHeaderCell aria-sort={'none'}>
      <span className={s.sortButton}>
        {label}
        <SortArrows direction={null} />
      </span>
    </TableHeaderCell>
  )
}

export const UserPaymentsTableSkeleton = ({
  rowCount = DEFAULT_PAGE_SIZE,
}: {
  rowCount?: number
}) => {
  return (
    <div className={s.tableWrapper}>
      <Scroll orientation={'horizontal'}>
        <Table>
          <TableHead>
            <TableRow>
              {USER_PAYMENTS_TABLE_COLUMNS.map(column =>
                column.sortable ? (
                  <SortableHeader key={column.label} label={column.label} />
                ) : (
                  <TableHeaderCell key={column.label}>{column.label}</TableHeaderCell>
                )
              )}
            </TableRow>
          </TableHead>

          <TableBody>
            {Array.from({ length: rowCount }).map((_, index) => (
              <TableRow key={index}>
                {USER_PAYMENTS_TABLE_COLUMNS.map(column => (
                  <TableCell key={column.label}>
                    <Skeleton className={s.alignMiddle} height={'1rem'} width={'80%'} />
                  </TableCell>
                ))}
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Scroll>
    </div>
  )
}
