'use client'

import { Suspense } from 'react'
import { UserTable, UserTableSkeleton } from '@/widgets/users-table'
import { DEFAULT_PAGE_SIZE } from '@/widgets/users-table/model/constants'

export function UsersList() {
  return (
    <Suspense fallback={<UserTableSkeleton rowCount={DEFAULT_PAGE_SIZE} />}>
      <UserTable />
    </Suspense>
  )
}
