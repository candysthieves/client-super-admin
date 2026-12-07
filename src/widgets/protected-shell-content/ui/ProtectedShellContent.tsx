'use client'

import { usePathname, useRouter } from 'next/navigation'
import { ReactNode, useEffect } from 'react'
import { useAuth } from '@/features/auth/me/model/hooks'
import s from './ProtectedShellContent.module.scss'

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

  return <main className={s.content}>{children}</main>
}
