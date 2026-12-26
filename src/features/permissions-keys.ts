import { AdminPersonStatus } from '@/shared/types'

export const providePermissionsKeys = {
  all: ['permissions'] as const,
  permissions: () => [...providePermissionsKeys.all, 'list'] as const,
  admins: (status?: AdminPersonStatus) =>
    [...providePermissionsKeys.all, 'admins', status] as const,
}
