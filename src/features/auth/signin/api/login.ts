import { requestValidated } from '@/shared/api'
import { type LoginRequest, type LoginResponse, loginResponseSchema } from '@/shared/model'

export const login = (data: LoginRequest): Promise<LoginResponse> => {
  return requestValidated('/admin/auth/login', loginResponseSchema, {
    method: 'POST',
    body: JSON.stringify(data),
  })
}
