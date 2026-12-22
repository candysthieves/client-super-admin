import type { ReactNode } from 'react'
import { PostsTab } from '@/widgets/user-details/ui/user-details-content'
import {
  DEFAULT_USER_DETAILS_PART,
  type UserDetailsPart,
  UserDetailsTabs,
} from '@/widgets/user-details/ui/user-details-tabs'

export type UserDetailsTablesProps = {
  userId: string
  part?: UserDetailsPart
}

const CONTENT: Record<UserDetailsPart, ReactNode> = {
  posts: <PostsTab />,
  payments: <PostsTab />,
  followers: <PostsTab />,
  following: <PostsTab />,
}

export const UserDetailsData = ({
  userId,
  part = DEFAULT_USER_DETAILS_PART,
}: UserDetailsTablesProps) => {
  return (
    <>
      <UserDetailsTabs userId={userId} part={part} />
      <div>{CONTENT[part]}</div>
    </>
  )
}
