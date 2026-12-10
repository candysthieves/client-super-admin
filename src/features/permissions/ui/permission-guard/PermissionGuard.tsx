// Компонент защиты UI
'use client'

import type { ReactNode } from 'react'
import type { Permission } from '../../model/types'
import { usePermissions } from '../../model/use-permissions'

type Props = {
  permission?: Permission
  permissions?: Permission[]
  mode?: 'all' | 'any'
  children: ReactNode
  fallback?: ReactNode
}

export const PermissionGuard = ({
  permission,
  permissions,
  mode = 'any',
  children,
  fallback = null,
}: Props) => {
  const { can, canAny, canAll, isReady } = usePermissions()

  if (!isReady) return null

  const hasAccess = permission
    ? can(permission)
    : permissions
      ? mode === 'all'
        ? canAll(permissions)
        : canAny(permissions)
      : false

  return hasAccess ? children : fallback
}

// <PermissionGuard permission={Permissions.UsersDelete}>
//   <Button onClick={handleDelete}>Delete user</Button>
// </PermissionGuard>
// or
// <PermissionGuard
//   permissions={[
//     Permissions.UsersBlock,
//     Permissions.UsersDelete,
//   ]}
// >
//   <UserActions />
// </PermissionGuard>
