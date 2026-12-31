import { useQuery } from '@apollo/client/react'
import type {
  PaymentsQueryQuery,
  PaymentsQueryQueryVariables,
} from '@/shared/api/graphql/generated/graphql'
import { PAYMENTS_QUERY } from '../../../api/graphql/queries'

type PaymentsQueryOptions = Omit<
  useQuery.Options<PaymentsQueryQuery, PaymentsQueryQueryVariables>,
  'query' | 'variables'
>

export const usePaymentsQuery = (
  variables: PaymentsQueryQueryVariables = {},
  options: PaymentsQueryOptions = {}
) => {
  return useQuery(PAYMENTS_QUERY, { ...options, variables })
}
