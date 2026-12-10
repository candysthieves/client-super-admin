import type { User } from '@/entities/user'
import type { SortState, UserStatusFilter } from '../types'
import { UserSortBy } from '../types'

export const getFilteredUsers = (users: User[], statusFilter: UserStatusFilter) => {
  if (statusFilter === 'blocked') {
    return users.filter(user => user.isBanned)
  }

  if (statusFilter === 'notBlocked') {
    return users.filter(user => !user.isBanned)
  }

  return [...users]
}

const compareUsers = (a: User, b: User, field: UserSortBy) => {
  if (field === UserSortBy.CREATED_AT) {
    return new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime()
  }

  return a[field].toLowerCase().localeCompare(b[field].toLowerCase())
}

export const getSortedUsers = (users: User[], sortState: SortState) => {
  if (!sortState) {
    return users
  }

  const direction = sortState.direction === 'asc' ? 1 : -1

  return [...users].sort((a, b) => compareUsers(a, b, sortState.field) * direction)
}
