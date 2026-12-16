import { useMutation } from '@tanstack/react-query'
import type { ProvidePermissionsResponse } from '@/shared/types'
import { ApiError } from '@/shared/api'
import { ToastError, ToastSuccess } from '@/shared/ui'
import { providePermissions } from '../../api'
import { mapProvidePermissionsDomainError } from '../../model/lib'

export const useProvidePermissions = ({ moderatorId }: { moderatorId: string }) => {
  return useMutation({
    mutationFn: (data: ProvidePermissionsResponse) => providePermissions(moderatorId, data),

    meta: {
      skipGlobalError: true,
    },

    onSuccess: async () => {
      // ToDo: add invalidation of get all admins Tanstack cash here

      ToastSuccess({
        title: 'Permissions updated',
        message: 'Permissions updated successfully',
      })
    },

    onError: error => {
      if (error instanceof ApiError) {
        const isDomainError = mapProvidePermissionsDomainError(error)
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
