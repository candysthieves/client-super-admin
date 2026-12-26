import type { PermissionDataResponse } from '@/shared/types'
import { requestValidated } from '@/shared/api'
import { permissionDataResponseSchema } from '@/shared/model'

export const getAllPermissions = (): Promise<PermissionDataResponse> =>
  requestValidated(`/admin/permissions`, permissionDataResponseSchema)
