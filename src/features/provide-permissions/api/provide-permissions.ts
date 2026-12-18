import type { ProvidePermissionsRequest } from '@/shared/types'
import { request } from '@/shared/api'

export const providePermissions = (moderatorId: string, body: ProvidePermissionsRequest) =>
  request<void>(`/admin/moderators/${encodeURIComponent(moderatorId)}/permissions`, {
    method: 'PUT',
    body: JSON.stringify(body),
  })
