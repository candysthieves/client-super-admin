// import { useQuery } from '@apollo/client/react'
// import { GET_USERS } from '../../../api/graphql/queries'
//
// export const useUsersQuery = (page: number, pageSize: number) => {
//   return useQuery(GET_USERS, {
//     variables: {
//       page,
//       pageSize,
//     },
//   })
// }

import { useSuspenseQuery } from '@apollo/client/react'
import type { GetUsersQueryVariables } from '@/shared/api/graphql/generated/graphql'
import { GET_USERS } from '../../../api/graphql/queries'

export const useUsersQuery = (variables: GetUsersQueryVariables) => {
  return useSuspenseQuery(GET_USERS, {
    fetchPolicy: 'network-only',
    variables,
  })
}
