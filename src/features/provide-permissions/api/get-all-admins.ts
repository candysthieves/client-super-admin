import { requestValidated } from '@/shared/api'
import { adminPersonResponseSchema } from '@/shared/model'
import { type AdminPersonResponse, AdminPersonStatus } from '@/shared/types'

type GetAllAdminsParams = {
  status?: AdminPersonStatus
}

export const getAllAdmins = (
  { status = AdminPersonStatus.Admin }: GetAllAdminsParams = {},
  init?: RequestInit
): Promise<AdminPersonResponse> => {
  const searchParams = new URLSearchParams()

  searchParams.set('status', String(status))

  return requestValidated(
    `/admin/admins${searchParams.toString()}`,
    adminPersonResponseSchema,
    init
  )
}
