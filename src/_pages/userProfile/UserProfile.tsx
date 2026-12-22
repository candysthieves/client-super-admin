'use client'

import { ArrowBackOutline } from '@candy.thieves/ui-kit-lumos'
import { useUserQuery } from '@/entities/user'
import { BackToButton } from '@/shared/ui/components/BackToButton'
import { UserDetails, UserDetailsData } from '@/widgets/user-details'
import { UserDetailsPart } from '@/widgets/user-details/model'

export type UserProfileParams = { userId: string; part?: UserDetailsPart }

export function UserProfile({ userId, part }: UserProfileParams) {
  const { data: userData } = useUserQuery(Number(userId))

  return (
    <>
      <BackToButton title={'Back to Users List'} href={'/users'} icon={<ArrowBackOutline />} />
      <UserDetails user={userData?.user ?? null} />
      <UserDetailsData userId={userId} part={part} />
    </>
  )
}
