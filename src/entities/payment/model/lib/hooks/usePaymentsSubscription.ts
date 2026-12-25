import { useSubscription } from '@apollo/client/react'
import type {
  PaymentsSubscription,
  PaymentsSubscriptionVariables,
} from '@/shared/api/graphql/generated/graphql'
import { PAYMENTS_SUBSCRIPTION } from '../../../api/graphql/subscriptions'

type PaymentsSubscriptionOptions = Omit<
  useSubscription.Options<PaymentsSubscription, PaymentsSubscriptionVariables>,
  'subscription' | 'variables'
>

export const usePaymentsSubscription = (
  variables: PaymentsSubscriptionVariables = {},
  options: PaymentsSubscriptionOptions = {}
) => {
  return useSubscription(PAYMENTS_SUBSCRIPTION, { ...options, variables })
}
