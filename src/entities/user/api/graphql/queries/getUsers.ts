// import { graphql } from '@/shared/api/graphql/generated/gql'
//
// export const GET_USERS = graphql(/* GraphQL */ `
//   query GetUsers(
//     $page: Int!
//     $pageSize: Int!
//     $isBanned: Boolean
//     $searchByUsername: String
//     $sortBy: UserSortBy
//     $sortDirection: SortDirection
//   ) {
//     users(
//       page: $page
//       pageSize: $pageSize
//       isBanned: $isBanned
//       searchByUsername: $searchByUsername
//       sortBy: $sortBy
//       sortDirection: $sortDirection
//     ) {
//       items {
//         id
//         username
//         createdAt
//         firstName
//         lastName
//         isBanned
//         isVerified
//         email
//         posts {
//           id
//           description
//           images {
//             fileId
//             url
//             height
//             width
//           }
//         }
//       }
//       totalPages
//     }
//   }
// `)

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
          page
          pageSize
          totalCount
          totalPages
        }
      }
      page
      pageSize
      totalCount
      totalPages
    }
  }
`)
