import { requestValidated } from '@/shared/api'
import type { BanReasonsResponse } from '../model/types'
import { banReasonsResponseSchema } from '../model/schemas/ban-user.schemas'

export const getBanReasons = (): Promise<BanReasonsResponse> =>
  requestValidated(`/admin/users/ban-reasons`, banReasonsResponseSchema)
