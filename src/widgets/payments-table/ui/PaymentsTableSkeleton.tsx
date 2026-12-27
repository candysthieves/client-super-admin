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
import { SortArrows } from '@/shared/ui'
import { DEFAULT_PAYMENTS_PAGE_SIZE } from '../model/constants'
import s from './PaymentsTable.module.scss'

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

export const PaymentsTableSkeleton = ({
  rowCount = DEFAULT_PAYMENTS_PAGE_SIZE,
}: {
  rowCount?: number
}) => {
  return (
    <div className={s.tableWrapper}>
      <Scroll orientation={'horizontal'}>
        <Table>
          <TableHead>
            <TableRow>
              <SortableHeader label={'Username'} />
              <SortableHeader label={'Date added'} />
              <SortableHeader label={'Amount, $'} />
              <TableHeaderCell>Subscription</TableHeaderCell>
              <SortableHeader label={'Payment Method'} />
            </TableRow>
          </TableHead>
          <TableBody>
            {Array.from({ length: rowCount }).map((_, index) => (
              <TableRow key={index}>
                <TableCell>
                  <span className={s.userCell}>
                    <Skeleton
                      circle
                      className={s.alignMiddle}
                      height={'2.25rem'}
                      width={'2.25rem'}
                    />
                    <Skeleton className={s.alignMiddle} height={'1rem'} width={'8rem'} />
                  </span>
                </TableCell>
                <TableCell>
                  <Skeleton className={s.alignMiddle} height={'1rem'} width={'4.5rem'} />
                </TableCell>
                <TableCell>
                  <Skeleton className={s.alignMiddle} height={'1rem'} width={'5rem'} />
                </TableCell>
                <TableCell>
                  <Skeleton className={s.alignMiddle} height={'1rem'} width={'5rem'} />
                </TableCell>
                <TableCell>
                  <Skeleton className={s.alignMiddle} height={'1rem'} width={'8rem'} />
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Scroll>
    </div>
  )
}
