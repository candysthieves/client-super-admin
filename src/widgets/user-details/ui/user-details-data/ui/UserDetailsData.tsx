import type { ComponentType } from 'react'
import type { GetUserQuery } from '@/shared/api/graphql/generated/graphql'
import {
  FollowersTab,
  FollowingTab,
  PaymentsTab,
  PostsTab,
} from '@/widgets/user-details/ui/user-details-content'
import {
  DEFAULT_USER_DETAILS_PART,
  type UserDetailsPart,
  UserDetailsTabs,
} from '@/widgets/user-details/ui/user-details-tabs'
import type { UserTabProps } from '../../../model'

export type UserDetailsTablesProps = {
  user: GetUserQuery['user']
  part?: UserDetailsPart
}

const CONTENT: Record<UserDetailsPart, ComponentType<UserTabProps>> = {
  posts: PostsTab,
  payments: PaymentsTab,
  followers: FollowersTab,
  following: FollowingTab,
}

export const UserDetailsData = ({
  user,
  part = DEFAULT_USER_DETAILS_PART,
}: UserDetailsTablesProps) => {
  if (!user) {
    return null
  }

  const Content = CONTENT[part]

  return (
    <>
      <UserDetailsTabs userId={user.id} part={part} />
      <Content user={user} />
    </>
  )
}
