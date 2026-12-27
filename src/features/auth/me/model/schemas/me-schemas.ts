import { z } from 'zod'
import { adminPersonStatusSchema, emailSchema, permissionSchema } from '@/shared/model'

export const meResponseSchema = z.object({
  id: z.string(),
  email: emailSchema,
  status: adminPersonStatusSchema,
  createdAt: z.iso.datetime(),
  permissions: z.array(permissionSchema),
})
