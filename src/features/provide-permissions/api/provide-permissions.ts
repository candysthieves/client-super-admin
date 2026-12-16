import type { ProvidePermissionsResponse } from '@/shared/types'
import { request } from '@/shared/api'

export const providePermissions = (moderatorId: string, body: ProvidePermissionsResponse) =>
  request<void>(`/admin/moderators/${encodeURIComponent(moderatorId)}/permissions`, {
    method: 'PATCH',
    body: JSON.stringify(body),
  })
