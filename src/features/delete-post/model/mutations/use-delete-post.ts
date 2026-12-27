import { useApolloClient } from '@apollo/client/react'
import { useMutation } from '@tanstack/react-query'
import { mapDeletePostDomainError } from '@/features/delete-post/model/lib'
import { ApiError } from '@/shared/api'
import { ToastError, ToastSuccess } from '@/shared/ui'
import { deletePost } from '../../api'

export function useDeletePost(userId?: string) {
  const apolloClient = useApolloClient()

  return useMutation({
    mutationFn: (postId: string) => deletePost(postId),
    meta: {
      skipGlobalError: true,
    },
    onSuccess: async (_, postId) => {
      ToastSuccess({ message: 'Post permanently deleted' })

      if (userId) {
        const userCacheId = apolloClient.cache.identify({
          __typename: 'User',
          id: Number(userId),
        })

        if (userCacheId) {
          apolloClient.cache.evict({
            id: userCacheId,
            fieldName: 'posts',
          })

          apolloClient.cache.gc()
        }
      }
    },
    onError: error => {
      if (error instanceof ApiError) {
        const isDomainError = mapDeletePostDomainError(error)
        if (isDomainError) {
          ToastError({
            title: 'Domain Error',
            messages: error.data.errorsMessages,
          })
        }
        return
      }
      ToastError({ messages: 'Something went wrong. Please try again' })
    },
  })
}
