import { ReactNode } from 'react'
import { PermissionRoute } from '@/features/permissions/permission-route'

export default function PaymentsLayout({ children }: { children: ReactNode }) {
  return <PermissionRoute permission={'payments:read'}>{children}</PermissionRoute>
}
