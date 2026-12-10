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
      {/*@ts-expect-error Apollo returns `user` as `unknown` until codegen types are generated // ToDO refactor later when types by GraphQL schema will be generated*/}
      {data.users.map(user => (
        <div key={user.id}>{user.username}</div>
      ))}
    </div>
  )
}
