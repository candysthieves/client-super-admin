import { mapPermissionDomainError, mapGraphQLErrors } from '@/shared/api/errors'
import { ToastError } from '@/shared/ui'

export function handleApolloGraphQLError(error: unknown) {
  const apiErrors = mapGraphQLErrors(error)

  const permissionError = apiErrors.find(mapPermissionDomainError)

  if (permissionError) {
    ToastError({
      title: 'Access denied',
      messages: permissionError.data.errorsMessages,
    })

    return
  }

  ToastError({
    title: 'Request error',
    messages: 'Something went wrong. Please try again.',
  })
}
