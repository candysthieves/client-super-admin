import { graphql } from '@/shared/api/graphql/generated/gql'

// Temporary: remove when the backend adds `isBanned` to `AdminPostUser`.
export const USER_BAN_STATUS = graphql(/* GraphQL */ `
  query UserBanStatus($id: Int!) {
    user(id: $id) {
      id
      isBanned
    }
  }
`)
