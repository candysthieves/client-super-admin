'use client'

import type { AdminResponse } from '@/shared/model'
import { useAuthMe } from '../queries/use-auth-me'

type UseAuthReturn = {
  user: AdminResponse | null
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
