import { useMutation, useQueryClient } from '@tanstack/react-query'
import type { LoginRequest } from '@/shared/types'
import { ACCESS_TOKEN_LS_KEY } from '@/shared/constants'
import { authKeys } from '../../../auth-keys'
import { login } from '../../api'

export function useLogin() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (data: LoginRequest) => login(data),
    meta: {
      skipGlobalError: true,
    },
    onSuccess: response => {
      localStorage.setItem(ACCESS_TOKEN_LS_KEY, response.accessToken)

      queryClient.invalidateQueries({
        queryKey: authKeys.me(),
      })
      // queryClient.removeQueries({
      //   queryKey: profileKeys.all,
      // })
    },
  })
}
