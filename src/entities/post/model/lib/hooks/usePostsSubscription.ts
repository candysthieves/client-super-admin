import { useSubscription } from '@apollo/client/react'
import type {
  PostsSubscription,
  PostsSubscriptionVariables,
} from '@/shared/api/graphql/generated/graphql'
import { POSTS_SUBSCRIPTION } from '../../../api/graphql/subscriptions'

type PostSubscriptionOptions = Omit<
  useSubscription.Options<PostsSubscription, PostsSubscriptionVariables>,
  'subscription' | 'variables'
>

export const usePostsSubscription = (
  variables: PostsSubscriptionVariables,
  options: PostSubscriptionOptions = {}
) => {
  return useSubscription(POSTS_SUBSCRIPTION, { ...options, variables })
}
