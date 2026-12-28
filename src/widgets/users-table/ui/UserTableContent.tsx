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
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeaderCell,
  TableRow,
} from '@candy.thieves/ui-kit-lumos'
import { useUsersQuery } from '@/entities/user'
import { usePermissions } from '@/features/permissions'
import { DEFAULT_PAGE_SIZE, PAGE_SIZE_OPTIONS, PERMISSIONS } from '@/shared/constants'
import { formatDate } from '@/shared/lib'
import { type Permission, SortDirection, UserSortBy } from '@/shared/types'
import { SortArrows } from '@/shared/ui'
import type { ActionHandlers, TableUser, UserStatusFilter, UsersTableQuery } from '../model/types'
import s from './UserTable.module.scss'

const STATUS_FILTER_TO_IS_BANNED: Record<UserStatusFilter, boolean | undefined> = {
  all: undefined,
  blocked: true,
  notBlocked: false,
}

const getActionItems = (
  user: TableUser,
  handlers: ActionHandlers,
  can: (permission: Permission) => boolean
) => [
  ...(can(PERMISSIONS.UsersDelete)
    ? [
        {
          id: 'delete-user',
          icon: <PersonRemoveOutline size={18} />,
          label: 'Delete User',
          onSelect: () => handlers.onDeleteUser(user),
        },
      ]
    : []),

  ...(can(user.isBanned ? PERMISSIONS.UsersUnblock : PERMISSIONS.UsersBlock)
    ? [
        {
          id: 'toggle-ban',
          icon: user.isBanned ? <BlockOutline size={18} /> : <Block size={18} />,
          label: user.isBanned ? 'Unban in the system' : 'Ban in the system',
          onSelect: () => handlers.onToggleBan(user),
        },
      ]
    : []),

  ...(can(PERMISSIONS.VerificationApprove)
    ? [
        {
          id: 'toggle-verify',
          icon: (
            <Paid
              size={18}
              color={user.isVerified ? 'var(--color-dark-100)' : 'var(--color-accent-100)'}
            />
          ),
          label: user.isVerified ? 'Unverify user' : 'Verify user',
          onSelect: () => handlers.onToggleVerify(user),
        },
      ]
    : []),

  ...(can(PERMISSIONS.UsersRead)
    ? [
        {
          id: 'more-information',
          icon: <MoreHorizontalOutline size={18} />,
          label: 'More Information',
          onSelect: () => handlers.onMoreInformation(user.id),
        },
      ]
    : []),
]

type UserTableContentProps = {
  query: UsersTableQuery
  actionHandlers: ActionHandlers
  onSort: (field: UserSortBy) => void
  onPageChange: (page: number) => void
  onPageSizeChange: (pageSize: number) => void
}

export const UserTableContent = ({
  query,
  actionHandlers,
  onSort,
  onPageChange,
  onPageSizeChange,
}: UserTableContentProps) => {
  const { page, pageSize } = query
  const { can, isReady } = usePermissions()

  const { data } = useUsersQuery({
    page,
    pageSize,
    isBanned: STATUS_FILTER_TO_IS_BANNED[query.statusFilter],
    searchByUsername: query.search || undefined,
    sortBy: query.sort?.field,
    sortDirection: query.sort?.direction,
  })

  const users = data?.users.items ?? []
  const totalPages = data?.users.totalPages ?? 1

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
        <button className={s.sortButton} onClick={() => onSort(field)} type={'button'}>
          {label}
          <SortArrows direction={direction} />
        </button>
      </TableHeaderCell>
    )
  }

  return (
    <>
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
                      {isReady && (
                        <ActionMenu
                          ariaLabel={`Actions for ${user.username}`}
                          items={getActionItems(user, actionHandlers, can)}
                        />
                      )}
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
          currentPage={page}
          onPageChange={onPageChange}
          onPageSizeChange={onPageSizeChange}
          pageCount={totalPages}
          pageSize={pageSize}
          pageSizeOptions={PAGE_SIZE_OPTIONS}
        />
      )}
    </>
  )
}
