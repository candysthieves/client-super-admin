import { UserPaymentsSortBy } from '@/shared/types'

export const USER_PAYMENTS_TABLE_QUERY_PARAMS = {
  page: 'page',
  pageSize: 'pageSize',
  sortBy: 'sortBy',
  sortDirection: 'sortDirection',
} as const

export const USER_PAYMENTS_TABLE_COLUMNS = [
  {
    label: 'Date of Payment',
    field: UserPaymentsSortBy.PaymentDate,
    sortable: true,
  },
  {
    label: 'End date of subscription',
    field: null,
    sortable: false,
  },
  {
    label: 'Amount, $',
    field: UserPaymentsSortBy.Price,
    sortable: true,
  },
  {
    label: 'Subscription Type',
    field: UserPaymentsSortBy.SubscriptionType,
    sortable: true,
  },
  {
    label: 'Payment Type',
    field: UserPaymentsSortBy.PaymentService,
    sortable: true,
  },
] as const
