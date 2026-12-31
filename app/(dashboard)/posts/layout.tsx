import type { ReactNode } from 'react'
import { PermissionRoute } from '@/features/permissions'
import { PERMISSIONS } from '@/shared/constants'

export default function PostsLayout({ children }: { children: ReactNode }) {
  return <PermissionRoute permission={PERMISSIONS.PostsRead}>{children}</PermissionRoute>
}
