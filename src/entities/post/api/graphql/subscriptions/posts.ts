import { graphql } from '@/shared/api/graphql/generated/gql'

export const POSTS_SUBSCRIPTION = graphql(/* GraphQL */ `
  subscription Posts(
    $page: Int!
    $pageSize: Int!
    $searchByUsername: String
    $sortBy: PostSortBy! = CREATED_AT
    $sortDirection: SortDirection! = DESC
  ) {
    posts(
      page: $page
      pageSize: $pageSize
      searchByUsername: $searchByUsername
      sortBy: $sortBy
      sortDirection: $sortDirection
    ) {
      items {
        id
        description
        createdAt
        updatedAt
        user {
          userId
          username
          isBanned
          avatarPreviewUrl {
            url
          }
        }
        images {
          fileId
          url
          width
          height
        }
        preview {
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
  }
`)
