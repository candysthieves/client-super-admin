'use client'

import type { PropsWithChildren } from 'react'
import { ApolloLink, HttpLink } from '@apollo/client'
import {
  ApolloClient,
  ApolloNextAppProvider,
  InMemoryCache,
} from '@apollo/client-integration-nextjs'
import { apolloAuthLink } from '@/shared/api/graphql'
import { createApolloErrorLink } from '@/shared/api/graphql'
import { handleApolloGraphQLError } from './apolloErrorHandler'

function makeClient() {
  const uri = process.env.NEXT_PUBLIC_GRAPHQL_URL

  if (!uri) {
    throw new Error('NEXT_PUBLIC_GRAPHQL_URL is not defined')
  }

  const httpLink = new HttpLink({
    // Use an absolute URL for SSR
    uri,
    credentials: 'include',
    fetchOptions: {
      // Optional: Next.js-specific fetch options
      // Note: This doesn't work with `export const dynamic = "force-static"`
    },
  })

  const errorLink = createApolloErrorLink({
    onGraphQLError: handleApolloGraphQLError,
  })

  return new ApolloClient({
    cache: new InMemoryCache(),
    link: ApolloLink.from([errorLink, apolloAuthLink, httpLink]),
  })
}

export function ApolloProvider({ children }: PropsWithChildren) {
  return <ApolloNextAppProvider makeClient={makeClient}>{children}</ApolloNextAppProvider>
}

// 1. Перед каждым GraphQL-запросом Apollo получает актуальный токен из localStorage.
// 2. Добавляет Authorization: Bearer <token>.
// 3. Если сервер сообщает, что access token недействителен, Apollo запускает refreshAccessToken().
// 4. Если несколько GraphQL-запросов одновременно получают ошибку авторизации, они ожидают один общий refreshPromise.
// 5. После обновления токена Apollo повторяет исходный запрос.
// 6. Если обновление не удалось, удаляется access token, а ошибка передаётся существующей auth-логике.
