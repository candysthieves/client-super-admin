// // проверяет ошибки авторизации, использует общий refreshAccessTokenSingleFlight() и повторяет запрос GraphQL-запроса после успешного обновления токена
// import { CombinedGraphQLErrors } from '@apollo/client/errors'
// import { ErrorLink } from '@apollo/client/link/error'
// import { from, mergeMap } from 'rxjs'
// import { refreshAccessTokenSingleFlight } from '@/shared/api/base/refreshAccessTokenSingleFlight'
// import { isAccessTokenError } from '@/shared/api/errors'
// import { ACCESS_TOKEN_LS_KEY } from '@/shared/constants'
//
// export const apolloErrorLink = new ErrorLink(({ error, operation, forward }) => {
//   if (!CombinedGraphQLErrors.is(error)) {
//     return
//   }
//
//   // const isTokenError = error.errors.some(graphQLError => {
//   //   return isAccessTokenError(graphQLError.extensions) || isAccessTokenError(graphQLError)
//   // })
//
//   const isTokenError = error.errors.some(graphQLError =>
//     isAccessTokenError(graphQLError.extensions)
//   )
//
//   if (!isTokenError || typeof window === 'undefined') {
//     return
//   }
//
//   return from(
//     refreshAccessTokenSingleFlight().catch(refreshError => {
//       localStorage.removeItem(ACCESS_TOKEN_LS_KEY)
//       throw refreshError
//     })
//   ).pipe(mergeMap(() => forward(operation)))
// })
//
// // предусмотрены оба варианта расположения REST-структуры ошибки — непосредственно в GraphQL error и в extensions
// // но делаем проверку только по extensions
// // - Ошибка 83 — недостаточно прав, refresh не запускается. - уточнить code 83
// // "extensions": {
// //   "code": 83,
// //     "errorsMessages": [
// //     {
// //       "field": "permissions",
// //       "message": "Insufficient permissions"
// //     }
// //   ]
// // }
// // - Ошибка AccessTokenInvalid — запускается refresh.
// // - Ошибка AccessTokenExpired — запускается refresh.
// // - Успешный refresh — исходный запрос повторяется с новым токеном.
// // - Неудачный refresh — access token удаляется.

import { CombinedGraphQLErrors } from '@apollo/client/errors'
import { ErrorLink } from '@apollo/client/link/error'
import { from, mergeMap } from 'rxjs'
import { isAccessTokenError } from '../../api/errors'
import { ACCESS_TOKEN_LS_KEY } from '../../constants'
import { refreshAccessTokenSingleFlight } from '../base/refreshAccessTokenSingleFlight'

type Props = {
  onGraphQLError: (error: unknown) => void
}

export function createApolloErrorLink({ onGraphQLError }: Props) {
  return new ErrorLink(({ error, operation, forward }) => {
    if (!CombinedGraphQLErrors.is(error)) {
      return
    }

    const isTokenError = error.errors.some(graphQLError =>
      isAccessTokenError(graphQLError.extensions)
    )

    if (isTokenError && typeof window !== 'undefined') {
      return from(
        refreshAccessTokenSingleFlight().catch(refreshError => {
          localStorage.removeItem(ACCESS_TOKEN_LS_KEY)
          throw refreshError
        })
      ).pipe(mergeMap(() => forward(operation)))
    }

    onGraphQLError(error)
  })
}
