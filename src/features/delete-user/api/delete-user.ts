import { request } from '@/shared/api'

export const deleteUser = (userId: string) =>
  request<void>(`/admin/users/${encodeURIComponent(userId)}`, {
    method: 'DELETE',
  })
