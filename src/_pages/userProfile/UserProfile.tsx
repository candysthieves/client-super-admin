// import type { UserProfile } from '@/shared/types'
//
// export async function UserProfile({ userId }: UserProfile) {
//   return <>{`User: ${userId}`}</>
// }
'use client'

import { useSuspenseQuery } from '@apollo/client/react'
import type { UserProfile } from '@/shared/types'
import { GET_USER } from '@/entities/user/api/graphql'

export function UserProfile({ userId }: UserProfile) {
  const { data } = useSuspenseQuery(GET_USER, {
    variables: {
      id: Number(userId),
    },
  })
  // @ts-expect-error Apollo returns `user` as `unknown` until codegen types are generated
  return <div>{data.user.username}</div> // ToDO refactor later when types by GraphQL schema will be generated
}
