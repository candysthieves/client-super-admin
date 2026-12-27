'use client'

import { useAuth } from '@/features/auth/me'
import { PERMISSIONS } from '@/shared/constants'
import { Permission } from '@/shared/types'

export const usePermissions = () => {
  const { user, isSessionResolved } = useAuth()

  const can = (permission: Permission): boolean => {
    const userPermissions = user?.permissions

    if (!userPermissions) return false

    return (
      userPermissions.includes(PERMISSIONS.AllSuperAdmin) || userPermissions.includes(permission)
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
