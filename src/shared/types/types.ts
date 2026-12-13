import { z } from 'zod'
import { deleteUserErrorFieldSchema, verifyUserErrorFieldSchema } from '../model'

export type LoginErrorField = 'credentials' | 'email'
export type UserProfile = { userId: string }
export type DeleteUserErrorField = z.infer<typeof deleteUserErrorFieldSchema>
export type VerifyUserErrorField = z.infer<typeof verifyUserErrorFieldSchema>
