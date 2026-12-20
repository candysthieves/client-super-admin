import type {
  AdminPaymentSortBy as GraphQLAdminPaymentSortBy,
  SortDirection as GraphQLSortDirection,
  UserSortBy as GraphQLUserSortBy,
} from '@/shared/api/graphql/generated/graphql'

export const SortDirection = {
  Asc: 'ASC',
  Desc: 'DESC',
} as const satisfies Record<string, GraphQLSortDirection>

export type SortDirection = GraphQLSortDirection

export const AdminPaymentSortBy = {
  Amount: 'AMOUNT',
  Date: 'DATE',
  PaymentMethod: 'PAYMENT_METHOD',
  UserName: 'USERNAME',
} as const satisfies Record<string, GraphQLAdminPaymentSortBy>

export type AdminPaymentSortBy = GraphQLAdminPaymentSortBy

export const UserSortBy = {
  CreatedAt: 'CREATED_AT',
  Email: 'EMAIL',
  UserName: 'USERNAME',
} as const satisfies Record<string, GraphQLUserSortBy>

export type UserSortBy = GraphQLUserSortBy
