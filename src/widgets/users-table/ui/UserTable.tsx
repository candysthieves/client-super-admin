'use client'

import { Select } from '@candy.thieves/ui-kit-lumos'
import { useRouter } from 'next/navigation'
import { Suspense, useState } from 'react'
import { DeleteUserConfirmModal, useDeleteUser } from '@/features/delete-user'
import { useVerifyUser } from '@/features/verify-user'
import { SortDirection, UserSortBy } from '@/shared/types'
import type { ActionHandlers, TableUser, UserStatusFilter, UsersTableQuery } from '../model/types'
import { DEFAULT_PAGE, DEFAULT_PAGE_SIZE, USER_STATUS_FILTER_OPTIONS } from '../model/constants'
import s from './UserTable.module.scss'
import { UserTableContent } from './UserTableContent'
import { UserTableSkeleton } from './UserTableSkeleton'

export const UserTable = () => {
  const router = useRouter()
  const [page, setPage] = useState(DEFAULT_PAGE)
  const [pageSize, setPageSize] = useState(DEFAULT_PAGE_SIZE)
  const [query, setQuery] = useState<UsersTableQuery>({ sort: null, statusFilter: 'all' })
  const [selectedUser, setSelectedUser] = useState<null | TableUser>(null)
  const { mutate: deleteUser, isPending: isDeleting } = useDeleteUser()
  const { mutate: verifyUser } = useVerifyUser()

  const handleDeleteUser = (user: TableUser) => {
    setSelectedUser(user)
  }

  const handleConfirmDelete = () => {
    if (!selectedUser) return

    deleteUser(selectedUser.id, {
      onSettled: () => {
        setSelectedUser(null)
      },
    })
  }

  const handleToggleBan = (user: TableUser) => {
    const action = user.isBanned ? 'Unban' : 'Ban'

    console.log(
      `${action} user: id=${user.id}, username=${user.username}, isBanned=${user.isBanned}`
    )
  }

  const handleToggleVerify = (user: TableUser) => {
    verifyUser({ userId: user.id, isVerified: !user.isVerified })
  }

  const handleMoreInformation = (userId: string) => {
    router.push(`/users/${userId}`)
  }

  const handleSort = (field: UserSortBy) => {
    setQuery(currentQuery => {
      if (!currentQuery.sort || currentQuery.sort.field !== field) {
        return { ...currentQuery, sort: { field, direction: SortDirection.Asc } }
      }

      return {
        ...currentQuery,
        sort: {
          field,
          direction:
            currentQuery.sort.direction === SortDirection.Asc
              ? SortDirection.Desc
              : SortDirection.Asc,
        },
      }
    })
    setPage(DEFAULT_PAGE)
  }

  const handleStatusFilterChange = (value: string) => {
    setQuery(currentQuery => ({
      ...currentQuery,
      statusFilter: value as UserStatusFilter,
    }))
    setPage(DEFAULT_PAGE)
  }

  const handlePageSizeChange = (nextPageSize: number) => {
    setPageSize(nextPageSize)
    setPage(DEFAULT_PAGE)
  }

  const actionHandlers: ActionHandlers = {
    onDeleteUser: handleDeleteUser,
    onMoreInformation: handleMoreInformation,
    onToggleBan: handleToggleBan,
    onToggleVerify: handleToggleVerify,
  }

  return (
    <>
      <div className={s.toolbar}>
        <Select
          className={s.filterSelect}
          onValueChange={handleStatusFilterChange}
          options={USER_STATUS_FILTER_OPTIONS}
          triggerProps={{ 'aria-label': 'Filter users by status' }}
          value={query.statusFilter}
        />
      </div>
      <Suspense fallback={<UserTableSkeleton rowCount={pageSize} />}>
        <UserTableContent
          actionHandlers={actionHandlers}
          onPageChange={setPage}
          onPageSizeChange={handlePageSizeChange}
          onSort={handleSort}
          page={page}
          pageSize={pageSize}
          query={query}
        />
      </Suspense>

      <DeleteUserConfirmModal
        userName={selectedUser?.username}
        open={!!selectedUser}
        isPending={isDeleting}
        onClose={() => setSelectedUser(null)}
        onConfirm={handleConfirmDelete}
      />
    </>
  )
}
