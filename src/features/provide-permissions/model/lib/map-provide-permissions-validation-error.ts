import { ApiError, isErrorResponse } from '@/shared/api'
import { ErrorStatus } from '@/shared/config/api/error-status'
import { isValidProvidePermissionsField } from '@/shared/lib'

/**
 * Provide permissions to moderator Validation error:
 */
export function mapProvidePermissionsValidationError(error: ApiError): boolean {
  if (!isErrorResponse(error.data)) {
    return false
  }

  if (!error.data.errorsMessages.length) {
    return false
  }

  if (error.data.code !== ErrorStatus.ValidationError) {
    return false
  }

  for (const { field } of error.data.errorsMessages) {
    if (isValidProvidePermissionsField(field)) {
      return true
    }
  }
  return false
}
