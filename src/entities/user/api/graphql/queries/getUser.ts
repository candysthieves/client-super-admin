// import { gql, type TypedDocumentNode } from '@apollo/client'
// import type { GetUserQuery, GetUserQueryVariables } from './getUser.types'
//
// export const GET_USER: TypedDocumentNode<GetUserQuery, GetUserQueryVariables> = gql`
//   query GetUser($id: Int!) {
//     user(id: $id) {
//       id
//       username
//       createdAt
//       firstName
//       lastName
//       isBanned
//       email
//       posts {
//         id
//         description
//         images {
//           fileId
//           url
//           height
//           width
//         }
//       }
//     }
//   }
// `

import { graphql } from '@/shared/api/graphql/generated/gql'

export const GET_USER = graphql(/* GraphQL */ `
  query GetUser(
    $id: Int!
    $postsPage: Int! = 1
    $postsPageSize: Int! = 8
    $postsSortBy: PostSortBy
    $postsSortDirection: SortDirection
    $paymentsPage: Int! = 1
    $paymentsPageSize: Int! = 8
    $paymentsSortBy: UserPaymentSortBy
    $paymentsSortDirection: SortDirection
  ) {
    user(id: $id) {
      id
      username
      createdAt
      firstName
      lastName
      isBanned
      isVerified
      email

      avatarUrl {
        fileId
        url
        height
        width
      }

      avatarPreviewUrl {
        fileId
        url
        height
        width
      }

      posts(
        page: $postsPage
        pageSize: $postsPageSize
        sortBy: $postsSortBy
        sortDirection: $postsSortDirection
      ) {
        items {
          id
          description
          createdAt
          updatedAt
          userId
          preview {
            fileId
            url
            width
            height
          }
          images {
            fileId
            url
            width
            height
          }
        }
        page
        pageSize
        totalCount
        totalPages
      }

      payments(
        page: $paymentsPage
        pageSize: $paymentsPageSize
        sortBy: $paymentsSortBy
        sortDirection: $paymentsSortDirection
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
        }
        page
        pageSize
        totalCount
        totalPages
      }
    }
  }
`)
