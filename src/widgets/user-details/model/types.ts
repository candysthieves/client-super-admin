import type { GetUserQuery } from '@/shared/api/graphql/generated/graphql'

export type User = NonNullable<GetUserQuery['user']>

export type UserTabProps = {
  user: User
}
