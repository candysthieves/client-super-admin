import { z } from 'zod'
import { PERMISSIONS } from '../constants'
import {
  banUserErrorFieldSchema,
  deletePostErrorFieldSchema,
  deleteUserErrorFieldSchema,
  editPostErrorFieldSchema,
  verifyUserErrorFieldSchema,
  adminPersonResponseSchema,
  adminPersonSchema,
  permissionDataSchema,
  permissionDataResponseSchema,
  providePermissionsRequestSchema,
  permissionsCollectionSchema,
  providePermissionsErrorFieldSchema,
} from '../model'

export type LoginErrorField = 'credentials' | 'email'
export type UserProfile = { userId: string }
export type DeleteUserErrorField = z.infer<typeof deleteUserErrorFieldSchema>
export type BanUserErrorField = z.infer<typeof banUserErrorFieldSchema>
export type VerifyUserErrorField = z.infer<typeof verifyUserErrorFieldSchema>
export type DeletePostErrorField = z.infer<typeof deletePostErrorFieldSchema>
export type EditPostErrorField = z.infer<typeof editPostErrorFieldSchema>
export type AdminPerson = z.infer<typeof adminPersonSchema>
export type AdminPersonResponse = z.infer<typeof adminPersonResponseSchema>

export type Permission = (typeof PERMISSIONS)[keyof typeof PERMISSIONS]
export type PermissionData = z.infer<typeof permissionDataSchema>
export type PermissionsCollection = z.infer<typeof permissionsCollectionSchema>
export type PermissionDataResponse = z.infer<typeof permissionDataResponseSchema>
export type ProvidePermissionsRequest = z.infer<typeof providePermissionsRequestSchema>
export type ProvidePermissionsErrorField = z.infer<typeof providePermissionsErrorFieldSchema>
