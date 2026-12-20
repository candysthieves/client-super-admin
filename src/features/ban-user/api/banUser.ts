import { request } from '@/shared/api'
import { BanUserRequest } from '../model'

export const banUser = (userId: string, body: BanUserRequest) =>
  request<void>(`/admin/users/${encodeURIComponent(userId)}/ban`, {
    method: 'PATCH',
    body: JSON.stringify(body),
  })
