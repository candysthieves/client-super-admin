'use client'

import { ArrowBackOutline, Typography } from '@candy.thieves/ui-kit-lumos'
import { useSearchParams } from 'next/navigation'
import { useMemo } from 'react'
import { useUserQuery } from '@/entities/user'
import { usePermissions } from '@/features/permissions'
import { PERMISSIONS } from '@/shared/constants'
import { BackToButton } from '@/shared/ui/components/BackToButton'
import { UserDetails, UserDetailsData } from '@/widgets/user-details'
import { UserDetailsPart } from '@/widgets/user-details/model'
import { parseUserPaymentsTableQuery } from '@/widgets/user-details/ui/user-payments-table/model/url-query'
import { parseUserPostsQuery } from '@/widgets/user-details/ui/user-posts/model/url-query'
import s from '@/widgets/users-table/ui/UserTable.module.scss'

type UserProfileContentProps = {
  userId: string
  part?: UserDetailsPart
}

const REQUIRED_USER_PROFILE_PERMISSIONS = [
  PERMISSIONS.UsersRead,
  PERMISSIONS.PostsRead,
  PERMISSIONS.PaymentsRead,
]

const USER_PROFILE_PERMISSION_ALERT_MESSAGE = `Access denied, you need next permissions: ${REQUIRED_USER_PROFILE_PERMISSIONS.join(', ')}`

export function UserProfileContent({ userId, part }: UserProfileContentProps) {
  const { canAll, isReady } = usePermissions()

  const hasAllPermissionsToUserProfile = isReady && canAll(REQUIRED_USER_PROFILE_PERMISSIONS)

  const searchParams = useSearchParams()

  const paymentsQuery = useMemo(() => parseUserPaymentsTableQuery(searchParams), [searchParams])

  const postsQuery = useMemo(() => parseUserPostsQuery(searchParams), [searchParams])

  const { data } = useUserQuery(
    Number(userId),
    {
      paymentsPage: paymentsQuery.page,
      paymentsPageSize: paymentsQuery.pageSize,
      paymentsSortBy: paymentsQuery.sort?.field,
      paymentsSortDirection: paymentsQuery.sort?.direction,

      postsPage: postsQuery.page,
      postsPageSize: postsQuery.pageSize,
      postsSortBy: postsQuery.sortBy,
      postsSortDirection: postsQuery.sortDirection,
    },
    hasAllPermissionsToUserProfile
  )

  return (
    <>
      <BackToButton title={'Back to Users List'} href={'/users'} icon={<ArrowBackOutline />} />

      {isReady ? (
        hasAllPermissionsToUserProfile ? (
          <>
            <UserDetails user={data?.user ?? null} />
            <UserDetailsData user={data?.user ?? null} part={part} />
          </>
        ) : (
          <Typography color={'var(--color-light-900)'} className={s.emptyMessage} mt={'1.5rem'}>
            {USER_PROFILE_PERMISSION_ALERT_MESSAGE}
          </Typography>
        )
      ) : null}
    </>
  )
}
