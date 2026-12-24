import { useSuspenseQuery } from '@apollo/client/react'
import type { GetUsersQueryVariables } from '@/shared/api/graphql/generated/graphql'
import { GET_USERS } from '../../../api/graphql/queries'

export const useUsersQuery = (variables: GetUsersQueryVariables) => {
  return useSuspenseQuery(GET_USERS, {
    fetchPolicy: 'network-only',
    variables,
  })
}
