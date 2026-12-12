'use client'

import {
  ActionMenu,
  Block,
  BlockOutline,
  MoreHorizontalOutline,
  Pagination,
  PersonRemoveOutline,
  Scroll,
  Select,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeaderCell,
  TableRow,
} from '@candy.thieves/ui-kit-lumos'
import { useRouter } from 'next/navigation'
import { useMemo, useState } from 'react'
import type { User } from '@/entities/user'
import { MOCK_USERS } from '@/entities/user'
import { type BanReasonSelectOption, BanUserConfirmModal } from '@/features/ban-user'
import { useBanReasons } from '@/features/ban-user'
import { useBanUser } from '@/features/ban-user'
import { DeleteUserConfirmModal, useDeleteUser } from '@/features/delete-user'
import { formatDate } from '@/shared/lib'
import { SortArrows } from '@/shared/ui'
import type { ActionHandlers, UsersTableQuery, UserStatusFilter } from '../model/types'
import {
  DEFAULT_PAGE,
  DEFAULT_PAGE_SIZE,
  PAGE_SIZE_OPTIONS,
  USER_STATUS_FILTER_OPTIONS,
} from '../model/constants'
import { getFilteredUsers, getSortedUsers } from '../model/lib/users-table-utils'
import { UserSortBy } from '../model/types'
import s from './UserTable.module.scss'

const getActionItems = (user: User, handlers: ActionHandlers) => [
  {
    id: 'delete-user',
    icon: <PersonRemoveOutline size={18} />,
    label: 'Delete User',
    onSelect: () => handlers.onDeleteUser(user),
  },
  {
    id: 'toggle-ban',
    icon: user.isBanned ? <BlockOutline size={18} /> : <Block size={18} />,
    label: user.isBanned ? 'Unban in the system' : 'Ban in the system',
    onSelect: () => handlers.onToggleBan(user),
  },
  {
    id: 'more-information',
    icon: <MoreHorizontalOutline size={18} />,
    label: 'More Information',
    onSelect: () => handlers.onMoreInformation(user.id),
  },
]

export const UserTable = () => {
  const router = useRouter()
  const [page, setPage] = useState(DEFAULT_PAGE)
  const [pageSize, setPageSize] = useState(DEFAULT_PAGE_SIZE)
  const [query, setQuery] = useState<UsersTableQuery>({ sort: null, statusFilter: 'all' })
  const [selectedDeleteUser, setSelectedDeleteUser] = useState<null | User>(null)
  const [selectedBanUser, setSelectedBanUser] = useState<null | User>(null)
  const {
    data: reasons,
    isPending: isBanReasonsPending,
    isError: isBanReasonsError,
  } = useBanReasons()
  const { mutate: deleteUser, isPending: isDeleting } = useDeleteUser()
  const { mutate: banUser, isPending: isBanning } = useBanUser(selectedBanUser?.id ?? '')

  const filteredUsers = getFilteredUsers(MOCK_USERS, query.statusFilter)
  const sortedUsers = getSortedUsers(filteredUsers, query.sort)
  const totalPages = Math.max(1, Math.ceil(sortedUsers.length / pageSize))
  const currentPage = Math.min(Math.max(page, DEFAULT_PAGE), totalPages)
  const startIndex = (currentPage - 1) * pageSize
  const users = sortedUsers.slice(startIndex, startIndex + pageSize)

  const banReasonSelectOptions = useMemo<BanReasonSelectOption[]>(
    () =>
      reasons?.map(reason => ({
        id: reason.id,
        value: String(reason.id),
        label: reason.name,
      })) ?? [],
    [reasons]
  )

  const handleDeleteUser = (user: User) => {
    // console.log(`Delete user: id=${user.id}, username=${user.username}`)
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

  const handleToggleBan = (user: User) => {
    const action = user.isBanned ? 'Unban' : 'Ban'

    setSelectedBanUser(user)
    console.log(
      `${action} user: id=${user.id}, username=${user.username}, isBanned=${user.isBanned}`
    )
  }

  const handleMoreInformation = (userId: string) => {
    router.push(`/users/${userId}`)
  }

  const handleSort = (field: UserSortBy) => {
    setQuery(currentQuery => {
      if (!currentQuery.sort || currentQuery.sort.field !== field) {
        return { ...currentQuery, sort: { field, direction: 'asc' } }
      }

      return {
        ...currentQuery,
        sort: {
          field,
          direction: currentQuery.sort.direction === 'asc' ? 'desc' : 'asc',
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
  }

  const renderSortableHeader = (label: string, field: UserSortBy) => {
    const direction = query.sort?.field === field ? query.sort.direction : null
    const ariaSort =
      direction === 'asc' ? 'ascending' : direction === 'desc' ? 'descending' : 'none'

    return (
      <TableHeaderCell aria-sort={ariaSort}>
        <button className={s.sortButton} onClick={() => handleSort(field)} type={'button'}>
          {label}
          <SortArrows direction={direction} />
        </button>
      </TableHeaderCell>
    )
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
      <div className={s.tableWrapper}>
        <Scroll orientation={'horizontal'}>
          <Table>
            <TableHead>
              <TableRow>
                <TableHeaderCell aria-label={'Ban status'} className={s.statusCell} />
                <TableHeaderCell>User ID</TableHeaderCell>
                {renderSortableHeader('Email', UserSortBy.EMAIL)}
                {renderSortableHeader('Username', UserSortBy.USERNAME)}
                {renderSortableHeader('Date added', UserSortBy.CREATED_AT)}
                <TableHeaderCell className={s.actionsCell}>Actions</TableHeaderCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {users.map(user => (
                <TableRow key={user.id}>
                  <TableCell className={s.statusCell}>
                    {user.isBanned && (
                      <span
                        aria-label={'Banned user'}
                        className={s.bannedIndicator}
                        role={'img'}
                        title={'Banned user'}
                      >
                        <Block size={20} />
                      </span>
                    )}
                  </TableCell>
                  <TableCell>{user.id}</TableCell>
                  <TableCell>{user.email}</TableCell>
                  <TableCell>{user.username}</TableCell>
                  <TableCell>{formatDate(user.createdAt)}</TableCell>
                  <TableCell className={s.actionsCell}>
                    <ActionMenu
                      ariaLabel={`Actions for ${user.username}`}
                      items={getActionItems(user, actionHandlers)}
                    />
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Scroll>
      </div>
      {(totalPages > 1 || pageSize !== DEFAULT_PAGE_SIZE) && (
        <Pagination
          className={s.pagination}
          currentPage={currentPage}
          onPageChange={setPage}
          onPageSizeChange={handlePageSizeChange}
          pageCount={totalPages}
          pageSize={pageSize}
          pageSizeOptions={PAGE_SIZE_OPTIONS}
        />
      )}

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
        isBanPending={isBanning}
        onCloseAction={() => setSelectedBanUser(null)}
        onConfirmAction={handleConfirmBan}
        options={banReasonSelectOptions}
        isReasonsPending={isBanReasonsPending}
        isReasonsError={isBanReasonsError}
      />
    </>
  )
}
