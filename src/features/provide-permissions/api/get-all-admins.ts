import { requestValidated } from '@/shared/api'
import { adminPersonResponseSchema } from '@/shared/model'
import { type AdminPersonResponse, AdminPersonStatus } from '@/shared/types'

type GetAllAdminsParamsProps = {
  status?: AdminPersonStatus
}

export const getAllAdmins = (
  { status }: GetAllAdminsParamsProps = {},
  init?: RequestInit
): Promise<AdminPersonResponse> => {
  const searchParams = new URLSearchParams()

  if (status) {
    searchParams.set('status', status)
  }

  const query = searchParams.toString()

  return requestValidated(
    `/admin/admins${query ? `?${query}` : ''}`,
    adminPersonResponseSchema,
    init
  )
}
