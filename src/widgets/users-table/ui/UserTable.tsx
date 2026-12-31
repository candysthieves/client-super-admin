'use client'

import { Select, Typography } from '@candy.thieves/ui-kit-lumos'
import { usePathname, useRouter, useSearchParams } from 'next/navigation'
import { Suspense, useCallback, useEffect, useMemo, useState } from 'react'
import {
  type BanReasonSelectOption,
  BanUserConfirmModal,
  USER_ACCESS_CONTROL_ACTION,
  useBanReasons,
  useBanUser,
  useUnBanUser,
} from '@/features/ban-user'
import { DeleteUserConfirmModal, useDeleteUser } from '@/features/delete-user'
import { usePermissions } from '@/features/permissions'
import { useVerifyUser } from '@/features/verify-user'
import { DEFAULT_PAGE, PERMISSIONS } from '@/shared/constants'
import { getNextSortState } from '@/shared/lib'
import { useDebounce } from '@/shared/lib/hooks'
import { UserSortBy } from '@/shared/types'
import { Search } from '@/shared/ui'
import type { ActionHandlers, TableUser, UsersTableQuery } from '../model/types'
import { DEFAULT_USER_DETAILS_PART } from '../../user-details/model'
import { USER_STATUS_FILTER_OPTIONS } from '../model/constants'
import {
  createUsersTableQuery,
  parseUsersTableQuery,
  parseUserStatusFilter,
} from '../model/url-query'
import s from './UserTable.module.scss'
import { UserTableContent } from './UserTableContent'
import { UserTableSkeleton } from './UserTableSkeleton'

const REQUIRED_USERS_LIST_PERMISSIONS = [
  PERMISSIONS.UsersRead,
  PERMISSIONS.PostsRead,
  PERMISSIONS.PaymentsRead,
]

const USERS_LIST_PERMISSION_ALERT_MESSAGE = `Access denied, you need next permissions: ${REQUIRED_USERS_LIST_PERMISSIONS.join(', ')}`

export const UserTable = () => {
  const router = useRouter()
  const pathname = usePathname()
  const searchParams = useSearchParams()
  const query = useMemo(() => parseUsersTableQuery(searchParams), [searchParams])
  const [searchValue, setSearchValue] = useState(query.search)
  const debouncedSearchValue = useDebounce(searchValue)
  const [selectedDeleteUser, setSelectedDeleteUser] = useState<null | TableUser>(null)
  const [selectedBanUser, setSelectedBanUser] = useState<null | TableUser>(null)
  const { can, canAny, canAll, isReady } = usePermissions()

  const canUserBlock = isReady && can(PERMISSIONS.UsersBlock)
  const canAnyInActionMenu =
    isReady &&
    canAny([
      PERMISSIONS.UsersRead,
      PERMISSIONS.UsersDelete,
      PERMISSIONS.UsersBlock,
      PERMISSIONS.UsersUnblock,
      PERMISSIONS.VerificationApprove,
    ])
  const hasAllPermissionsToUserList = isReady && canAll(REQUIRED_USERS_LIST_PERMISSIONS)

  const {
    data: reasons,
    isPending: isBanReasonsPending,
    isError: isBanReasonsError,
  } = useBanReasons(canUserBlock)

  const { mutate: deleteUser, isPending: isDeleting } = useDeleteUser()
  const { mutate: verifyUser } = useVerifyUser()
  const { mutate: banUser, isPending: isBanning } = useBanUser(selectedBanUser?.id ?? '')
  const { mutate: unBanUser, isPending: isUnBanning } = useUnBanUser(selectedBanUser?.id ?? '')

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
    router.push(`/users/${userId}?part=${DEFAULT_USER_DETAILS_PART}`)
  }

  const handleSort = (field: UserSortBy) => {
    navigateToQuery({
      ...query,
      page: DEFAULT_PAGE,
      sort: getNextSortState(query.sort, field),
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

  const userAccessControlAction = selectedBanUser?.isBanned
    ? USER_ACCESS_CONTROL_ACTION.unban
    : USER_ACCESS_CONTROL_ACTION.ban

  if (!isReady) return null

  if (!hasAllPermissionsToUserList) {
    return (
      <Typography color={'var(--color-light-900)'} className={s.emptyMessage} mt={'1.5rem'}>
        {USERS_LIST_PERMISSION_ALERT_MESSAGE}
      </Typography>
    )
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
      <Suspense
        fallback={<UserTableSkeleton rowCount={query.pageSize} showActions={canAnyInActionMenu} />}
      >
        <UserTableContent
          hasPermission={hasAllPermissionsToUserList}
          actionHandlers={actionHandlers}
          showActions={canAnyInActionMenu}
          onPageChange={handlePageChange}
          onPageSizeChange={handlePageSizeChange}
          onSort={handleSort}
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
