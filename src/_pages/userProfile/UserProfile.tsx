'use client'

import type { UserProfile as UserProfileProps } from '@/shared/types'
import { useUserQuery } from '@/entities/user'

export function UserProfile({ userId }: UserProfileProps) {
  const { data, error } = useUserQuery(Number(userId))

  if (!data.user) {
    // т.к. по контракту от бэкенд user может быть null в ответе
    return <div>User not found</div>
  }

  return <div>{data.user.username}</div>
}
