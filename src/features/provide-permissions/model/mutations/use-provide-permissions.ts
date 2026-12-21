import { useMutation, useQueryClient } from '@tanstack/react-query'
import type { ProvidePermissionsRequest } from '@/shared/types'
import { providePermissionsKeys } from '@/features/permissions-keys'
import { ApiError } from '@/shared/api'
import { ToastError, ToastSuccess } from '@/shared/ui'
import { providePermissions } from '../../api'
import {
  mapProvidePermissionsDomainError,
  mapProvidePermissionsValidationError,
} from '../../model/lib'

export const useProvidePermissions = ({ moderatorId }: { moderatorId: string }) => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (data: ProvidePermissionsRequest) => providePermissions(moderatorId, data),

    meta: {
      skipGlobalError: true,
    },

    onSuccess: async () => {
      // ToDo: Check for onSettled
      await queryClient.invalidateQueries({
        queryKey: providePermissionsKeys.admins(),
      })

      ToastSuccess({
        title: 'Permissions updated',
        message: 'Permissions updated successfully',
      })
    },

    onError: error => {
      if (error instanceof ApiError) {
        const isValidationError = mapProvidePermissionsValidationError(error)
        const isDomainError = mapProvidePermissionsDomainError(error)

        if (isValidationError) {
          ToastError({
            title: 'Validation Error',
            messages: error.data.errorsMessages,
          })
        } else if (isDomainError) {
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
