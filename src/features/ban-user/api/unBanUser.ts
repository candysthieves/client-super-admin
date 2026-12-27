import { request } from '@/shared/api'

export const unBanUser = (userId: string) =>
  request<void>(`/admin/users/${encodeURIComponent(userId)}/unban`, {
    method: 'PATCH',
  })
