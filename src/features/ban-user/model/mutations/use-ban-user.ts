import { useMutation } from '@tanstack/react-query'
import { ApiError } from '@/shared/api'
import { ToastError, ToastSuccess } from '@/shared/ui'
import type { BanUserRequest } from '../../model'
import { banUser } from '../../api/banUser'
import { banUserKeys } from '../../ban-user-keys'
import { mapBanUserDomainError } from '../lib'

export function useBanUser(userId: string) {
  // const apolloClient = useApolloClient() ToDO: add when Apollo client will be installed

  return useMutation({
    mutationKey: banUserKeys.ban(),
    mutationFn: (body: BanUserRequest) => banUser(userId, body),

    meta: {
      skipGlobalError: true,
    },

    onSuccess: () => {
      // Обновление списка пользователей после успешного бана
      // await apolloClient.refetchQueries({ ToDO: add when Apollo client will be installed
      //   include: [GET_ALL_USERS],
      // })

      ToastSuccess({
        title: 'User banned',
        message: 'The user has been banned successfully',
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
