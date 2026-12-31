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
import s from './UserTable.module.scss'

type UserTableSkeletonProps = {
  rowCount?: number
  showActions?: boolean
}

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

export const UserTableSkeleton = ({
  rowCount = DEFAULT_PAGE_SIZE,
  showActions = false,
}: UserTableSkeletonProps) => {
  return (
    <div className={s.tableWrapper}>
      <Scroll orientation={'horizontal'}>
        <Table>
          <TableHead>
            <TableRow>
              <TableHeaderCell aria-label={'Ban status'} className={s.statusCell} />
              <TableHeaderCell>User ID</TableHeaderCell>
              <SortableHeader label={'Email'} />
              <SortableHeader label={'Username'} />
              <SortableHeader label={'Date added'} />
              {showActions && <TableHeaderCell className={s.actionsCell}>Actions</TableHeaderCell>}
            </TableRow>
          </TableHead>
          <TableBody>
            {Array.from({ length: rowCount }).map((_, index) => (
              <TableRow key={index}>
                <TableCell className={s.statusCell} />
                <TableCell>
                  <Skeleton className={s.alignMiddle} height={'1.9rem'} width={'1.5rem'} />
                </TableCell>
                <TableCell>
                  <Skeleton className={s.alignMiddle} height={'1rem'} width={'12rem'} />
                </TableCell>
                <TableCell>
                  <Skeleton className={s.alignMiddle} height={'1rem'} />
                </TableCell>
                <TableCell>
                  <Skeleton className={s.alignMiddle} height={'1rem'} width={'4.5rem'} />
                </TableCell>
                {showActions && (
                  <TableCell className={s.actionsCell}>
                    <Skeleton className={s.alignMiddle} height={'1.5rem'} width={'1.5rem'} />
                  </TableCell>
                )}
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Scroll>
    </div>
  )
}
