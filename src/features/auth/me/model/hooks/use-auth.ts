'use client'

import type { UserResponse } from '@/shared/model'
import { useAuthMe } from '../queries/use-auth-me'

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
