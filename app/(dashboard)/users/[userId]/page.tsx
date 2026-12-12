import { Suspense } from 'react'
import type { UserProfile } from '@/shared/types'
import { UserProfile as UserProfileContent } from '@/_pages/userProfile'

type ProfilePageProps = {
  params: Promise<UserProfile> | UserProfile
}

export default async function UserProfilePage({ params }: ProfilePageProps) {
  const { userId } = await params

  return (
    <Suspense fallback={<div>Loading user profile...</div>}>
      <UserProfileContent userId={userId} />
    </Suspense>
  )
}
