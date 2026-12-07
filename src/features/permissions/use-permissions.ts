'use client'

import { useAuth } from '@/features/auth/me/model/hooks'
import { Permission } from '@/features/permissions/types'

export const usePermissions = () => {
  const { user, isSessionResolved } = useAuth()

  const can = (permission: Permission) => {
    // eslint-disable-next-line @typescript-eslint/ban-ts-comment
    // @ts-expect-error
    return user?.permissions?.includes(permission) ?? false // ToDo: add permissions array as authMe object property for Lumos Client and Lumos SuperAdmin
  }

  const canAny = (permissions: Permission[]) => {
    return permissions.some(can)
  }

  const canAll = (permissions: Permission[]) => {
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
