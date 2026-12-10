import { requestValidated } from '@/shared/api'
import type { MeResponse } from '../model/types'
import { meResponseSchema } from '../model/schemas/me-schemas'

// method: 'GET'
export const authMe = (): Promise<MeResponse> =>
  requestValidated('/admin/auth/me', meResponseSchema)
