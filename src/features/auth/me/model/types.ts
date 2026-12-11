import { z } from 'zod'
import { meResponseSchema, userStatusSchema } from './schemas/me-schemas'

export type UserStatus = z.infer<typeof userStatusSchema>
export type MeResponse = z.infer<typeof meResponseSchema>
