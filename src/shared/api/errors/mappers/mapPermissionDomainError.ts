import { ApiError, isErrorResponse } from '../../../api'
import { ErrorStatus } from '../../../config/api/error-status'
import { ApiErrorResponse } from '../../../model'

export function mapPermissionDomainError(error: ApiError): error is ApiError<ApiErrorResponse> {
  return isErrorResponse(error.data) && error.data.code === ErrorStatus.InsufficientPermissions
}
