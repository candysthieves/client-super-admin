'use client'

import { Suspense } from 'react'
import type { UserDetailsPart } from '@/widgets/user-details/model'
import { UserProfileContent } from './UserProfileContent'
import { UserProfileSkeleton } from './UserProfileSkeleton'

export type UserProfileParams = {
  userId: string
  part?: UserDetailsPart
}

export function UserProfile({ userId, part }: UserProfileParams) {
  return (
    <Suspense fallback={<UserProfileSkeleton />}>
      <UserProfileContent userId={userId} part={part} />
    </Suspense>
  )
}
