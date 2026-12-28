import type { ReactNode } from 'react'
import { PermissionRoute } from '@/features/permissions'
import { PERMISSIONS } from '@/shared/constants'

export default function UsersLayout({ children }: { children: ReactNode }) {
  return <PermissionRoute permission={PERMISSIONS.UsersRead}>{children}</PermissionRoute>
}
