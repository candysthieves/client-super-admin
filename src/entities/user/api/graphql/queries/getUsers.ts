// import { gql, type TypedDocumentNode } from '@apollo/client'
// import type { GetUsersQuery, GetUsersQueryVariables } from './getUsers.types'
//
// export const GET_USERS: TypedDocumentNode<GetUsersQuery, GetUsersQueryVariables> = gql`
//   query GetUsers($page: Int!, $pageSize: Int!, $sortBy: UserSortBy, $sortDirection: SortDirection) {
//     users(page: $page, pageSize: $pageSize, sortBy: $sortBy, sortDirection: $sortDirection) {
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

export const GET_USERS = graphql(/* GraphQL */ `
  query GetUsers(
    $page: Int!
    $pageSize: Int!
    $isBanned: Boolean
    $searchByUsername: String
    $sortBy: UserSortBy
    $sortDirection: SortDirection
  ) {
    users(
      page: $page
      pageSize: $pageSize
      isBanned: $isBanned
      searchByUsername: $searchByUsername
      sortBy: $sortBy
      sortDirection: $sortDirection
    ) {
      items {
        id
        username
        createdAt
        firstName
        lastName
        isBanned
        isVerified
        email
        posts {
          items {
            id
            description
            images {
              fileId
              url
              height
              width
            }
          }
        }
      }
      totalPages
    }
  }
`)
