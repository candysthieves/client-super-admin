import type { UserResponse } from '@/shared/model'
import { requestValidated } from '@/shared/api'
import { userResponseSchema } from '@/shared/model'

// method: 'GET'
export const authMe = (): Promise<UserResponse> => requestValidated('/auth/me', userResponseSchema)
