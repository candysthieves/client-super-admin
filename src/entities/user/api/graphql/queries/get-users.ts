import { gql } from '@apollo/client'

export const GET_USERS = gql`
  query GetUsers($page: Int!, $pageSize: Int!) {
    users(page: $page, pageSize: $pageSize) {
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
