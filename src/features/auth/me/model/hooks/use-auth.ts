'use client'

import { useAuthMe } from '../queries/use-auth-me'
import { MeResponse } from '../types'

type UseAuthReturn = {
  user: MeResponse | null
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
