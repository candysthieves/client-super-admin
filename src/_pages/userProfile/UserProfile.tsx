'use client'

import { ArrowBackOutline } from '@candy.thieves/ui-kit-lumos'
import { useUserQuery } from '@/entities/user'
import { BackToButton } from '@/shared/ui/components/BackToButton'
import { type UserDetailsPart, UserDetailsTabs } from '@/widgets/user-details-tabs'
import { UserDetails } from '@/widgets/user-details/ui/UserDetails'

export type UserProfileParams = { userId: string; part?: UserDetailsPart }

export function UserProfile({ userId, part }: UserProfileParams) {
  const { data: userData } = useUserQuery(Number(userId))

  return (
    <>
      <BackToButton title={'Back to Users List'} href={'/users'} icon={<ArrowBackOutline />} />
      <UserDetails user={userData?.user ?? null} />
      <UserDetailsTabs userId={userId} part={part} />
    </>
  )
}
