import type { UseFormSetError } from 'react-hook-form'
import { ApiError, ErrorStatus } from '@/shared/api'
import { VALIDATION_ERROR_COMMON_MESSAGE } from '@/shared/constants'
import { isErrorResponse } from '@/shared/lib/utils'
import { isValidLoginField } from '@/shared/lib/validation'
import { LoginRequest } from '@/shared/types'

export function mapLoginValidationError(
  error: ApiError,
  setError: UseFormSetError<LoginRequest>
): boolean {
  if (!isErrorResponse(error.data)) {
    return false
  }

  if (!error.data.errorsMessages.length) {
    return false
  }

  if (error.data.code !== ErrorStatus.ValidationError) {
    return false
  }

  let hasValidationError = false

  error.data.errorsMessages.forEach(({ field }) => {
    if (isValidLoginField(field)) {
      setError(field, {
        type: 'server',
        // message,
        message: VALIDATION_ERROR_COMMON_MESSAGE,
      })
      hasValidationError = true
    }
  })

  return hasValidationError
}
