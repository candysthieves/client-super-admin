import { SortDirection, UserSortBy } from '@/shared/types'
import { User } from '../../../model/types'

export type GetUsersQuery = {
  users: User[]
}

export type GetUsersQueryVariables = {
  page: number
  pageSize: number
  sortBy?: UserSortBy
  sortDirection?: SortDirection
  // add filter: blocked / not blocked
}
