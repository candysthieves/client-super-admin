import { CombinedGraphQLErrors } from '@apollo/client/errors'
import { ApiError } from '../../../api'
import { apiErrorResponseSchema } from '../../../model'

export function mapGraphQLErrors(error: unknown): ApiError[] {
  if (!CombinedGraphQLErrors.is(error)) {
    return []
  }

  return error.errors.flatMap(graphQLError => {
    const result = apiErrorResponseSchema.safeParse(graphQLError.extensions)

    if (!result.success) {
      return []
    }

    return [new ApiError(result.data.code, result.data)]
  })
}
