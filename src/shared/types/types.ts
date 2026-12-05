import { z } from 'zod'
import {
  accessTokenResponseSchema,
  apiErrorResponseSchema,
  errorMessageSchema,
  loginResponseSchema,
  loginSchema,
  userResponseSchema,
} from '@/shared/model/schemas'

// Auth
export type AccessTokenResponse = z.infer<typeof accessTokenResponseSchema>
export type ErrorMessageResponse = z.infer<typeof errorMessageSchema>
export type ApiErrorResponse = z.infer<typeof apiErrorResponseSchema>
export type LoginRequest = z.infer<typeof loginSchema>
export type LoginResponse = z.infer<typeof loginResponseSchema>
export type UserResponse = z.infer<typeof userResponseSchema>
export type LoginErrorField = 'credentials' | 'email'
export type LoginField = keyof LoginRequest

export type UserProfile = { userId: string }
