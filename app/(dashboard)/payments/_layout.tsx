import type { ReactNode } from 'react'
import { PermissionRoute } from '@/features/permissions'

export default function PaymentsLayout({ children }: { children: ReactNode }) {
  return <PermissionRoute permission={'payments:read'}>{children}</PermissionRoute> // ToDO refactor 'payments:read' to enum later
}
