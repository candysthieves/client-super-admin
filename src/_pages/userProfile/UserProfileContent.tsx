'use client'

import { ArrowBackOutline } from '@candy.thieves/ui-kit-lumos'
import { useSearchParams } from 'next/navigation'
import { useMemo } from 'react'
import { useUserQuery } from '@/entities/user'
import { BackToButton } from '@/shared/ui/components/BackToButton'
import { UserDetails, UserDetailsData } from '@/widgets/user-details'
import { UserDetailsPart } from '@/widgets/user-details/model'
import { parseUserPaymentsTableQuery } from '@/widgets/user-details/ui/user-payments-table/model/url-query'
import { parseUserPostsQuery } from '@/widgets/user-details/ui/user-posts/model/url-query'

type UserProfileContentProps = {
  userId: string
  part?: UserDetailsPart
}

export function UserProfileContent({ userId, part }: UserProfileContentProps) {
  const searchParams = useSearchParams()

  const paymentsQuery = useMemo(() => parseUserPaymentsTableQuery(searchParams), [searchParams])

  const postsQuery = useMemo(() => parseUserPostsQuery(searchParams), [searchParams])

  const { data } = useUserQuery(Number(userId), {
    paymentsPage: paymentsQuery.page,
    paymentsPageSize: paymentsQuery.pageSize,
    paymentsSortBy: paymentsQuery.sort?.field,
    paymentsSortDirection: paymentsQuery.sort?.direction,

    postsPage: postsQuery.page,
    postsPageSize: postsQuery.pageSize,
    postsSortBy: postsQuery.sortBy,
    postsSortDirection: postsQuery.sortDirection,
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
