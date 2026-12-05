import { requestValidated } from '@/shared/api'
import { userResponseSchema } from '@/shared/model/schemas'
import { UserResponse } from '@/shared/types'

// method: 'GET'
export const authMe = (): Promise<UserResponse> => requestValidated('/auth/me', userResponseSchema)
