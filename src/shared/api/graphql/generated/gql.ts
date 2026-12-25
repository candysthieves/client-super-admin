/* eslint-disable */
import * as types from './graphql'
import type { TypedDocumentNode as DocumentNode } from '@graphql-typed-document-node/core'

/**
 * Map of all GraphQL operations in the project.
 *
 * This map has several performance disadvantages:
 * 1. It is not tree-shakeable, so it will include all operations in the project.
 * 2. It is not minifiable, so the string of a GraphQL query will be multiple times inside the bundle.
 * 3. It does not support dead code elimination, so it will add unused operations.
 *
 * Therefore it is highly recommended to use the babel or swc plugin for production.
 * Learn more about it here: https://the-guild.dev/graphql/codegen/plugins/presets/preset-client#reducing-bundle-size
 */
type Documents = {
  '\n  query PaymentsQuery(\n    $page: Int! = 1\n    $pageSize: Int! = 8\n    $searchByUsername: String\n    $sortBy: AdminPaymentSortBy! = DATE\n    $sortDirection: SortDirection! = DESC\n  ) {\n    payments(\n      page: $page\n      pageSize: $pageSize\n      searchByUsername: $searchByUsername\n      sortBy: $sortBy\n      sortDirection: $sortDirection\n    ) {\n      items {\n        id\n        currency\n        date\n        paymentDate\n        paymentService\n        price\n        status\n        subscriptionEndDate\n        subscriptionName\n        subscriptionType\n        user {\n          avatarPreviewUrl {\n            url\n          }\n          userId\n          username\n        }\n      }\n      page\n      pageSize\n      totalCount\n    }\n  }\n': typeof types.PaymentsQueryDocument
  '\n  subscription Payments(\n    $page: Int! = 1\n    $pageSize: Int! = 8\n    $searchByUsername: String\n    $sortBy: AdminPaymentSortBy! = DATE\n    $sortDirection: SortDirection! = DESC\n  ) {\n    payments(\n      page: $page\n      pageSize: $pageSize\n      searchByUsername: $searchByUsername\n      sortBy: $sortBy\n      sortDirection: $sortDirection\n    ) {\n      items {\n        id\n        currency\n        date\n        paymentDate\n        paymentService\n        price\n        status\n        subscriptionEndDate\n        subscriptionName\n        subscriptionType\n        user {\n          avatarPreviewUrl {\n            url\n          }\n          userId\n          username\n        }\n      }\n      page\n      pageSize\n      totalCount\n    }\n  }\n': typeof types.PaymentsDocument
  '\n  query GetUser($id: Int!) {\n    user(id: $id) {\n      id\n      username\n      createdAt\n      firstName\n      lastName\n      isBanned\n      email\n      posts {\n        items {\n          id\n          description\n          images {\n            fileId\n            url\n            height\n            width\n          }\n        }\n      }\n    }\n  }\n': typeof types.GetUserDocument
  '\n  query GetUsers(\n    $page: Int!\n    $pageSize: Int!\n    $isBanned: Boolean\n    $searchByUsername: String\n    $sortBy: UserSortBy\n    $sortDirection: SortDirection\n  ) {\n    users(\n      page: $page\n      pageSize: $pageSize\n      isBanned: $isBanned\n      searchByUsername: $searchByUsername\n      sortBy: $sortBy\n      sortDirection: $sortDirection\n    ) {\n      items {\n        id\n        username\n        createdAt\n        firstName\n        lastName\n        isBanned\n        isVerified\n        email\n        posts {\n          items {\n            id\n            description\n            images {\n              fileId\n              url\n              height\n              width\n            }\n          }\n        }\n      }\n      totalPages\n    }\n  }\n': typeof types.GetUsersDocument
}
const documents: Documents = {
  '\n  query PaymentsQuery(\n    $page: Int! = 1\n    $pageSize: Int! = 8\n    $searchByUsername: String\n    $sortBy: AdminPaymentSortBy! = DATE\n    $sortDirection: SortDirection! = DESC\n  ) {\n    payments(\n      page: $page\n      pageSize: $pageSize\n      searchByUsername: $searchByUsername\n      sortBy: $sortBy\n      sortDirection: $sortDirection\n    ) {\n      items {\n        id\n        currency\n        date\n        paymentDate\n        paymentService\n        price\n        status\n        subscriptionEndDate\n        subscriptionName\n        subscriptionType\n        user {\n          avatarPreviewUrl {\n            url\n          }\n          userId\n          username\n        }\n      }\n      page\n      pageSize\n      totalCount\n    }\n  }\n':
    types.PaymentsQueryDocument,
  '\n  subscription Payments(\n    $page: Int! = 1\n    $pageSize: Int! = 8\n    $searchByUsername: String\n    $sortBy: AdminPaymentSortBy! = DATE\n    $sortDirection: SortDirection! = DESC\n  ) {\n    payments(\n      page: $page\n      pageSize: $pageSize\n      searchByUsername: $searchByUsername\n      sortBy: $sortBy\n      sortDirection: $sortDirection\n    ) {\n      items {\n        id\n        currency\n        date\n        paymentDate\n        paymentService\n        price\n        status\n        subscriptionEndDate\n        subscriptionName\n        subscriptionType\n        user {\n          avatarPreviewUrl {\n            url\n          }\n          userId\n          username\n        }\n      }\n      page\n      pageSize\n      totalCount\n    }\n  }\n':
    types.PaymentsDocument,
  '\n  query GetUser($id: Int!) {\n    user(id: $id) {\n      id\n      username\n      createdAt\n      firstName\n      lastName\n      isBanned\n      email\n      posts {\n        items {\n          id\n          description\n          images {\n            fileId\n            url\n            height\n            width\n          }\n        }\n      }\n    }\n  }\n':
    types.GetUserDocument,
  '\n  query GetUsers(\n    $page: Int!\n    $pageSize: Int!\n    $isBanned: Boolean\n    $searchByUsername: String\n    $sortBy: UserSortBy\n    $sortDirection: SortDirection\n  ) {\n    users(\n      page: $page\n      pageSize: $pageSize\n      isBanned: $isBanned\n      searchByUsername: $searchByUsername\n      sortBy: $sortBy\n      sortDirection: $sortDirection\n    ) {\n      items {\n        id\n        username\n        createdAt\n        firstName\n        lastName\n        isBanned\n        isVerified\n        email\n        posts {\n          items {\n            id\n            description\n            images {\n              fileId\n              url\n              height\n              width\n            }\n          }\n        }\n      }\n      totalPages\n    }\n  }\n':
    types.GetUsersDocument,
}

