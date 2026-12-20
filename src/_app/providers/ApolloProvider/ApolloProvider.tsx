'use client'

import type { PropsWithChildren } from 'react'
import { ApolloLink, HttpLink } from '@apollo/client'
import {
  ApolloClient,
  ApolloNextAppProvider,
  InMemoryCache,
} from '@apollo/client-integration-nextjs'
import { Kind } from 'graphql'
import { apolloAuthLink, createApolloErrorLink, createApolloWsLink } from '@/shared/api/graphql'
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
    // // // ToDo: check Отключаем серверное кэширование Next.js (запрещает использовать Next.js Data Cache для GrapHQL запросов)
    // fetchOptions: {
    //   cache: 'no-store',
    // },
    // //
  })

  const errorLink = createApolloErrorLink({
    onGraphQLError: handleApolloGraphQLError,
  })

  const terminatingLink = ApolloLink.split(
    operation =>
      operation.query.definitions.some(
        definition =>
          definition.kind === Kind.OPERATION_DEFINITION && definition.operation === 'subscription'
      ),
    createApolloWsLink(uri),
    ApolloLink.from([apolloAuthLink, httpLink])
  )

  return new ApolloClient({
    cache: new InMemoryCache(),

    // // // ToDo: check GraphQL-запросы вообще не сохранялись в Apollo Cache
    // defaultOptions: {
    //   watchQuery: {
    //     fetchPolicy: 'no-cache',
    //   },
    //   query: {
    //     fetchPolicy: 'no-cache',
    //   },
    // },
    // //

    link: ApolloLink.from([errorLink, terminatingLink]),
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
