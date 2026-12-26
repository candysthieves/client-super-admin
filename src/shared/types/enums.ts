import type {
  SortDirection as GraphQLSortDirection,
  UserSortBy as GraphQLUserSortBy,
} from '@/shared/api/graphql/generated/graphql'

export enum AdminPersonStatus {
  Admin = 'ADMIN',
  Moderator = 'MODERATOR',
}

export const SortDirection = {
  Asc: 'ASC',
  Desc: 'DESC',
} as const satisfies Record<string, GraphQLSortDirection>

export type SortDirection = GraphQLSortDirection

export const UserSortBy = {
  CreatedAt: 'CREATED_AT',
  Email: 'EMAIL',
  UserName: 'USERNAME',
} as const satisfies Record<string, GraphQLUserSortBy>

export type UserSortBy = GraphQLUserSortBy
