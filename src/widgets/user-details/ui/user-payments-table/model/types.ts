import { SortDirection, UserPaymentsSortBy } from '@/shared/types'

export type UserPaymentsSortState = null | {
  field: UserPaymentsSortBy
  direction: SortDirection
}

export type UserPaymentsTableQuery = {
  page: number
  pageSize: number
  sort: UserPaymentsSortState
}
