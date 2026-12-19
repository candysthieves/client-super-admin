import type { LoginErrorField } from '@/shared/types'

export const APP_NAME = 'LumosSuperAdmin'
export const NEXT_PUBLIC_API_URL = process.env.NEXT_PUBLIC_API_URL
export const USERNAME_PATTERN = /^[A-Za-z0-9_-]+$/
export const USERNAME_PATTERN_MESSAGE =
  'Username may only include letters, numbers, underscores, and hyphens'

export const PASSWORD_PATTERN =
  /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)[A-Za-z\d!"#$%&'()*+,\-./:;<=>?@[\\\]^_{|}~]+$/

export const PASSWORD_PATTERN_MESSAGE = `Password must contain at least one uppercase / lowercase letter, one digit and may have one special character`

export const VALID_LOGIN_FIELDS = ['email', 'password'] as const
export const VALID_LOGIN_ERROR_FIELDS: LoginErrorField[] = ['email', 'credentials'] as const
export const VALID_DELETE_USER_ERROR_FIELDS = ['userId', 'Admin'] as const
export const VALID_BAN_USER_ERROR_FIELDS = ['userId', 'Admin'] as const
export const VALID_VERIFY_USER_ERROR_FIELDS = ['userId', 'Admin'] as const

export const ACCESS_TOKEN_LS_KEY = 'accessToken'

export const SIGN_IN_SUCCESS_TITLE = 'Welcome to Lumos SuperAdmin!'
export const SIGN_IN_SUCCESS_MESSAGE = 'Authentication Successful'

export const VALIDATION_ERROR_COMMON_MESSAGE = 'Please check the data input'
export const DOMAIN_EMAIL_CONFIRM_ERROR_MESSAGE = 'Email is not confirmed'
export const DOMAIN_LOGIN_ERROR_MESSAGE = 'Invalid email or password'
export const DOMAIN_LOGIN_NOT_FOUND_ERROR_MESSAGE = 'User or email is not found'
export const DOMAIN_ADMIN_INVALID_CREDENTIALS_MESSAGE =
  'Access denied: your account does not have administrator or moderator privileges'
