// проверяет ошибки авторизации, использует общий refreshAccessTokenSingleFlight() и повторяет запрос GraphQL-запроса после успешного обновления токена
import { CombinedGraphQLErrors } from '@apollo/client/errors'
import { ErrorLink } from '@apollo/client/link/error'
import { from, mergeMap } from 'rxjs'
import { refreshAccessTokenSingleFlight } from '@/shared/api/base/refreshAccessTokenSingleFlight'
import { isAccessTokenError } from '@/shared/api/errors'
import { ACCESS_TOKEN_LS_KEY } from '@/shared/constants'

export const apolloErrorLink = new ErrorLink(({ error, operation, forward }) => {
  if (!CombinedGraphQLErrors.is(error)) {
    return
  }

  const isTokenError = error.errors.some(graphQLError => {
    return isAccessTokenError(graphQLError.extensions) || isAccessTokenError(graphQLError)
  })

  if (!isTokenError) {
    return
  }

  if (typeof window === 'undefined') {
    return
  }

  return from(
    refreshAccessTokenSingleFlight().catch(refreshError => {
      localStorage.removeItem(ACCESS_TOKEN_LS_KEY)
      throw refreshError
    })
  ).pipe(mergeMap(() => forward(operation)))
})

// предусмотрены оба варианта расположения REST-структуры ошибки — непосредственно в GraphQL error и в extensions
