import type { UseFormSetError } from 'react-hook-form'
import type { LoginRequest } from '@/shared/model'
import { ApiError, isErrorResponse } from '@/shared/api'
import { ErrorStatus } from '@/shared/config/api/error-status'
import {
  DOMAIN_ADMIN_INVALID_CREDENTIALS_MESSAGE,
  DOMAIN_EMAIL_CONFIRM_ERROR_MESSAGE,
  DOMAIN_LOGIN_ERROR_MESSAGE,
  DOMAIN_LOGIN_NOT_FOUND_ERROR_MESSAGE,
} from '@/shared/constants'
import { isValidErrorLoginField } from '@/shared/lib'

/**
 * Specific auth/login Domain errors:
 */
export function mapLoginDomainError(
  error: ApiError,
  setError: UseFormSetError<LoginRequest>
): boolean {
  if (!isErrorResponse(error.data)) {
    return false
  }

  if (!error.data.errorsMessages.length) {
    return false
  }

  const { field } = error.data.errorsMessages[0]

  // if (!isValidLoginField(field) && field !== 'credentials') {
  if (!isValidErrorLoginField(field)) {
    return false
  }

  switch (error.data.code) {
    case ErrorStatus.EmailNotConfirmed:
      setError('email', {
        type: 'server',
        message: DOMAIN_EMAIL_CONFIRM_ERROR_MESSAGE,
      })
      return true

    case ErrorStatus.InvalidCredentials:
      setError('email', {
        type: 'server',
        message: DOMAIN_LOGIN_ERROR_MESSAGE,
      })
      setError('password', {
        type: 'server',
        message: DOMAIN_LOGIN_ERROR_MESSAGE,
      })
      return true

    // db record errors:
    case ErrorStatus.EmailNotExists:
      setError('email', {
        type: 'server',
        message: DOMAIN_LOGIN_NOT_FOUND_ERROR_MESSAGE,
      })
      return true

    case ErrorStatus.UserNotFound:
      setError('email', {
        type: 'server',
        message: DOMAIN_LOGIN_NOT_FOUND_ERROR_MESSAGE,
      })
      return true

    // Admin / moderator access permission
    case ErrorStatus.AdminInvalidCredentials:
      setError('email', {
        type: 'server',
        message: DOMAIN_ADMIN_INVALID_CREDENTIALS_MESSAGE,
      })
      return true

    default:
      return false
  }
}
