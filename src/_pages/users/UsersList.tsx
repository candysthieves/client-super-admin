'use client'

import { useUsersQuery } from '@/entities/user'
import { SortDirection, UserSortBy } from '@/shared/types'

export function UsersList() {
  const { data: usersCollection, error } = useUsersQuery({
    page: 1,
    pageSize: 8,
    sortBy: UserSortBy.CreatedAt,
    sortDirection: SortDirection.Desc,
  })

  return (
    <div>
      {usersCollection.users.map(user => (
        <div key={user.id}>{user.username}</div>
      ))}
    </div>
  )
}
//
// {
//   users(page: 1, pageSize: 2, sortBy: USERNAME, sortDirection: DESC) {
//   id
//   username
//   и тд...
//   posts {}
// }
// }
