// Чтение access token и добавление Authorization
import { SetContextLink } from '@apollo/client/link/context'
import { ACCESS_TOKEN_LS_KEY } from '@/shared/constants'

export const apolloAuthLink = new SetContextLink(previousContext => {
  const token = typeof window !== 'undefined' ? localStorage.getItem(ACCESS_TOKEN_LS_KEY) : null

  return {
    headers: {
      ...previousContext.headers,
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
  }
})
