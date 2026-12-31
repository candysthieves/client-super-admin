import { graphql } from '@/shared/api/graphql/generated/gql'

export const PAYMENTS_SUBSCRIPTION = graphql(/* GraphQL */ `
  subscription Payments(
    $page: Int! = 1
    $pageSize: Int! = 8
    $searchByUsername: String
    $sortBy: AdminPaymentSortBy! = DATE
    $sortDirection: SortDirection! = DESC
  ) {
    payments(
      page: $page
      pageSize: $pageSize
      searchByUsername: $searchByUsername
      sortBy: $sortBy
      sortDirection: $sortDirection
    ) {
      items {
        id
        currency
        date
        paymentDate
        paymentService
        price
        status
        subscriptionEndDate
        subscriptionName
        subscriptionType
        user {
          avatarPreviewUrl {
            url
          }
          userId
          username
        }
      }
      page
      pageSize
      totalCount
    }
  }
`)
