import type { AdminResponse } from '@/shared/model'
import { requestValidated } from '@/shared/api'
import { adminResponseSchema } from '@/shared/model'

// method: 'GET'
export const authMe = (): Promise<AdminResponse> =>
  requestValidated('/admin/auth/me', adminResponseSchema)
