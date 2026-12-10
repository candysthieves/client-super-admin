'use client'

import { usePathname, useRouter } from 'next/navigation'
import { type ReactNode, useEffect } from 'react'
import { useAuth } from '@/features/auth/me'

export const ProtectedShellContent = ({ children }: { children: ReactNode }) => {
  const pathname = usePathname()
  const router = useRouter()
  const { isAuthenticated, isHydrated, isLoading, isSessionResolved } = useAuth()

  const isPublicRoute = pathname === '/'

  useEffect(() => {
    if (isSessionResolved && !isAuthenticated && !isPublicRoute) {
      router.replace('/')
    }
  }, [isSessionResolved, isAuthenticated, isPublicRoute, router])

  if (!isHydrated || isLoading || (!isAuthenticated && !isPublicRoute)) {
    return <div>Loading....</div> // change Loading... later
  }

  return <>{children}</>
}
