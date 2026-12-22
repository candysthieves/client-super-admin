import type { GetUserQuery } from '@/shared/api/graphql/generated/graphql'

type UserDetailsProps = {
  user: GetUserQuery['user']
}

export const UserDetails = ({ user }: UserDetailsProps) => {
  if (!user) {
    return <div>User not found</div>
  }

  return <div>{user.username}</div>
}
