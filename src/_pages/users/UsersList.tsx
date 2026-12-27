'use client'

import { Suspense } from 'react'
import { DEFAULT_PAGE_SIZE } from '@/shared/constants'
import { UserTable, UserTableSkeleton } from '@/widgets/users-table'

export function UsersList() {
  return (
    <Suspense fallback={<UserTableSkeleton rowCount={DEFAULT_PAGE_SIZE} />}>
      <UserTable />
    </Suspense>
  )
}
