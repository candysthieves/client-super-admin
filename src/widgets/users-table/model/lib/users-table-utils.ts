import type { TableUser, UserStatusFilter } from '../types'

export const getFilteredUsers = (users: TableUser[], statusFilter: UserStatusFilter) => {
  if (statusFilter === 'blocked') {
    return users.filter(user => user.isBanned)
  }

  if (statusFilter === 'notBlocked') {
    return users.filter(user => !user.isBanned)
  }

  return [...users]
}
