import { useApolloClient } from '@apollo/client/react'
import { useMutation } from '@tanstack/react-query'
import { GET_USERS } from '@/entities/user'
import { ApiError, isErrorResponse } from '@/shared/api'
import { ToastError, ToastSuccess } from '@/shared/ui'
import { verifyUser } from '../../api'
import { mapVerifyUserDomainError } from '../lib'

export const useVerifyUser = () => {
  const apolloClient = useApolloClient()

  return useMutation({
    mutationFn: verifyUser,

    meta: {
      skipGlobalError: true,
    },

    onSuccess: async () => {
      await apolloClient.refetchQueries({
        include: [GET_USERS],
      })

      ToastSuccess({
        title: 'User verification updated',
        message: 'The user verification status has been updated successfully.',
      })
    },

    onError: error => {
      if (error instanceof ApiError) {
        const isDomainError = mapVerifyUserDomainError(error)
        if (isDomainError && isErrorResponse(error.data)) {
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
