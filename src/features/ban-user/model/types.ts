import { z } from 'zod'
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
