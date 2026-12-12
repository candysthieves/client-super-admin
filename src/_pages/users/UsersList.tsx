'use client'

import { UserTable } from '@/widgets/users-table'

export function UsersList() {
  return <UserTable />
}

// {
//   users(page: 1, pageSize: 2, sortBy: USERNAME, sortDirection: DESC) {
//   id
//   username
//   и тд...
//   posts {}
// }
// }
