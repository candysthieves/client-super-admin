import { z } from 'zod'
import { PERMISSIONS } from '../constants'
import {
  banUserErrorFieldSchema,
  deleteUserErrorFieldSchema,
  verifyUserErrorFieldSchema,
  adminPersonResponseSchema,
  adminPersonSchema,
  permissionDataSchema,
  permissionDataResponseSchema,
  providePermissionsResponseSchema,
} from '../model'

export type LoginErrorField = 'credentials' | 'email'
export type UserProfile = { userId: string }
export type DeleteUserErrorField = z.infer<typeof deleteUserErrorFieldSchema>
export type BanUserErrorField = z.infer<typeof banUserErrorFieldSchema>
export type VerifyUserErrorField = z.infer<typeof verifyUserErrorFieldSchema>
export type AdminPerson = z.infer<typeof adminPersonSchema>
export type AdminPersonResponse = z.infer<typeof adminPersonResponseSchema>

export type Permission = (typeof PERMISSIONS)[keyof typeof PERMISSIONS]
export type PermissionData = z.infer<typeof permissionDataSchema>
export type PermissionDataResponse = z.infer<typeof permissionDataResponseSchema>
export type ProvidePermissionsResponse = z.infer<typeof providePermissionsResponseSchema>
