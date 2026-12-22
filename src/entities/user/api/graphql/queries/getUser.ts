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
  query GetUser($id: Int!) {
    user(id: $id) {
      id
      username
      createdAt
      firstName
      lastName
      isBanned
      isVerified
      email
      posts {
        id
        description
        images {
          fileId
          url
          height
          width
        }
      }
      payments {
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
    }
  }
`)
