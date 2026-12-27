import { useApolloClient } from '@apollo/client/react'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { postKeys } from '@/entities/post/model/postKeys'
import { GET_USER } from '@/entities/user'
import { mapEditPostDomainError } from '@/features/edit-post/model/lib'
import { ApiError } from '@/shared/api'
import { ToastError } from '@/shared/ui'
import { editPost } from '../../api'

type EditPostInput = {
  postId: string
  description: string
}

export const useEditPost = () => {
  const apolloClient = useApolloClient()
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: ({ postId, description }: EditPostInput) => editPost(postId, description),

    onSuccess: async (_data, variables) => {
      await Promise.all([
        // Refresh REST post details.
        queryClient.invalidateQueries({
          queryKey: postKeys.post(variables.postId),
        }),

        // Refresh GraphQL user posts.
        apolloClient.refetchQueries({
          include: [GET_USER],
        }),
      ])
    },
    onError: error => {
      if (error instanceof ApiError) {
        const isDomainError = mapEditPostDomainError(error)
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
