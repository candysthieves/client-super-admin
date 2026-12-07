import type { UseFormSetError } from 'react-hook-form'
import type { LoginRequest } from '@/shared/types'
import { ApiError, isErrorResponse } from '@/shared/api'
import { ErrorStatus } from '@/shared/config/api/error-status'
import { VALIDATION_ERROR_COMMON_MESSAGE } from '@/shared/constants'
import { isValidLoginField } from '@/shared/lib'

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
