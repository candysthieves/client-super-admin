import { useApolloClient } from '@apollo/client/react'
import { useMutation } from '@tanstack/react-query'
import { GET_USERS } from '@/entities/user'
import { ApiError, isErrorResponse } from '@/shared/api'
import { ToastError, ToastSuccess } from '@/shared/ui'
import { deleteUser } from '../../api'
import { mapDeleteUserDomainError } from '../lib'

export const useDeleteUser = () => {
  const apolloClient = useApolloClient()
  return useMutation({
    mutationFn: deleteUser,

    meta: {
      skipGlobalError: true,
    },

    onSuccess: async () => {
      await apolloClient.refetchQueries({
        include: [GET_USERS],
      })

      ToastSuccess({
        title: 'User deleted',
        message: 'The user has been deleted successfully.',
      })
    },

    onError: error => {
      if (error instanceof ApiError) {
        const isDomainError = mapDeleteUserDomainError(error)
        if (isDomainError) {
          ToastError({
            title: 'Domain Error',
            messages: error.data.errorsMessages,
          })
        }
        return
      }
      ToastError({ messages: 'Something went wrong. Please try again.' })
    },
  })
}
