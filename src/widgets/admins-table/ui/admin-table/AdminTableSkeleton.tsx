'use client'

import { TableCell, TableRow } from '@candy.thieves/ui-kit-lumos'
import Skeleton from 'react-loading-skeleton'
import { DEFAULT_ADMIN_PAGE_SIZE } from '../../model/constants'
import s from './AdminTable.module.scss'

const SkeletonCell = ({ width }: { width?: string }) => (
  <TableCell>
    <Skeleton className={s.alignMiddle} height={'1rem'} width={width} />
  </TableCell>
)

export const AdminTableSkeleton = () => {
  return (
    <>
      {Array.from({ length: DEFAULT_ADMIN_PAGE_SIZE }).map((_, index) => (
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
    </>
  )
}
