import { AdminPaymentSortBy } from '@/shared/types'

export const DEFAULT_PAYMENTS_PAGE = 1
export const DEFAULT_PAYMENTS_PAGE_SIZE = 8
export const MIN_PAYMENTS_PAGE_COUNT = 1
export const PAYMENTS_PAGE_SIZE_OPTIONS = [8, 16, 24] as const

export const PAYMENTS_TABLE_QUERY_PARAMS = {
  page: 'page',
  pageSize: 'pageSize',
  search: 'search',
  sortBy: 'sortBy',
  sortDirection: 'sortDirection',
} as const

export const PAYMENTS_TABLE_COLUMNS = [
  { label: 'Avatar', sortBy: null },
  { label: 'Username', sortBy: AdminPaymentSortBy.UserName },
  { label: 'Date added', sortBy: AdminPaymentSortBy.Date },
  { label: 'Amount, $', sortBy: AdminPaymentSortBy.Amount },
  { label: 'Subscription', sortBy: null },
  { label: 'Payment Method', sortBy: AdminPaymentSortBy.PaymentMethod },
] as const

export const PAYMENTS_TABLE_COLUMN_COUNT = PAYMENTS_TABLE_COLUMNS.length
