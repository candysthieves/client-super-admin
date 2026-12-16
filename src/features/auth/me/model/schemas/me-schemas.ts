import { z } from 'zod'
import { emailSchema, adminPersonStatusSchema, permissionDataResponseSchema } from '@/shared/model'

export const meResponseSchema = z.object({
  id: z.string(),
  email: emailSchema,
  status: adminPersonStatusSchema,
  createdAt: z.iso.datetime(),
  permissions: permissionDataResponseSchema,
})
