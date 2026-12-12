'use client'

import {
  ActionMenu,
  Block,
  BlockOutline,
  MoreHorizontalOutline,
  Pagination,
  Paid,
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
import { useState } from 'react'
import { useUsersQuery } from '@/entities/user'
import { DeleteUserConfirmModal, useDeleteUser } from '@/features/delete-user'
import { formatDate } from '@/shared/lib'
import { SortDirection, UserSortBy } from '@/shared/types'
import { SortArrows } from '@/shared/ui'
import type { ActionHandlers, TableUser, UserStatusFilter, UsersTableQuery } from '../model/types'
import {
  DEFAULT_PAGE,
  DEFAULT_PAGE_SIZE,
  PAGE_SIZE_OPTIONS,
  USER_STATUS_FILTER_OPTIONS,
} from '../model/constants'
import s from './UserTable.module.scss'

const STATUS_FILTER_TO_IS_BANNED: Record<UserStatusFilter, boolean | undefined> = {
  all: undefined,
  blocked: true,
  notBlocked: false,
}

const getActionItems = (user: TableUser, handlers: ActionHandlers) => [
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
  const [selectedUser, setSelectedUser] = useState<null | TableUser>(null)
  const { mutate: deleteUser, isPending: isDeleting } = useDeleteUser()
  const { data } = useUsersQuery({
    page,
    pageSize,
    isBanned: STATUS_FILTER_TO_IS_BANNED[query.statusFilter],
    sortBy: query.sort?.field,
    sortDirection: query.sort?.direction,
  })

  const users = data?.users.items ?? []
  const totalPages = data?.users.totalPages ?? 1
  const currentPage = page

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
  }

  const renderSortableHeader = (label: string, field: UserSortBy) => {
    const direction = query.sort?.field === field ? query.sort.direction : null
    const ariaSort =
      direction === SortDirection.Asc
        ? 'ascending'
        : direction === SortDirection.Desc
          ? 'descending'
          : 'none'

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
                {renderSortableHeader('Email', UserSortBy.Email)}
                {renderSortableHeader('Username', UserSortBy.UserName)}
                {renderSortableHeader('Date added', UserSortBy.CreatedAt)}
                <TableHeaderCell className={s.actionsCell}>Actions</TableHeaderCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {users.length > 0 ? (
                users.map(user => (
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
                    <TableCell>
                      <span className={s.username}>
                        {user.username}
                        {user.isVerified && (
                          <span
                            aria-label={'Verified user'}
                            className={s.verifiedIndicator}
                            role={'img'}
                            title={'Verified user'}
                          >
                            <Paid size={18} />
                          </span>
                        )}
                      </span>
                    </TableCell>
                    <TableCell>{formatDate(String(user.createdAt))}</TableCell>
                    <TableCell className={s.actionsCell}>
                      <ActionMenu
                        ariaLabel={`Actions for ${user.username}`}
                        items={getActionItems(user, actionHandlers)}
                      />
                    </TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell className={s.emptyCell} colSpan={6}>
                    No users found
                  </TableCell>
                </TableRow>
              )}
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
        userName={selectedUser?.username}
        open={!!selectedUser}
        isPending={isDeleting}
        onClose={() => setSelectedUser(null)}
        onConfirm={handleConfirmDelete}
      />
    </>
  )
}
