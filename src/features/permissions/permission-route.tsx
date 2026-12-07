'use client'

import { useRouter } from 'next/navigation'
import { ReactNode } from 'react'
import { useEffect } from 'react'
import { Permission } from '@/features/permissions/types'
import { usePermissions } from './use-permissions'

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
