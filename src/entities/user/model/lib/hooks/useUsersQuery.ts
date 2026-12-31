import { skipToken, useSuspenseQuery } from '@apollo/client/react'
import type { GetUsersQueryVariables } from '@/shared/api/graphql/generated/graphql'
import { GET_USERS } from '../../../api/graphql/queries'

export const useUsersQuery = (variables: GetUsersQueryVariables, enabled = true) => {
  return useSuspenseQuery(
    GET_USERS,
    enabled
      ? {
          fetchPolicy: 'network-only',
          variables,
        }
      : skipToken
  )
}
