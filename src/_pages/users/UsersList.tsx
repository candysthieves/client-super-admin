'use client'

import { useSuspenseQuery } from '@apollo/client/react'
import { GET_USERS } from '@/entities/user/api/graphql'

export function UsersList() {
  const { data } = useSuspenseQuery(GET_USERS, {
    variables: {
      page: 1,
      pageSize: 2,
    },
  })

  return (
    <div>
      {data.users.map(user => (
        <div key={user.id}>{user.username}</div>
      ))}
    </div>
  )
}