/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 *
 *
 * @example
 * ```ts
 * const query = graphql(`query GetUser($id: ID!) { user(id: $id) { name } }`);
 * ```
 *
 * The query argument is unknown!
 * Please regenerate the types.
 */
export function graphql(source: string): unknown

/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(
  source: '\n  query PaymentsQuery(\n    $page: Int! = 1\n    $pageSize: Int! = 8\n    $searchByUsername: String\n    $sortBy: AdminPaymentSortBy! = DATE\n    $sortDirection: SortDirection! = DESC\n  ) {\n    payments(\n      page: $page\n      pageSize: $pageSize\n      searchByUsername: $searchByUsername\n      sortBy: $sortBy\n      sortDirection: $sortDirection\n    ) {\n      items {\n        id\n        currency\n        date\n        paymentDate\n        paymentService\n        price\n        status\n        subscriptionEndDate\n        subscriptionName\n        subscriptionType\n        user {\n          avatarPreviewUrl {\n            url\n          }\n          userId\n          username\n        }\n      }\n      page\n      pageSize\n      totalCount\n    }\n  }\n'
): (typeof documents)['\n  query PaymentsQuery(\n    $page: Int! = 1\n    $pageSize: Int! = 8\n    $searchByUsername: String\n    $sortBy: AdminPaymentSortBy! = DATE\n    $sortDirection: SortDirection! = DESC\n  ) {\n    payments(\n      page: $page\n      pageSize: $pageSize\n      searchByUsername: $searchByUsername\n      sortBy: $sortBy\n      sortDirection: $sortDirection\n    ) {\n      items {\n        id\n        currency\n        date\n        paymentDate\n        paymentService\n        price\n        status\n        subscriptionEndDate\n        subscriptionName\n        subscriptionType\n        user {\n          avatarPreviewUrl {\n            url\n          }\n          userId\n          username\n        }\n      }\n      page\n      pageSize\n      totalCount\n    }\n  }\n']
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(
  source: '\n  subscription Payments(\n    $page: Int! = 1\n    $pageSize: Int! = 8\n    $searchByUsername: String\n    $sortBy: AdminPaymentSortBy! = DATE\n    $sortDirection: SortDirection! = DESC\n  ) {\n    payments(\n      page: $page\n      pageSize: $pageSize\n      searchByUsername: $searchByUsername\n      sortBy: $sortBy\n      sortDirection: $sortDirection\n    ) {\n      items {\n        id\n        currency\n        date\n        paymentDate\n        paymentService\n        price\n        status\n        subscriptionEndDate\n        subscriptionName\n        subscriptionType\n        user {\n          avatarPreviewUrl {\n            url\n          }\n          userId\n          username\n        }\n      }\n      page\n      pageSize\n      totalCount\n    }\n  }\n'
): (typeof documents)['\n  subscription Payments(\n    $page: Int! = 1\n    $pageSize: Int! = 8\n    $searchByUsername: String\n    $sortBy: AdminPaymentSortBy! = DATE\n    $sortDirection: SortDirection! = DESC\n  ) {\n    payments(\n      page: $page\n      pageSize: $pageSize\n      searchByUsername: $searchByUsername\n      sortBy: $sortBy\n      sortDirection: $sortDirection\n    ) {\n      items {\n        id\n        currency\n        date\n        paymentDate\n        paymentService\n        price\n        status\n        subscriptionEndDate\n        subscriptionName\n        subscriptionType\n        user {\n          avatarPreviewUrl {\n            url\n          }\n          userId\n          username\n        }\n      }\n      page\n      pageSize\n      totalCount\n    }\n  }\n']
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(
  source: '\n  query GetUser($id: Int!) {\n    user(id: $id) {\n      id\n      username\n      createdAt\n      firstName\n      lastName\n      isBanned\n      email\n      posts {\n        items {\n          id\n          description\n          images {\n            fileId\n            url\n            height\n            width\n          }\n        }\n      }\n    }\n  }\n'
): (typeof documents)['\n  query GetUser($id: Int!) {\n    user(id: $id) {\n      id\n      username\n      createdAt\n      firstName\n      lastName\n      isBanned\n      email\n      posts {\n        items {\n          id\n          description\n          images {\n            fileId\n            url\n            height\n            width\n          }\n        }\n      }\n    }\n  }\n']
/**
 * The graphql function is used to parse GraphQL queries into a document that can be used by GraphQL clients.
 */
