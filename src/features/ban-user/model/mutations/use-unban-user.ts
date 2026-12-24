import { useApolloClient } from '@apollo/client/react'
import { useMutation } from '@tanstack/react-query'
import { GET_USERS } from '@/entities/user'
import { ApiError } from '@/shared/api'
import { ToastError, ToastSuccess } from '@/shared/ui'
import { unBanUser } from '../../api/unBanUser'
import { banUserKeys } from '../../ban-user-keys'
import { mapBanUserDomainError } from '../lib'

export function useUnBanUser(userId: string) {
  const apolloClient = useApolloClient()
  return useMutation({
    mutationKey: banUserKeys.unBan(),
    mutationFn: () => unBanUser(userId),

    meta: {
      skipGlobalError: true,
    },

    onSuccess: async () => {
      await apolloClient.refetchQueries({
        include: [GET_USERS],
      })

      ToastSuccess({
        title: 'User unblocked',
        message: 'User successfully unblocked',
      })
    },

    onError: error => {
      if (error instanceof ApiError) {
        const isDomainError = mapBanUserDomainError(error)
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
