import { useSubscription } from '@apollo/client/react'
import type { PostsSubscriptionVariables } from '@/shared/api/graphql/generated/graphql'
import { POSTS_SUBSCRIPTION } from '../../../api/graphql/subscriptions'

export const usePostsSubscription = (variables: PostsSubscriptionVariables) => {
  return useSubscription(POSTS_SUBSCRIPTION, { variables })
}
