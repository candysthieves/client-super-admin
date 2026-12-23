import { Typography } from '@candy.thieves/ui-kit-lumos'
import type { GetUserQuery } from '@/shared/api/graphql/generated/graphql'
import s from './UserPosts.module.scss'

type UserPostsProps = {
  user: GetUserQuery['user']
}

export const UserPosts = ({ user }: UserPostsProps) => {
  if (!user) {
    return <Typography variant={'h3'}>User not found</Typography>
  }

  return <div className={s.userPosts}>User Posts...</div>
}
