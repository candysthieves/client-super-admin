import { GraphQLWsLink } from '@apollo/client/link/subscriptions'
import { createClient } from 'graphql-ws'
import { ACCESS_TOKEN_LS_KEY } from '@/shared/constants'

export function createApolloWsLink(uri: string) {
  return new GraphQLWsLink(
    createClient({
      lazy: true,
      url: getWebSocketUrl(uri),
      connectionParams: () => {
        const token =
          typeof window === 'undefined' ? null : localStorage.getItem(ACCESS_TOKEN_LS_KEY)

        return token ? { authorization: `Bearer ${token}` } : {}
      },
    })
  )
}

function getWebSocketUrl(uri: string) {
  const url = new URL(uri)

  if (url.protocol === 'https:') {
    url.protocol = 'wss:'
  } else if (url.protocol === 'http:') {
    url.protocol = 'ws:'
  }

  return url.toString()
}
