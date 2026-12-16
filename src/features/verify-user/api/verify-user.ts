import { request } from '@/shared/api'

type VerifyUserParams = {
  isVerified: boolean
  userId: string
}

export const verifyUser = ({ userId, isVerified }: VerifyUserParams) =>
  request<void>(`/admin/users/${encodeURIComponent(userId)}/verification`, {
    method: 'PATCH',
    body: JSON.stringify({ isVerified }),
  })
