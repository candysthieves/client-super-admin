'use client'

import { useAuthMe } from '@/features/auth/me/model/queries/use-auth-me'
import { UserResponse } from '@/shared/types'

type UseAuthReturn = {
  user: null | UserResponse
  isLoading: boolean
  isAuthenticated: boolean
  isHydrated: boolean
  isSessionResolved: boolean
}

export function useAuth(): UseAuthReturn {
  const { data: user = null, isLoading, isHydrated } = useAuthMe()

  return {
    user,
    isLoading,
    isAuthenticated: !!user,
    isHydrated,
    isSessionResolved: isHydrated && !isLoading,
  }
}
