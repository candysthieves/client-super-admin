'use client'

import { ArrowBackOutline } from '@candy.thieves/ui-kit-lumos'
import { useSearchParams } from 'next/navigation'
import { useMemo } from 'react'
import { useUserQuery } from '@/entities/user'
import { BackToButton } from '@/shared/ui/components/BackToButton'
import { UserDetails, UserDetailsData } from '@/widgets/user-details'
import { UserDetailsPart } from '@/widgets/user-details/model'
import { parseUserPaymentsTableQuery } from '@/widgets/user-details/ui/user-payments-table/model/url-query'

export type UserProfileParams = { userId: string; part?: UserDetailsPart }

export function UserProfile({ userId, part }: UserProfileParams) {
  const searchParams = useSearchParams()

  const query = useMemo(() => parseUserPaymentsTableQuery(searchParams), [searchParams])

  const { data } = useUserQuery(Number(userId), {
    paymentsPage: query.page,
    paymentsPageSize: query.pageSize,
    paymentsSortBy: query.sort?.field,
    paymentsSortDirection: query.sort?.direction,
  })

  const userData = data?.user ?? null

  return (
    <>
      <BackToButton title={'Back to Users List'} href={'/users'} icon={<ArrowBackOutline />} />
      <UserDetails user={userData} />
      <UserDetailsData user={userData} part={part} />
    </>
  )
}
