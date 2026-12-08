'use client'

import type { ReactNode } from 'react'
import { useRouter } from 'next/navigation'
import { useEffect } from 'react'
import type { Permission } from '../../model/types'
import { usePermissions } from '../../model/use-permissions'

type Props = {
  permission: Permission
  children: ReactNode
}

export const PermissionRoute = ({ permission, children }: Props) => {
  const router = useRouter()
  const { can, isReady } = usePermissions()

  const hasAccess = can(permission)

  useEffect(() => {
    if (isReady && !hasAccess) {
      router.replace('/forbidden')
    }
  }, [isReady, hasAccess, router])

  if (!isReady || !hasAccess) {
    return null
  }

  return children
}

// used in payments -> _layout.tsx
