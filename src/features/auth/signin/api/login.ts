import type { LoginRequest, LoginResponse } from '@/shared/model'
import { requestValidated } from '@/shared/api'
import { loginResponseSchema } from '@/shared/model'

export const login = (data: LoginRequest): Promise<LoginResponse> => {
  return requestValidated('/admin/auth/login', loginResponseSchema, {
    method: 'POST',
    body: JSON.stringify(data),
  })
}
