import { refreshAccessToken } from './refreshAccessToken'

let refreshPromise: null | Promise<string> = null

export function refreshAccessTokenSingleFlight(): Promise<string> {
  if (!refreshPromise) {
    refreshPromise = refreshAccessToken().finally(() => {
      refreshPromise = null
    })
  }

  return refreshPromise
}
