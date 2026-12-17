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
import { DEFAULT_ADMIN_PAGE_SIZE } from '../model/constants'
import s from './AdminTable.module.scss'

const SkeletonCell = ({ width }: { width?: string }) => (
  <TableCell>
    <Skeleton className={s.alignMiddle} height={'1rem'} width={width} />
  </TableCell>
)

export const AdminTableSkeleton = ({
  rowCount = DEFAULT_ADMIN_PAGE_SIZE,
}: {
  rowCount?: number
}) => {
  return (
    <div className={s.tableWrapper}>
      <Scroll orientation={'horizontal'}>
        <Table>
          <TableHead>
            <TableRow>
              <TableHeaderCell>Admin ID</TableHeaderCell>
              <TableHeaderCell>Status</TableHeaderCell>
              <TableHeaderCell>Email</TableHeaderCell>
              <TableHeaderCell>Date added</TableHeaderCell>
              <TableHeaderCell>Date updated</TableHeaderCell>
              <TableHeaderCell className={s.actionsCell}>Actions</TableHeaderCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {Array.from({ length: rowCount }).map((_, index) => (
              <TableRow key={index}>
                <SkeletonCell width={'2rem'} />
                <SkeletonCell width={'5rem'} />
                <SkeletonCell width={'12rem'} />
                <SkeletonCell width={'6rem'} />
                <SkeletonCell width={'6rem'} />

                <TableCell className={s.actionsCell}>
                  <Skeleton className={s.alignMiddle} height={'1.5rem'} width={'1.5rem'} />
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Scroll>
    </div>
  )
}
