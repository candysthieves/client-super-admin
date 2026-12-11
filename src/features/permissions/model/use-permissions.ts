'use client'

import { useAuth } from '@/features/auth/me'
import type { Permission } from './types'
import { Permissions } from './permissions'

export const usePermissions = () => {
  const { user, isSessionResolved } = useAuth()

  const can = (permission: Permission): boolean => {
    const userPermissions = user?.permissions

    if (!userPermissions) return false

    return (
      userPermissions.includes(Permissions.AllSuperAdmin) || userPermissions.includes(permission)
    )
  }

  const canAny = (permissions: Permission[]): boolean => {
    return permissions.some(can)
  }

  const canAll = (permissions: Permission[]): boolean => {
    return permissions.every(can)
  }

  return {
    can,
    canAny,
    canAll,
    isReady: isSessionResolved,
  }
}

// How to use:
// const { can } = usePermissions()
// const canDeleteUser = can(Permissions.UsersDelete)
// or
// const { canAny } = usePermissions()
// const canManageUsers = canAny([
//   Permissions.UsersBlock,
//   Permissions.UsersDelete,
// ])