export function graphql(
  source: '\n  query GetUsers(\n    $page: Int!\n    $pageSize: Int!\n    $isBanned: Boolean\n    $searchByUsername: String\n    $sortBy: UserSortBy\n    $sortDirection: SortDirection\n  ) {\n    users(\n      page: $page\n      pageSize: $pageSize\n      isBanned: $isBanned\n      searchByUsername: $searchByUsername\n      sortBy: $sortBy\n      sortDirection: $sortDirection\n    ) {\n      items {\n        id\n        username\n        createdAt\n        firstName\n        lastName\n        isBanned\n        isVerified\n        email\n        posts {\n          items {\n            id\n            description\n            images {\n              fileId\n              url\n              height\n              width\n            }\n          }\n        }\n      }\n      totalPages\n    }\n  }\n'
): (typeof documents)['\n  query GetUsers(\n    $page: Int!\n    $pageSize: Int!\n    $isBanned: Boolean\n    $searchByUsername: String\n    $sortBy: UserSortBy\n    $sortDirection: SortDirection\n  ) {\n    users(\n      page: $page\n      pageSize: $pageSize\n      isBanned: $isBanned\n      searchByUsername: $searchByUsername\n      sortBy: $sortBy\n      sortDirection: $sortDirection\n    ) {\n      items {\n        id\n        username\n        createdAt\n        firstName\n        lastName\n        isBanned\n        isVerified\n        email\n        posts {\n          items {\n            id\n            description\n            images {\n              fileId\n              url\n              height\n              width\n            }\n          }\n        }\n      }\n      totalPages\n    }\n  }\n']

export function graphql(source: string) {
  return (documents as any)[source] ?? {}
}

export type DocumentType<TDocumentNode extends DocumentNode<any, any>> =
  TDocumentNode extends DocumentNode<infer TType, any> ? TType : never
