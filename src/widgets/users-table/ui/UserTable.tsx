'use client'

import { Select } from '@candy.thieves/ui-kit-lumos'
import { useRouter } from 'next/navigation'
import { Suspense, useMemo, useState } from 'react'
import {
  type BanReasonSelectOption,
  BanUserConfirmModal,
  USER_ACCESS_CONTROL_ACTION,
} from '@/features/ban-user'
import { useBanReasons } from '@/features/ban-user'
import { useBanUser, useUnBanUser } from '@/features/ban-user'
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
  const [selectedDeleteUser, setSelectedDeleteUser] = useState<null | TableUser>(null)
  const [selectedBanUser, setSelectedBanUser] = useState<null | TableUser>(null)
  const {
    data: reasons,
    isPending: isBanReasonsPending,
    isError: isBanReasonsError,
  } = useBanReasons()
  const { mutate: deleteUser, isPending: isDeleting } = useDeleteUser()
  const { mutate: verifyUser } = useVerifyUser()
  const { mutate: banUser, isPending: isBanning } = useBanUser(selectedBanUser?.id ?? '')
  const { mutate: unBanUser, isPending: isUnBanning } = useUnBanUser(selectedBanUser?.id ?? '')

  const banReasonSelectOptions = useMemo<BanReasonSelectOption[]>(
    () =>
      reasons?.map(reason => ({
        id: reason.id,
        value: String(reason.id),
        label: reason.name,
      })) ?? [],
    [reasons]
  )

  const handleDeleteUser = (user: TableUser) => {
    setSelectedDeleteUser(user)
  }

  const handleConfirmDelete = () => {
    if (!selectedDeleteUser) return

    deleteUser(selectedDeleteUser.id, {
      onSettled: () => {
        setSelectedDeleteUser(null)
      },
    })
  }

  const handleConfirmBan = (reasonId: string) => {
    if (!selectedBanUser) return

    banUser(
      { reasonId: Number(reasonId) },
      {
        onSettled: () => {
          setSelectedBanUser(null)
        },
      }
    )
  }

  const handleConfirmUnBan = () => {
    if (!selectedBanUser) return

    unBanUser(undefined, {
      onSettled: () => {
        setSelectedBanUser(null)
      },
    })
  }

  const handleConfirmBanAction = (reasonId?: string) => {
    if (!selectedBanUser) return

    if (selectedBanUser.isBanned) {
      handleConfirmUnBan()
      return
    }

    if (!reasonId) return

    handleConfirmBan(reasonId)
  }

  const handleToggleBan = (user: TableUser) => {
    setSelectedBanUser(user)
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

  const userAccessControlAction = selectedBanUser?.isBanned
    ? USER_ACCESS_CONTROL_ACTION.unban
    : USER_ACCESS_CONTROL_ACTION.ban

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
        userName={selectedDeleteUser?.username}
        open={!!selectedDeleteUser}
        isPending={isDeleting}
        onCloseAction={() => setSelectedDeleteUser(null)}
        onConfirmAction={handleConfirmDelete}
      />

      <BanUserConfirmModal
        userName={selectedBanUser?.username}
        open={!!selectedBanUser}
        mode={userAccessControlAction}
        isBanPending={isBanning || isUnBanning}
        onCloseAction={() => setSelectedBanUser(null)}
        onConfirmAction={handleConfirmBanAction}
        options={banReasonSelectOptions}
        isReasonsPending={isBanReasonsPending}
        isReasonsError={isBanReasonsError}
      />
    </>
  )
}
