import type { Post } from './post'

export type User = {
  id: string
  username: string
  createdAt: string
  firstName: null | string
  lastName: null | string
  isBanned: boolean
  email: string
  posts: Post[]
}

// // Connect domain User type with GraphQL auto generated User type
// import type { GetUserQuery } from '@/shared/api/graphql/generated/graphql'
// import type { User } from '../model/types'
//
// export function mapGraphQLUserToUser(user: NonNullable<GetUserQuery['user']>): User {
//   return {
//     id: user.id,
//     username: user.username,
//     email: user.email,
//     fullName: [user.firstName, user.lastName].filter(Boolean).join(' '),
//     isBanned: user.isBanned,
//   }
// }
