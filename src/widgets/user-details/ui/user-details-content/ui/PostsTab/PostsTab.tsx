'use client'

import type { UserTabProps } from '../../../../model'
import { UserPosts } from '../../../../ui/user-posts'
import s from './PostsTab.module.scss'

export const PostsTab = ({ user }: UserTabProps) => {
  return <UserPosts user={user} />
}
