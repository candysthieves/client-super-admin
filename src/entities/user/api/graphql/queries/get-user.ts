import { gql } from '@apollo/client'

export const GET_USER = gql`
  query GetUser($id: Int!) {
    user(id: $id) {
      id
      username
      createdAt
      firstName
      lastName
      isBanned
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
    }
  }
`
