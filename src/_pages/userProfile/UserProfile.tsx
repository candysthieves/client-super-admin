'use client'

import type { UserProfile as UserProfileProps } from '@/shared/types'
import { useUserQuery } from '@/entities/user'

export function UserProfile({ userId }: UserProfileProps) {
  const { data, error } = useUserQuery(Number(userId))

  return <div>{data.user.username}</div>
}
