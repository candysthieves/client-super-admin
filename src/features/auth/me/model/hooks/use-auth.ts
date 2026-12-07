'use client'

import type { UserResponse } from '@/shared/types'
import { useAuthMe } from '../queries/use-auth-me'

type UseAuthReturn = {
  user: null | UserResponse
  isLoading: boolean
  isAuthenticated: boolean
  isHydrated: boolean
}

export function useAuth(): UseAuthReturn {
  const { data: user = null, isLoading, isHydrated } = useAuthMe()

  return {
    user,
    isLoading,
    isAuthenticated: !!user,
    isHydrated,
    // isAuthenticated: true,
  }
}
