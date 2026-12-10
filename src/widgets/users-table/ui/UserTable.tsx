'use client'

import {
  ActionMenu,
  Block,
  BlockOutline,
  MoreHorizontalOutline,
  Pagination,
  PersonRemoveOutline,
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
import type { User } from '@/entities/user' // ToDo delete this type for mocked data and use from: import {User} from "@/entities/user/model/types";
import { MOCK_USERS } from '@/entities/user'
import { DeleteUserConfirmModal, useDeleteUser } from '@/features/delete-user'
import { formatDate } from '@/shared/lib'
import { SortArrows } from '@/shared/ui'
import s from './UserTable.module.scss'

const DEFAULT_PAGE = 1
const DEFAULT_PAGE_SIZE = 8
const PAGE_SIZE_OPTIONS = [8, 16, 24]

type UserStatusFilter = 'all' | 'blocked' | 'notBlocked' // change in accordance with backend contract

const USER_STATUS_FILTER_OPTIONS: Array<{ label: string; value: UserStatusFilter }> = [
  { label: 'Not selected', value: 'all' },
  { label: 'Blocked', value: 'blocked' },
  { label: 'Not Blocked', value: 'notBlocked' },
]

type SortField = 'createdAt' | 'email' | 'username' // change in accordance with backend contract
type SortDirection = 'asc' | 'desc' // change in accordance with backend contract
type SortState = null | {
  field: SortField
  direction: SortDirection
}

const getFilteredUsers = (users: User[], statusFilter: UserStatusFilter) => {
  if (statusFilter === 'blocked') {
    return users.filter(user => user.isBanned)
  }

  if (statusFilter === 'notBlocked') {
    return users.filter(user => !user.isBanned)
  }

  return [...users]
}

const compareUsers = (a: User, b: User, field: SortField) => {
  if (field === 'createdAt') {
    return new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime()
  }

  return a[field].toLowerCase().localeCompare(b[field].toLowerCase())
}

const getSortedUsers = (users: User[], sortState: SortState) => {
  if (!sortState) {
    return users
  }

  const direction = sortState.direction === 'asc' ? 1 : -1

  return [...users].sort((a, b) => compareUsers(a, b, sortState.field) * direction)
}

type ActionHandlers = {
  onDeleteUser: (user: User) => void
  onMoreInformation: (userId: string) => void
  onToggleBan: (user: User) => void
}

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
  const [sortState, setSortState] = useState<SortState>(null)
  const [statusFilter, setStatusFilter] = useState<UserStatusFilter>('all')
  const [selectedUser, setSelectedUser] = useState<null | User>(null)
  const { mutate: deleteUser, isPending: isDeleting } = useDeleteUser()

  const filteredUsers = getFilteredUsers(MOCK_USERS, statusFilter)
  const sortedUsers = getSortedUsers(filteredUsers, sortState)
  const totalPages = Math.max(1, Math.ceil(sortedUsers.length / pageSize))
  const currentPage = Math.min(Math.max(page, DEFAULT_PAGE), totalPages)
  const startIndex = (currentPage - 1) * pageSize
  const users = sortedUsers.slice(startIndex, startIndex + pageSize)

  const handleDeleteUser = (user: User) => {
    // console.log(`Delete user: id=${user.id}, username=${user.username}`)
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

  const handleToggleBan = (user: User) => {
    const action = user.isBanned ? 'Unban' : 'Ban'

    console.log(
      `${action} user: id=${user.id}, username=${user.username}, isBanned=${user.isBanned}`
    )
  }

  const handleMoreInformation = (userId: string) => {
    router.push(`/users/${userId}`)
  }

  const handleSort = (field: SortField) => {
    setSortState(currentSortState => {
      if (!currentSortState || currentSortState.field !== field) {
        return { field, direction: 'asc' }
      }

      return {
        field,
        direction: currentSortState.direction === 'asc' ? 'desc' : 'asc',
      }
    })
    setPage(DEFAULT_PAGE)
  }

  const handleStatusFilterChange = (value: string) => {
    setStatusFilter(value as UserStatusFilter)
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

  const renderSortableHeader = (label: string, field: SortField) => {
    const direction = sortState?.field === field ? sortState.direction : null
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
          value={statusFilter}
        />
      </div>
      <Table className={s.table}>
        <TableHead>
          <TableRow>
            <TableHeaderCell aria-label={'Ban status'} className={s.statusCell} />
            <TableHeaderCell>User ID</TableHeaderCell>
            {renderSortableHeader('Email', 'email')}
            {renderSortableHeader('Username', 'username')}
            {renderSortableHeader('Date added', 'createdAt')}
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
