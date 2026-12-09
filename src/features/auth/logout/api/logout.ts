import { request } from '@/shared/api'

export const logout = () =>
  request<void>('/admin/auth/logout', {
    method: 'POST',
  })
