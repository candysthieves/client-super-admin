import { z } from 'zod'
import { emailSchema } from '@/shared/model'
import { permissionSchema } from '../../../../permissions/model/schemas/permission-schemas'

export const userStatusSchema = z.enum(['ADMIN', 'MODERATOR'])

export const meResponseSchema = z.object({
  id: z.string(),
  email: emailSchema,
  status: userStatusSchema,
  createdAt: z.iso.datetime(),
  permissions: z.array(permissionSchema),
})
