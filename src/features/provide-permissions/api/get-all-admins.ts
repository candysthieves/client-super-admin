import { requestValidated } from '@/shared/api'
import { adminPersonResponseSchema } from '@/shared/model'
import { type AdminPersonResponse, AdminPersonStatus } from '@/shared/types'

type GetAllAdminsParams = {
  status?: AdminPersonStatus
}

export const getAllAdmins = (
  { status }: GetAllAdminsParams = { status: AdminPersonStatus.Admin },
  init?: RequestInit
): Promise<AdminPersonResponse> => {
  const searchParams = new URLSearchParams()

  if (status !== undefined) {
    searchParams.set('status', String(status))
  }

  const query = searchParams.toString()
  const resultQuery = query ? `?${query}` : ''

  return requestValidated(`/admin/admins${resultQuery}`, adminPersonResponseSchema, init)
}
