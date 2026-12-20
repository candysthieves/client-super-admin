import type { PaymentsSubscription } from '@/shared/api/graphql/generated/graphql'
import type { SortState } from '@/shared/lib'
import type { AdminPaymentSortBy } from '@/shared/types'

export type TablePayment = PaymentsSubscription['payments']['items'][number]

export type PaymentsTableQuery = {
  page: number
  pageSize: number
  search: string
  sort: SortState<AdminPaymentSortBy>
}
