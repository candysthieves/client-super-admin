import { ApiError, isErrorResponse } from '@/shared/api'
import { ErrorStatus } from '@/shared/config/api/error-status'
import { isValidDeletePostField } from '@/shared/lib'

/**
 * Payment service common error:
 */
export function mapDeletePostDomainError(error: ApiError): boolean {
  if (!isErrorResponse(error.data)) {
    return false
  }

  if (!error.data.errorsMessages.length) {
    return false
  }

  const { field } = error.data.errorsMessages[0]

  if (!isValidDeletePostField(field)) {
    return false
  }

  switch (error.data.code) {
    case ErrorStatus.PostNotFound:
    case ErrorStatus.PostAlreadyExists:
    case ErrorStatus.FilesServiceUnavailable:
    case ErrorStatus.PostAccessForbidden:
    case ErrorStatus.RefreshTokenInvalid:
    case ErrorStatus.RefreshTokenMissing:
    case ErrorStatus.RefreshTokenExpired:
    case ErrorStatus.SessionNotFound:
    case ErrorStatus.SessionUserMismatch:
    case ErrorStatus.SessionAccessForbidden:
    case ErrorStatus.AdminInvalidCredentials:
    case ErrorStatus.InsufficientPermissions:
      return true
    default:
      return false
  }
}
