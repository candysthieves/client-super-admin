import type { SortDirection as GraphQLSortDirection } from '../api/graphql/generated/graphql'
import { type LoginErrorField, SortDirection } from '../types'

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
export const VALID_PROVIDE_PERMISSION_ERROR_FIELDS = ['permissions'] as const
export const VALID_DELETE_POST_ERROR_FIELDS = ['postId', 'token', 'Admin'] as const
export const VALID_EDIT_POST_ERROR_FIELDS = ['postId', 'token', 'Admin'] as const

export const ACCESS_TOKEN_LS_KEY = 'adminAccessToken'

export const SIGN_IN_SUCCESS_TITLE = 'Welcome to Lumos SuperAdmin!'
export const SIGN_IN_SUCCESS_MESSAGE = 'Authentication Successful'

export const VALIDATION_ERROR_COMMON_MESSAGE = 'Please check the data input'
export const DOMAIN_EMAIL_CONFIRM_ERROR_MESSAGE = 'Email is not confirmed'
export const DOMAIN_LOGIN_ERROR_MESSAGE = 'Invalid email or password'
export const DOMAIN_LOGIN_NOT_FOUND_ERROR_MESSAGE = 'User or email is not found'
export const DOMAIN_ADMIN_INVALID_CREDENTIALS_MESSAGE =
  'Access denied: your account does not have administrator or moderator privileges'

export const SORT_DIRECTION_VALUES: readonly GraphQLSortDirection[] = Object.values(SortDirection)

export const DEFAULT_PAYMENTS_TABLE_COLUMNS = 5

export const DEFAULT_PAGE = 1
export const DEFAULT_PAGE_SIZE = 8
export const PAGE_SIZE_OPTIONS = [8, 16, 24]

// Список доступных permissions
export const PERMISSIONS = {
  // Users
  UsersRead: 'users:read',
  UsersDelete: 'users:delete',
  UsersBlock: 'users:block',
  UsersUnblock: 'users:unblock',
  // Posts
  PostsRead: 'posts:read',
  PostsDelete: 'posts:delete',
  // Payments
  PaymentsRead: 'payments:read',
  // Statistics
  // StatisticsRead: 'statistics:read', // ToDO: add later
  // Other
  PremiumGrant: 'premium:grant',
  VerificationApprove: 'verification:approve',
  RolesManage: 'roles:manage',
  AuditRead: 'audit:read',
  // Special
  AllSuperAdmin: 'X',
} as const

// // Moderator
// users:read
// users:block
// users:unblock
// posts:read
// posts:delete
// // Admin
// users:read
// users:delete
// users:block
// users:unblock
// posts:read
// posts:delete
// payments:read
// premium:grant
// verification:approve
// roles:manage

// permissions используются для:
// Sidebar - Отображение доступных разделов
// Routes	- Проверка доступа к страницам
// Components	- Отображение доступных компонентов
// Buttons - Управление доступностью действий
// API - Проверка полномочий на сервере (со стороны backend)
