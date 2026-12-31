import { skipToken, useSuspenseQuery } from '@apollo/client/react'
import type { GetUserQueryVariables } from '@/shared/api/graphql/generated/graphql'
import { GET_USER } from '../../../api/graphql/queries'

type UserQueryOptions = Pick<
  GetUserQueryVariables,
  | 'paymentsPage'
  | 'paymentsPageSize'
  | 'paymentsSortBy'
  | 'paymentsSortDirection'
  | 'postsPage'
  | 'postsPageSize'
  | 'postsSortBy'
  | 'postsSortDirection'
>

export const useUserQuery = (id: number, variables: UserQueryOptions, enabled = true) => {
  return useSuspenseQuery(
    GET_USER,
    enabled
      ? {
          variables: {
            id,
            ...variables,
          },
        }
      : skipToken
  )
}
