'use client'

import { Select } from '@candy.thieves/ui-kit-lumos'
import { usePathname, useRouter, useSearchParams } from 'next/navigation'
import { Suspense, useCallback, useEffect, useMemo, useState } from 'react'
import { DeleteUserConfirmModal, useDeleteUser } from '@/features/delete-user'
import { useVerifyUser } from '@/features/verify-user'
import { useDebounce } from '@/shared/lib/hooks'
import { SortDirection, UserSortBy } from '@/shared/types'
import { Search } from '@/shared/ui'
import type { ActionHandlers, SortState, TableUser, UsersTableQuery } from '../model/types'
import { DEFAULT_PAGE, USER_STATUS_FILTER_OPTIONS } from '../model/constants'
import {
  createUsersTableQuery,
  parseUserStatusFilter,
  parseUsersTableQuery,
} from '../model/url-query'
import s from './UserTable.module.scss'
import { UserTableContent } from './UserTableContent'
import { UserTableSkeleton } from './UserTableSkeleton'

export const UserTable = () => {
  const router = useRouter()
  const pathname = usePathname()
  const searchParams = useSearchParams()
  const query = useMemo(() => parseUsersTableQuery(searchParams), [searchParams])
  const [searchValue, setSearchValue] = useState(query.search)
  const [selectedUser, setSelectedUser] = useState<null | TableUser>(null)
  const debouncedSearchValue = useDebounce(searchValue)
  const { mutate: deleteUser, isPending: isDeleting } = useDeleteUser()
  const { mutate: verifyUser } = useVerifyUser()

  const navigateToQuery = useCallback(
    (nextQuery: UsersTableQuery) => {
      router.push(`${pathname}${createUsersTableQuery(searchParams, nextQuery)}`, { scroll: false })
    },
    [pathname, router, searchParams]
  )

  useEffect(() => {
    if (debouncedSearchValue === query.search) return

    navigateToQuery({ ...query, page: DEFAULT_PAGE, search: debouncedSearchValue })
  }, [debouncedSearchValue, navigateToQuery, query])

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
    let sort: SortState = { field, direction: SortDirection.Asc }

    if (query.sort?.field === field) {
      sort =
        query.sort.direction === SortDirection.Asc ? { field, direction: SortDirection.Desc } : null
    }

    navigateToQuery({
      ...query,
      page: DEFAULT_PAGE,
      sort,
    })
  }

  const handleStatusFilterChange = (value: string) => {
    navigateToQuery({
      ...query,
      page: DEFAULT_PAGE,
      statusFilter: parseUserStatusFilter(value),
    })
  }

  const handlePageChange = (page: number) => {
    navigateToQuery({ ...query, page })
  }

  const handlePageSizeChange = (pageSize: number) => {
    navigateToQuery({ ...query, page: DEFAULT_PAGE, pageSize })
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
        <div className={s.search}>
          <Search
            aria-label={'Search users by username'}
            onChange={setSearchValue}
            placeholder={'Search by username'}
            value={searchValue}
          />
        </div>
        <Select
          className={s.filterSelect}
          onValueChange={handleStatusFilterChange}
          options={USER_STATUS_FILTER_OPTIONS}
          triggerProps={{ 'aria-label': 'Filter users by status' }}
          value={query.statusFilter}
        />
      </div>
      <Suspense fallback={<UserTableSkeleton rowCount={query.pageSize} />}>
        <UserTableContent
          actionHandlers={actionHandlers}
          onPageChange={handlePageChange}
          onPageSizeChange={handlePageSizeChange}
          onSort={handleSort}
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
