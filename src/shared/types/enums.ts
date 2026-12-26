import type {
  SortDirection as GraphQLSortDirection,
  UserPaymentSortBy as GraphQLUserPaymentSortBy,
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

export const UserPaymentsSortBy = {
  PaymentDate: 'PAYMENT_DATE',
  PaymentService: 'PAYMENT_SERVICE',
  Price: 'PRICE',
  SubscriptionType: 'SUBSCRIPTION_TYPE',
} as const satisfies Record<string, GraphQLUserPaymentSortBy>

export type UserPaymentsSortBy = GraphQLUserPaymentSortBy
