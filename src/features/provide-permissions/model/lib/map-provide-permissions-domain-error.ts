import { ApiError, isErrorResponse } from '@/shared/api'
import { ErrorStatus } from '@/shared/config/api/error-status'
import { isValidProvidePermissionsField } from '@/shared/lib'

/**
 * Provide permissions to moderator common error:
 */
export function mapProvidePermissionsDomainError(error: ApiError): boolean {
  if (!isErrorResponse(error.data)) {
    return false
  }

  if (!error.data.errorsMessages.length) {
    return false
  }

  const { field } = error.data.errorsMessages[0]

  if (!isValidProvidePermissionsField(field)) {
    return false
  }

  switch (error.data.code) {
    case ErrorStatus.UserNotFound:
    case ErrorStatus.AccessTokenInvalid:
    case ErrorStatus.AccessTokenExpired:
    case ErrorStatus.SessionNotFound:
    case ErrorStatus.AdminInvalidCredentials:
    case ErrorStatus.InsufficientPermissions:
      return true
    default:
      return false
  }
}
