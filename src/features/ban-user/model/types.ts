import { z } from 'zod'
import { USER_ACCESS_CONTROL_ACTION, USER_ACCESS_CONTROL_DICTIONARY } from './constants'
import {
  banReasonSchema,
  banReasonSelectOptionSchema,
  banReasonsResponseSchema,
  banUserRequestSchema,
} from './schemas/ban-user.schemas'

export type BanReason = z.infer<typeof banReasonSchema>
export type BanReasonSelectOption = z.infer<typeof banReasonSelectOptionSchema>
export type BanReasonsResponse = z.infer<typeof banReasonsResponseSchema>
export type BanUserRequest = z.infer<typeof banUserRequestSchema>
export type UserAccessControlAction =
  (typeof USER_ACCESS_CONTROL_ACTION)[keyof typeof USER_ACCESS_CONTROL_ACTION]
export type UserAccessControlDictionary =
  (typeof USER_ACCESS_CONTROL_DICTIONARY)[keyof typeof USER_ACCESS_CONTROL_DICTIONARY]
