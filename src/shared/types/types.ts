import { z } from 'zod'
import {
  banUserErrorFieldSchema,
  deletePostErrorFieldSchema,
  deleteUserErrorFieldSchema,
  editPostErrorFieldSchema,
  verifyUserErrorFieldSchema,
} from '../model'

export type LoginErrorField = 'credentials' | 'email'
export type DeleteUserErrorField = z.infer<typeof deleteUserErrorFieldSchema>
export type BanUserErrorField = z.infer<typeof banUserErrorFieldSchema>
export type VerifyUserErrorField = z.infer<typeof verifyUserErrorFieldSchema>
export type DeletePostErrorField = z.infer<typeof deletePostErrorFieldSchema>
export type EditPostErrorField = z.infer<typeof editPostErrorFieldSchema>
